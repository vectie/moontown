///|
/// The social network is unchanged. Working teams follow choices about
/// observed experiments, not a central similarity metric or a personality.
fn regroup(
  previous : Array[Array[String]],
  entries : Array[Entry],
) -> (Array[Array[String]], Array[String]) {
  let lines : Map[String, Array[String]] = Map([])
  for e in entries {
    let f = e.forecast
    let key = match f.action {
      "stop" => continue
      "branch" => e.id
      _ => f.basis
    }
    if !lines.contains(key) {
      lines[key] = []
    }
    lines[key].push(e.owner)
  }
  let teams = lines.values().collect()
  let changes : Array[String] = []
  fn overlaps(a : Array[String], b : Array[String]) -> Bool {
    a.iter().any(id => b.contains(id))
  }
  for team in previous {
    let next = teams.filter(t => overlaps(t, team))
    if next.is_empty() {
      changes.push("dissolve")
    }
    if next.length() > 1 {
      changes.push("split")
    }
  }
  for team in teams {
    if previous.filter(t => overlaps(t, team)).length() > 1 {
      changes.push("merge")
    }
  }
  (teams, changes)
}

///|
fn Study::active(self : Study) -> Array[String] {
  self.members.filter(id => self.teams().iter().any(t => t.contains(id)))
}

///|
fn Study::owns(self : Study, w : Work) -> Bool {
  w.mode == "research" &&
  w.parent is Some(token) &&
  (token == self.token() || token.has_prefix(self.token() + "~"))
}

///|
fn Study::batch(self : Study, state : Journal) -> Array[Work] {
  let jobs : Map[String, Work] = Map([])
  for w in state.work {
    if self.owns(w) {
      jobs[w.receiver] = w
    }
  }
  self.active().filter_map(id => jobs.get(id))
}

///|
/// Distinguish new comparisons from replications on different cases.
/// Changing the wording, sample size or threshold does not create a test.
fn Study::progress(self : Study) -> Array[Json] raise {
  let seen : Set[(Int32, Int32, Int32)] = Set([])
  let rows : Array[Json] = []
  for r in self.rounds {
    let before = seen.length()
    let mut tested = 0
    let mut met = 0
    for e in r.entries {
      guard e.measured is Some(m) else { continue }
      let c = e.forecast.contrast(self.design)
      seen.insert((c.factor, c.mask(), c.metric))
      tested += 1
      if m.verdict == "met" {
        met += 1
      }
    }
    rows.push({
      "round": r.number,
      "tested": tested,
      "new_comparisons": seen.length() - before,
      "met": met,
    })
  }
  rows
}

///|
fn Study::bound(
  self : Study,
  state : Journal,
  pages : Array[Observation],
) -> Bool raise {
  let observations = pages.filter(o => self.members.contains(o.book_id))
  observations.length() == self.members.length() &&
  circle_key(
    { receiver: self.members[0], observations, },
    "research-scope",
    state.keepers,
  ) ==
  self.binding
}

