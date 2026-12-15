///|
fn pair_candidate(raw : Json) -> (Proposal, Variable, Question) raise {
  guard raw is Object(m) else { fail("Expected structured pair") }
  let fields = m.copy()
  fields["paper"] = 0
  fields["answer"] = "-"
  let p : Proposal = @json.from_json(Json::object(fields))
  let v : Variable = @json.from_json(Json::object(fields))
  let q : Question = @json.from_json(raw)
  guard p.a == "new" && p.valid_experiment() && v.valid(0) && q.valid() else {
    fail("Invalid pair")
  }
  (p, v, q)
}

///|
priv struct PairedTrial {
  trial : Experiment
  question : Question
  external : EventSeries?
}

///|
async fn information(dir : String, run : String, root : String) -> String {
  let (source, rows) = archive(dir, "510050")
  let (peer, cross) = archive(dir, "510500")
  let main = tape(rows)
  let second = tape(cross)
  for i, day in main {
    guard day.date == second[i].date else { fail("Calendar disagreement") }
  }
  let news = disclosures(root, main)
  let input = market_rows(rows)
  let transfer = market_rows(cross)
  @fs.mkdir(run, recursive=true, allow_exist=true, permission=0o700)
  let old = @fs.exists(run + "/design.json") &&
    @json.parse(@fs.read_file(run + "/design.json").text())
    is { "protocol": "moonfish.release-pair.v1", .. }
  let design : Json = {
    "protocol": if old {
      "moonfish.release-pair.v1"
    } else {
      "moonfish.release-pair.v2"
    },
    "primary": source,
    "peer": peer,
    "actor": ACTOR,
    "sources": news.digests,
    "agents": 3,
    "rounds": 4,
    "alpha": 0.05,
    "tests": 24,
    "screen": 64,
    "blind": 128,
    "cutoff": "10:00:00+08:00",
    "precision": "minute",
    "dates": [main[94].date, main[350].date, main[478].date, main[606].date],
  }
  persist(run + "/design.json", design.stringify())
  let history : Array[Json] = []
  let receipts = []
  let used = Set([])
  let seen = Set([])
  let masks = Set([])
  let prior = Set([])
  for name in signals {
    prior.insert(fingerprint(main[21:95].map(d => d.flags[name])))
  }
  let trials : Array[PairedTrial] = []
  let remaining = Array::makei(3, _ => {
    (["bank", "auto", "sales", "issuers"], signals.copy())
  })
  for r in 0..<4 {
    let ids = []
    let prompts = []
    for i in 0..<3 {
      ids.push("r\{r+1}-1-\{i+1}")
      let sample = pilot(main[i * 31:i * 31 + 31].to_owned())
      let prompt = paired_prompt(sample, summary(news, i), history)
      let (feeds, choices) = remaining[i]
      let instruction = if old {
        prompt
      } else {
        prompt +
        "\n本轮从未试过的候选里自主选择，channel仅限" +
        feeds.join(",") +
        "，b仅限" +
        choices.join(",") +
        "。避免几乎总真或总假的条件。gap只写变量名(8字内)。reason只写一句20字以内中文。不写过程、统计、标点解释。"
      }
      prompts.push(
        structured(
          inference(instruction, 124010 + 10 * r + i),
          1,
          0,
          paired=true,
          remaining=if old { None } else { Some(remaining[i]) },
        ),
      )
    }
    let (answers, wait) = batch(run, ids, prompts, r + 1, receipts, used)
    if wait is Some(pending) {
      return pending.stringify()
    }
    for i, answer in answers {
      guard answer is Some(data) else { continue }
      let (p, price, q) = pair_candidate(data) catch { _ => continue }
      if !old {
        let (feeds, choices) = remaining[i]
        guard feeds.contains(q.channel) && choices.contains(p.b) else {
          fail("Out of slate")
        }
        remaining[i] = (
          feeds.filter(k => k != q.channel),
          choices.filter(k => k != p.b),
        )
      }
      let info = news.series(q)
      let summary : Array[Json] = []
      for arm in 0..<2 {
        let id = "r\{r+1}-\{arm}-\{i+1}"
        let external = if arm == 1 { Some(info) } else { None }
        let v = if arm == 0 {
          price
        } else {
          { gap: q.channel, formula: [], lookback: 0, percentile: 0, paper: 0, }
        }
        let screen = execute_market(
          run,
          id + "-screen",
          p,
          v,
          main,
          input,
          95 + r * 64,
          64,
          news=external,
        )
        let fp = fingerprint(
          Array::makei(74, k => {
            if arm == 0 {
              custom(v, input, k + 21)
            } else {
              info.flag(k + 21)
            }
          }),
        )
        let key = (if arm == 0 { v.family() } else { q.channel }) +
          "|" +
          p.b +
          "|" +
          p.exit
        let sig = fp + "|" + p.b + "|" + p.exit
        let repeated = prior.contains(fp) ||
          seen.contains(key) ||
          masks.contains(sig)
        seen.insert(key)
        masks.insert(sig)
        let trial : Experiment = {
          id,
          arm,
          p,
          v,
          screen,
          key,
          repeated,
          paper: Json::null(),
          fingerprint: fp,
        }
        trials.push({ trial, question: q, external, })
        summary.push([
          key,
          screen.counts,
          screen.hits,
          if repeated {
            "known"
          } else {
            screen.gate(3, 1.0)
          },
        ])
      }
      history.push({
        "ab": summary,
        "days": q.days,
        "minimum": q.minimum,
        "states": [p.x, p.y],
        "metric": p.metric,
        "direction": p.direction,
      })
    }
    persist(run + "/round-\{r+1}.json", ToJson::to_json(receipts).stringify())
  }
  let mut reward = 0
  let entries : Array[Json] = []
  for pair in trials {
    let t = pair.trial
    let a = execute_market(
      run,
      t.id + "-validate",
      t.p,
      t.v,
      main,
      input,
      351,
      128,
      news=pair.external,
    )
    let b = execute_market(
      run,
      t.id + "-replicate",
      t.p,
      t.v,
      main,
      input,
      479,
      128,
      news=pair.external,
    )
    let c = execute_market(
      run,
      t.id + "-transfer",
      t.p,
      t.v,
      second,
      transfer,
      479,
      128,
      news=pair.external,
    )
    let status = verdict(t.p, t.repeated, t.screen, a, b, c)
    if status == "new" {
      reward += 1
    }
    entries.push({
      "id": t.id,
      "arm": t.arm,
      "trial": t.p,
      "variable": t.v,
      "question": pair.question,
      "family": t.key,
      "fingerprint": sha(t.fingerprint),
      "repeated": t.repeated,
      "screen": t.screen,
      "validation": a,
      "replication": b,
      "transfer": c,
      "verdict": status,
      "credit": status == "new",
    })
  }
  let result : Json = {
    "design": sha(design.stringify()),
    "receipts": receipts,
    "findings": {
      "entries": entries,
      "reward": reward,
      "invalid": 24 - entries.length(),
    },
  }
  persist(run + "/report.json", result.stringify())
  let done : Json = { "status": "complete", "sha256": sha(result.stringify()) }
  done.stringify()
}
