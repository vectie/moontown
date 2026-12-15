///|
fn Study::completed_experiment(self : Study) -> Bool {
  self.executor == Some(PROJECT_EXECUTOR) &&
  ["complete", "dissolved", "unfunded"].contains(self.status)
}

///|
fn Study::mark_remembered(self : Study, id : String) -> Unit {
  let done = self.remembered.unwrap_or([])
  if !done.contains(id) {
    done.push(id)
  }
  self.remembered = Some(done)
}

///|
fn reading_in_flight(state : Journal, id : String) -> Bool {
  state.work
  .iter()
  .any(w => {
    w.receiver == id &&
    private_mode(w.mode) &&
    ["queued", "running", "writing", "uncertain"].contains(w.stage)
  })
}

///|
/// Credit participation only for an actual switch in a supported pooled
/// observation. A replication can still inform comparison without new reward.
fn Study::own_experience(self : Study, id : String) -> Array[Json] raise {
  let groups = self.evidence()
  let seen = Set(self.known.unwrap_or([]))
  let records : Array[Json] = []
  for round in self.rounds {
    for e in round.entries {
      guard e.owner == id &&
        (e.measured is Some(_) || e.method_check is Some(_)) else {
        continue
      }
      let mut contrast = ""
      let mut discovery = ""
      if e.measured is Some(m) {
        let c = e.forecast.contrast(self.design)
        let fixed = c.fixed_on.map(n => self.design.factors[n - 1]).join("、")
        let conditions = if fixed.is_empty() {
          " 其余关闭。"
        } else {
          " 固定开启「" + fixed + "」，其余关闭。"
        }
        contrast = self.design.label +
          conditions +
          "切换「" +
          self.design.factors[c.factor - 1] +
          "」观察「" +
          self.design.metrics[c.metric - 1] +
          "」"
        let key = (c.factor, c.mask(), c.metric)
        if m.variant != m.control &&
          groups.get(key) is Some(pool) &&
          pool.supported() &&
          self.screening_only != Some(true) {
          let token = self.discovery_key(key, pool)
          if !seen.contains(token) {
            discovery = token
            seen.insert(token)
            contrast += if pool.up > 0 {
              "，样本内增加"
            } else {
              "，样本内减少"
            }
          }
        }
      }
      let check : Json = match e.method_check {
        Some(c) =>
          {
            "ticket": c.ticket,
            "baseline": c.baseline,
            "correct": c.correct,
            "loss": c.loss,
          }
        None => Json::null()
      }
      let record : Json = {
        "result": e.key,
        "evidence": e.receipt,
        "forecast": digest(ToJson::to_json(e.forecast).stringify()),
        "contrast": contrast,
        "discovery": discovery,
        "pairs": e.measured.map(m => m.pairs).unwrap_or(0),
        "variant": e.measured.map(m => m.variant).unwrap_or(0),
        "control": e.measured.map(m => m.control).unwrap_or(0),
      }
      if record is Object(fields) && check is Object(_) {
        fields["check"] = check
      }
      records.push(record)
    }
  }
  records
}

///|
async fn remember_study(
  root : String,
  catalog : String,
  state : Journal,
  study : Study,
  id : String,
) -> Json {
  guard study.completed_experiment() &&
    study.members.contains(id) &&
    state.gateway is Some(gate) &&
    state.learners is Some(learners) &&
    learners.get(id) is Some(l) &&
    l.remembers() &&
    (l.until == 0L || l.until > @env.now().reinterpret_as_int64()) &&
    !reading_in_flight(state, id) &&
    @moonbook.load_catalog_file(catalog) is Some(entries) &&
    study.bound(state, board(state, catalog).pages) else {
    fail(
      "Require a completed MoonProj study, unchanged grants and an idle private --memory log",
    )
  }
  let k = l.grant
  let log = read_page(k, entries, 16384)
  let records = prior_discoveries(root, state, study).own_experience(id)
  if records.is_empty() {
    return Json::null()
  }
  let payload : Json = {
    "contract": "moonbook.research.v1",
    "study": study.id,
    "book_id": id,
    "source": k.source,
    "extent": log.text.length(),
    "prefix": log.sha256,
    "route": gate.fingerprint(),
    "records": records,
  }
  let path = root +
    "/experience-v1-" +
    digest(ToJson::to_json((study.id, id, k.source)).stringify()) +
    ".json"
  if @fs.exists(path) {
    guard @json.parse(@fs.read_file(path).text())
      is {
        "records": cached,
        "route": String(route),
        "prefix": String(hash),
        "extent": Number(n, ..),
        ..
      } &&
      cached == ToJson::to_json(records) &&
      route == gate.fingerprint() &&
      n >= 0 &&
      n.to_int() <= log.text.length() &&
      digest(log.text[:n.to_int()].to_owned()) == hash else {
      fail("Changed private log or research receipts")
    }
  } else {
    write(path, payload.stringify())
  }
  @moonbook.remember_research(k.workspace_root, path)
}

///|
/// The first two live panels predated carry-over. Reconstruct their
/// predecessor set strictly in grant order, never from a later panel.
async fn prior_discoveries(
  root : String,
  state : Journal,
  study : Study,
) -> Study {
  if study.known is Some(_) || study.executor is None {
    return study
  }
  let seen : Set[String] = Set([])
  let known : Set[String] = Set([])
  for w in state.work {
    guard w.mode == "research" &&
      w.parent is Some(parent) &&
      parent.length() > 70 &&
      parent[70] == '/' else {
      continue
    }
    let id = parent[:70].to_owned()
    if id == study.id {
      break
    }
    guard id.has_prefix("study-") &&
      id[6:].iter().all(c => "0123456789abcdef".contains(c.to_string())) &&
      !seen.contains(id) else {
      continue
    }
    seen.insert(id)
    let prior : Study = @json.from_json(
      @json.parse(@fs.read_file(root + "/" + id + ".json").text()),
    )
    guard prior.id == id else { fail("Study archive mismatch") }
    if prior.binding == study.binding && prior.completed_experiment() {
      for key in prior.retain_discoveries() {
        known.insert(key)
      }
    }
  }
  { ..study, known: Some(known.iter().collect()), }
}