///|
/// One study at a time. Start against the actual connected component of
/// the named member. A grant for the group does not expand if others join.
async fn research_command(
  root : String,
  catalog : String,
  args : Array[String],
) -> String {
  let lock = lock_dir(root)
  defer lock.close()
  defer lock.unlock()
  let state = load(root)
  match args {
    ["research", "trace", usage]
    | ["research", "trace", usage, "--reviewed", _, _] =>
      export_trace(root, catalog, state, usage, args)
    ["research", "remember", id] | ["research", "remember", id, _] => {
      guard state.study is Some(current) && !state.paused else {
        fail("No active grant")
      }
      let study = if args.length() == 4 {
        let name = args[3]
        guard name.has_prefix("study-") &&
          name.length() == 70 &&
          name[6:].iter().all(c => "0123456789abcdef".contains(c.to_string())) else {
          fail("Invalid archive")
        }
        let archived : Study = @json.from_json(
          @json.parse(@fs.read_file(root + "/" + name + ".json").text()),
        )
        guard archived.id == name else { fail("Archive mismatch") }
        archived
      } else {
        current
      }
      let response = remember_study(root, catalog, state, study, id)
      if args.length() == 3 {
        study.mark_remembered(id)
        save(root, state)
      }
      response.stringify()
    }
    ["research", "retry"] => {
      guard state.study is Some(s) &&
        s.status == "blocked" &&
        s.bound(state, board(state, catalog).pages) else {
        fail("No blocked round under current grants")
      }
      let pending = s
        .batch(state)
        .filter(w => ["invalid", "failed"].contains(w.stage))
      if pending.is_empty() && s.executor == Some(PROJECT_EXECUTOR) {
        let batch = s.batch(state)
        guard batch.map(w => w.receiver) == s.active() &&
          batch
          .iter()
          .all(w => {
            w.stage == "quiet" || (w.stage == "review" && !w.receipt.is_empty())
          }) else {
          fail("Unresolved Book receipt")
        }
        s.status = "running"
        settle_research(root, s, batch, board(state, catalog).pages)
        save(root, state)
        return s.status
      }
      guard !pending.is_empty() &&
        state.limit - state.work.length() >= pending.length() else {
        fail("No retryable requests or insufficient run budget")
      }
      // Explicit new attempts only. Keep the original context and each
      // successful sibling's receipt. Never replay an ambiguous Book write.
      for w in pending {
        let dir = root + "/" + w.key
        guard @json.parse(@fs.read_file(dir + "/packet.json").text())
          is { "request_text": String(prior), .. } else {
          fail("No frozen request")
        }
        let observations = frozen_pages(dir)
        let input : Inquiry = { receiver: w.receiver, observations, }
        guard circle_key(input, w.mode, state.keepers, parent=w.parent) == w.key else {
          fail("Evidence changed")
        }
        ignore(
          enqueue(
            root,
            state,
            input,
            "research",
            prior~,
            parent=Some(s.token() + "~" + w.key),
          ),
        )
      }
      s.status = "running"
      save(root, state)
      "Queued " + pending.length().to_string() + " new attempts"
    }
    ["research"] => {
      guard state.study is Some(s) else { return "null" }
      guard ToJson::to_json(s) is Object(report) else { fail("Missing study") }
      report["summary"] = ToJson::to_json(s.progress())
      if s.executor is Some(_) {
        report["feedback"] = prior_discoveries(root, state, s).feedback()
      }
      if state.gateway is Some(gate) {
        report["model"] = Json::string(gate.model)
      }
      Json::object(report).stringify(indent=2)
    }
    ["research", "stop"] => {
      guard state.study is Some(s) && s.status == "running" else {
        fail("No active research")
      }
      s.status = "cancelled"
      save(root, state)
      s.status
    }
    ["research", "start", anchor, file, units, turns]
    | ["research", "start", anchor, file, units, turns, "--moonproj"] => {
      let executor = if args.length() == 7 {
        ignore(project_binary())
        Some(PROJECT_EXECUTOR)
      } else {
        None
      }
      let allowance = @string.parse_int(units)
      let limit = @string.parse_int(turns)
      guard limit >= 1 &&
        limit <= 8 &&
        @fs.kind(file) == Regular &&
        @fs.file_size(file) <= 1200000L else {
        fail("Use 1–8 rounds and a small local panel")
      }
      let pages = social_pages(state, board(state, catalog).pages)
      let history = contacts(root, state, pages)
      guard network(history) is { "groups": raw, .. } else {
        fail("Missing groups")
      }
      let candidates : Array[Array[String]] = @json.from_json(raw)
      guard candidates.iter().find_first(team => team.contains(anchor))
        is Some(members) else {
        fail("No active candidate group for this member")
      }
      let home = @env.get_env_var("MOONTOWN_DISCOVERY_HOME").unwrap_or(
        @storage.moontown_active_workspace_root(),
      )
      guard configured_gateway(home) is Some(gate) &&
        (state.gateway is None || state.gateway == Some(gate)) else {
        fail("Restore the shared MoonGate endpoint and primary model")
      }
      for c in history {
        if !members.contains(c.sender) || !members.contains(c.receiver) {
          continue
        }
        for key in [c.invitation, c.response] {
          guard model_matches(
            job_dir(root + "/" + key + "/workspace", key),
            gate,
          ) else {
            fail("The group contains an unverified or different model receipt")
          }
        }
      }
      guard !state.work
        .iter()
        .any(w => {
          ["running", "queued", "writing", "uncertain"].contains(w.stage)
        }) &&
        state.limit - state.work.length() >= (limit + 1) * members.length() else {
        fail(
          "Settle pending work and reserve enough discovery runs including final review",
        )
      }
      let observations = pages.filter(o => members.contains(o.book_id))
      let binding = circle_key(
        { receiver: members[0], observations, },
        "research-scope",
        state.keepers,
      )
      let text = @fs.read_file(file).text()
      let panel = parse_panel(text, allowance)
      let dataset = digest(ToJson::to_json(panel).stringify())
      let id = "study-" + dataset
      if state.study is Some(old) {
        guard old.status != "running" && old.id != id else {
          fail("Finish active study and use an unseen panel")
        }
        write(root + "/" + old.id + ".json", ToJson::to_json(old).stringify())
      }
      guard !@fs.exists(root + "/" + id + ".json") else {
        fail("Panel already studied")
      }
      write(root + "/" + id + ".panel", ToJson::to_json(panel).stringify())
      let study : Study = {
        id,
        binding,
        dataset,
        design: panel.design,
        members,
        allowance,
        limit,
        status: "running",
        spent: 0,
        rounds: [],
        executor,
        screening_only: Some(true),
        known: Some(
          match state.study {
            Some(old) =>
              prior_discoveries(root, state, old).retain_discoveries()
            None => []
          },
        ),
        remembered: None,
      }
      save(root, { ..state, study: Some(study), gateway: Some(gate), })
      id
    }
    _ =>
      fail(
        "Use discovery research [start <member> <panel.json> <pairs> <rounds> [--moonproj] | remember <member> [study-id] | trace <usage-store> [--reviewed <sha256> <new-file>] | retry | stop]",
      )
  }
}

