///|
priv struct Evidence {
  ids : Array[String]
  mut pairs : Int32
  mut first : Int32
  mut second : Int32
  mut up : Int32
  mut down : Int32
}

///|
fn Contrast::mask(self : Contrast) -> Int32 {
  let mut mask = 0
  for n in self.fixed_on {
    mask = mask | (1 << (n - 1))
  }
  mask
}

///|
fn Study::evidence(self : Study) -> Map[(Int32, Int32, Int32), Evidence] {
  let groups : Map[(Int32, Int32, Int32), Evidence] = Map([])
  for round in self.rounds {
    for e in round.entries {
      guard e.measured is Some(m) && m.split is Some([a, b, c, d]) else {
        continue
      }
      let contrast = e.forecast.contrast(self.design) catch { _ => continue }
      let key = (contrast.factor, contrast.mask(), contrast.metric)
      if !groups.contains(key) {
        groups[key] = {
          ids: [],
          pairs: 0,
          first: 0,
          second: 0,
          up: 0,
          down: 0,
        }
      }
      let pool = groups[key]
      pool.ids.push(e.id)
      pool.pairs += m.pairs
      pool.first += a + b
      pool.second += c + d
      pool.up += a + c
      pool.down += b + d
    }
  }
  groups
}

///|
/// A finite-sample observation only. Pool every replication, including
/// counterevidence. Silence, a lone batch and mixed signs stay open.
fn Evidence::supported(self : Evidence) -> Bool {
  self.pairs >= 16 &&
  self.first >= 2 &&
  self.second >= 2 &&
  self.up + self.down >= 6 &&
  (self.up == 0 || self.down == 0)
}

///|
/// Exclude panel seed, prediction, cost and author. Carry fingerprints
/// only. The binding limits reuse to the same group and source grants.
fn Study::discovery_key(
  self : Study,
  key : (Int32, Int32, Int32),
  pool : Evidence,
) -> String {
  digest(
    ToJson::to_json(
      (self.binding, self.design.factors, self.design.metrics, key, pool.up > 0),
    ).stringify(),
  )
}

///|
fn Study::retain_discoveries(self : Study) -> Array[String] {
  let known = Set(self.known.unwrap_or([]))
  for key, pool in self.evidence() {
    if pool.supported() && self.screening_only != Some(true) {
      known.insert(self.discovery_key(key, pool))
    }
  }
  known.iter().collect()
}

///|
/// Rebuild from committed rounds. Never optimize a net score or rank authors.
fn Study::feedback(self : Study) -> Json {
  let conclusions : Array[Json] = []
  let checks : Array[Json] = []
  let mut loss = 0
  for round in self.rounds {
    for e in round.entries {
      if e.method_check is Some(check) {
        loss += check.loss
        checks.push({
          "id": e.id,
          "basis": check.basis,
          "baseline": check.baseline,
          "expected": check.expected,
          "correct": check.correct,
          "loss": check.loss,
        })
      }
    }
  }
  let known = Set(self.known.unwrap_or([]))
  let mut reward = 0
  for key, pool in self.evidence() {
    guard pool.supported() else { continue }
    let repeat = known.contains(self.discovery_key(key, pool))
    if !repeat && self.screening_only != Some(true) {
      reward += 1
    }
    let fixed = StringBuilder()
    for i in 0..<self.design.factors.length() {
      if (key.1 & (1 << i)) != 0 {
        fixed.write_string((i + 1).to_string())
      }
    }
    conclusions.push({
      "replication": repeat,
      "evidence": pool.ids,
      "factor": key.0,
      "fixed_on": fixed.to_string(),
      "metric": key.2,
      "observation": if pool.up > 0 {
        "increase_observed"
      } else {
        "decrease_observed"
      },
      "pairs": pool.pairs,
      "delta": pool.up - pool.down,
    })
  }
  let result : Json = {
    "reward": reward,
    "conclusions": conclusions,
    "loss": loss,
    "checks": checks,
  }
  if self.screening_only == Some(true) && result is Object(fields) {
    fields["status"] = Json::string("screening_only")
    fields["leads"] = Json::array(conclusions)
    fields["conclusions"] = Json::array([])
  }
  result
}

///|
/// Keep old answers and other authors' checks out of the decision prompt.
/// A new calculation must refer to the newly selected evidence.
fn Study::research_context(self : Study, owner : String) -> String {
  guard self.feedback() is Object(fields) else { return "" }
  let findings = fields.get("leads").unwrap_or(fields["conclusions"])
  let mut hint = ""
  if self.rounds.last() is Some(last) {
    for e in last.entries {
      if e.owner == owner && e.method_check is Some(check) && !check.correct {
        hint = "你上次的差值字段与引用结果不符。请在选好本轮 basis 后重新计算并核对符号。"
      }
    }
  }
  (if self.screening_only == Some(true) {
    "样本线索，尚未通过单因素对照和独立复验，不计发现奖励："
  } else {
    "同条件汇总后已有的样本结论（只在这些个案内成立）："
  }) +
  findings.stringify() +
  "\n" +
  hint
}
