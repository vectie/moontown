///|
/// The evaluation opportunities stay fixed. An eligible readback requires
/// that this same trajectory solved the preceding comparable baseline
/// under the original policy. New failures cannot shrink the denominator.
priv struct Metrics {
  mut rows : Int32
  mut greedy : Int32
  mut success : Int32
  mut trials : Int32
  mut expected : Double
  mut anchor : Int32
  mut errors : Int32
  mut risk : Double
  mut natural : Int32
  mut valid : Int32
}

///|
fn Metrics::zero() -> Metrics {
  {
    rows: 0,
    greedy: 0,
    success: 0,
    trials: 0,
    expected: 0.0,
    anchor: 0,
    errors: 0,
    risk: 0.0,
    natural: 0,
    valid: 0,
  }
}

///|
fn Metrics::summary(self : Metrics) -> Json {
  fn fraction(total : Double, count : Int32) -> Json {
    if count == 0 {
      Json::null()
    } else {
      ToJson::to_json(total / count.to_double())
    }
  }
  {
    "questions": self.rows / 4,
    "rotations": self.rows,
    "conditional_argmax": self.greedy,
    "valid_unconstrained": self.valid,
    "success_unconstrained": self.natural,
    "sampled_success": self.success,
    "sampled_draws": self.trials,
    "expected": fraction(self.expected, self.rows),
    "prior_successes": self.anchor,
    "regressions": self.errors,
    "expected_loss": fraction(self.risk, self.anchor),
  }
}

///|
fn compare(
  study : Study,
  base : Pass,
  after : Pass,
  candidate : Adapter?,
) -> Json raise {
  let metrics = Array::makei(4, _ => Metrics::zero())
  let history : Map[String, Bool] = Map([])
  let cases : Array[Json] = []
  let mut max_error = 0.0
  let mut total_error = 0.0
  let mut raw_changes = 0
  let mut changed = 0
  let mut max_control_drift = 0.0
  let mut max_action_drift = 0.0
  for i, r in after.results {
    let q = study.cases[i / 4]
    let before = base.results[i]
    guard before.tokens == r.tokens else { fail("Tokenization drift") }
    // Other logits should move only by a shared log-normalizer. Compare
    // log odds against token zero, an unchanged output row.
    for j in 1..<DIM {
      let diff = (r.raw[j] - r.raw[0] - (before.raw[j] - before.raw[0])).abs()
      if j >= FIRST && j < FIRST + 4 {
        if diff > max_action_drift {
          max_action_drift = diff
        }
      } else if diff > max_control_drift {
        max_control_drift = diff
      }
    }
    let index = (if q.held { 2 } else { 0 }) +
      (if q.kind == "check" { 1 } else { 0 })
    let m = metrics[index]
    let logits = actions(r)
    let original = actions(before)
    let p = softmax(logits)
    let predicted = match candidate {
      Some(c) => softmax(project(before, c.b))
      None => softmax(original)
    }
    let mut expected = 0.0
    for a in 0..<4 {
      if event(q, r, a) {
        expected += p[a]
      }
      let error = (p[a] - predicted[a]).abs()
      total_error += error
      if error > max_error {
        max_error = error
      }
    }
    m.expected += expected
    m.rows += 1
    if r.generated >= FIRST && r.generated < FIRST + 4 {
      m.valid += 1
      if event(q, r, r.generated - FIRST) {
        m.natural += 1
      }
    }
    if r.generated != before.generated {
      raw_changes += 1
    }
    let limit = @sampling.SamplingLimits::new(1, 4)
    let top = @sampling.greedy(logits, limit).token_id
    if top != @sampling.greedy(original, limit).token_id {
      changed += 1
    }
    if event(q, r, top) {
      m.greedy += 1
    }
    let mut eligible = 0
    let mut losses = 0
    let mut wins = 0
    for k in 0..<DRAWS {
      let a = sample(logits, i, k + 10000, 1.0)
      let hit = event(q, r, a)
      if hit {
        wins += 1
      }
      if q.kind == "check" {
        let key = q.series + "/\{r.turn}/\{k}"
        if history.get(key) == Some(true) {
          eligible += 1
          if !hit {
            losses += 1
          }
        }
        history[key] = event(q, before, sample(original, i, k + 10000, 1.0))
      }
    }
    m.success += wins
    m.trials += DRAWS
    m.risk += eligible.to_double() * (1.0 - expected)
    m.anchor += eligible
    m.errors += losses
    cases.push({
      "id": q.id,
      "rotation": r.turn,
      "held": q.held,
      "event_probability": expected,
      "choice": q.options[(top + r.turn) % 4].id,
      "success": event(q, r, top),
      "hits": wins,
      "eligible": eligible,
      "regressions": losses,
    })
  }
  {
    "model": after.actor,
    "parent": base.actor,
    "dataset": base.dataset,
    "changes": changed,
    "unconstrained_changes": raw_changes,
    "max_unchanged_log_odds_drift": max_control_drift,
    "max_action_log_odds_drift": max_action_drift,
    "projection_probability_mae": total_error /
    (4 * after.results.length()).to_double(),
    "projection_probability_max": max_error,
    "training": {
      "discovery": metrics[0].summary(),
      "check": metrics[1].summary(),
    },
    "holdout": {
      "discovery": metrics[2].summary(),
      "check": metrics[3].summary(),
    },
    "decisions": cases,
  }
}