///|
/// All siblings predict blind to the current outcomes. Evaluate only
/// after every pending Book receipt is durable, in stable member order.
/// Pair consumption and the complete result set share one atomic journal save.
async fn settle_research(
  root : String,
  study : Study,
  batch : Array[Work],
  pages : Array[Observation],
) -> Unit {
  let assessment = study.assessment()
  let number = study.rounds.length() + 1
  let panel = if assessment {
    None
  } else {
    let data = @fs.read_file(root + "/" + study.id + ".panel").text()
    guard digest(data) == study.dataset else { fail("Panel changed") }
    Some(parse_panel(data, study.allowance))
  }
  let entries = []
  let abstained = []
  let mut offset = study.spent
  for i, w in batch {
    if w.stage == "quiet" {
      abstained.push(w.receiver)
      continue
    }
    guard pages.iter().find_first(p => p.book_id == w.receiver) is Some(own) else {
      fail("Missing author")
    }
    let dir = root + "/" + w.key
    let forecast = parse_forecast(
      @fs.read_file(dir + "/forecast.json").text(),
      own,
      study,
    )
    let question = @json.parse(@fs.read_file(dir + "/question.json").text())
    guard question is { "summary": String(summary), .. } &&
      summary == forecast.summary(study).replace(old="\n", new=" ") else {
      fail("Changed forecast")
    }
    let method_check = if study.executor is Some(executor) {
      let commitment = "forecast:" +
        digest(ToJson::to_json(forecast).stringify())
      guard executor == PROJECT_EXECUTOR &&
        question is { "artifacts": Array(refs), .. } &&
        refs.contains(Json::string(commitment)) else {
        fail("Missing frozen forecast")
      }
      project_check(dir, w, study, forecast)
    } else {
      None
    }
    let (allocation, measured) = if forecast.action == "stop" {
      ("retired", None)
    } else if panel is Some(p) {
      let contrast = forecast.contrast(study.design)
      if contrast.pairs > study.allowance - offset {
        ("denied", None)
      } else {
        let result = if study.executor is Some(_) {
          project_measure(dir, w, p, contrast, offset)
        } else {
          measure(p, contrast, offset)
        }
        offset += contrast.pairs
        ("granted", Some(result))
      }
    } else {
      ("assessment", None)
    }
    entries.push(Entry::{
      id: "R\{number}-\{i+1}",
      owner: w.receiver,
      key: w.key,
      receipt: w.receipt,
      forecast,
      allocation,
      measured,
      method_check,
    })
  }
  let (teams, changes) = regroup(study.teams(), entries)
  let spent = offset - study.spent
  study.rounds.push({ number, entries, teams, changes, abstained, spent, })
  study.spent = offset
  if teams.is_empty() {
    study.status = "dissolved"
  } else if assessment {
    study.status = "complete"
  } else if spent == 0 {
    study.status = "unfunded"
  }
}

///|
async fn advance_research(
  root : String,
  state : Journal,
  study : Study,
  pages : Array[Observation],
) -> String? {
  if !study.bound(state, pages) {
    study.status = "withdrawn"
  } else {
    let token = study.token()
    let batch = study.batch(state)
    let active = study.active()
    if batch.is_empty() {
      if state.limit - state.work.length() < active.length() {
        return None
      }
      let sources = pages.filter(p => study.members.contains(p.book_id))
      let latest = if study.rounds.is_empty() {
        contacts(root, state, sources, latest_for=Some(active))
      } else {
        []
      }
      for id in active {
        guard sources.iter().find_first(p => p.book_id == id) is Some(own) else {
          fail("Missing social grant")
        }
        let input : Inquiry = {
          receiver: id,
          observations: [own, ..sources.filter(p => p.book_id != id)],
        }
        ignore(
          enqueue(
            root,
            state,
            input,
            "research",
            prior=research_prompt(study, input, latest),
            parent=Some(token),
          ),
        )
      }
      save(root, state)
      return Some(token + " opened")
    }
    if batch.iter().any(w => ["queued", "running", "writing"].contains(w.stage)) {
      return None
    }
    if batch.map(w => w.receiver) != active ||
      batch
      .iter()
      .any(w => {
        w.stage != "quiet" && (w.stage != "review" || w.receipt.is_empty())
      }) {
      study.status = "blocked"
    } else {
      settle_research(root, study, batch, pages) catch {
        _ => study.status = "blocked"
      }
    }
  }
  save(root, state)
  Some(
    study.id +
    " " +
    study.status +
    " after " +
    study.rounds.length().to_string(),
  )
}
