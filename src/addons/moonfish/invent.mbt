///|
priv struct Experiment {
  id : String
  p : Proposal
  v : Variable
  arm : Int32
  screen : Window
  repeated : Bool
  key : String
  paper : Json
  fingerprint : String
}

///|
async fn invent(dir : String, run : String, brief : String) -> String {
  let scouts = @json.parse(scout(dir, run))
  guard scouts
    is {
      "status": "complete",
      "gaps": items,
      "receipts": Array(scouts_done),
      ..
    } else {
    fail("Run moonfish scout first")
  }
  let gaps : Array[Gap] = @json.from_json(items)
  let bytes = @fs.read_file(brief).text()
  let pool = papers(@json.parse(bytes, reject_duplicate_keys=true))
  let (source, rows) = archive(dir, "510300")
  let (peer, cross) = archive(dir, "515050")
  let main = tape(rows)
  let second = tape(cross)
  let input = market_rows(rows)
  let transfer = market_rows(cross)
  for i, day in main {
    guard day.date == second[i].date else { fail("Different calendars") }
  }
  let previous = run + "/design.json"
  let legacy = @fs.exists(previous) &&
    @json.parse(@fs.read_file(previous).text())
    is { "protocol": "moonfish.open-variable.v1", .. }
  let design : Json = {
    "protocol": if legacy {
      "moonfish.open-variable.v1"
    } else {
      "moonfish.open-variable.v2"
    },
    "primary": source,
    "peer": peer,
    "actor": ACTOR,
    "scouts": sha(scouts.stringify()),
    "brief": sha(bytes),
    "papers": pool.length(),
    "rounds": 4,
    "agents": 3,
    "arms": 2,
    "alpha": 0.05,
    "tests": 24,
    "screen": 64,
    "blind": 128,
    "dates": [
      main[94].date,
      main[350].date,
      main[478].date,
      main[606].date,
      main[614].date,
    ],
  }
  persist(run + "/design.json", design.stringify())
  let receipts = []
  let trials : Array[Experiment] = []
  let used = Set([])
  let history : Array[Array[Json]] = [[], []]
  let known = Set([])
  let masks = Set([])
  let prior = Set([])
  for key in signals {
    prior.insert(fingerprint(main[21:95].map(d => d.flags[key])))
  }
  for r in 0..<4 {
    let cards = Array::makei(3, i => reading(pool, gaps[i], r, i))
    let prompts = []
    let ids = []
    for j in 0..<6 {
      let i = j % 3
      let arm = j / 3
      let sample = pilot(main[i * 31:i * 31 + 31].to_owned())
      ids.push("r\{r+1}-\{arm}-\{i+1}")
      let prompt = inference(
        design_prompt(arm, sample, history[arm], gaps[i], cards[i]),
        93010 + i + 10 * r,
      )
      prompts.push(
        if legacy {
          prompt
        } else {
          structured(prompt, arm, cards[i].length())
        },
      )
    }
    let (answers, pending) = batch(run, ids, prompts, r + 1, receipts, used)
    if pending is Some(wait) {
      return wait.stringify()
    }
    for j, answer in answers {
      let arm = j / 3
      let id = ids[j]
      guard answer is Some(raw) else { continue }
      let (p, v) = candidate(raw, arm, cards[j % 3]) catch { _ => continue }
      let screen = execute_market(
        run,
        id + "-screen",
        p,
        v,
        main,
        input,
        95 + r * 64,
        64,
      )
      let fp = if arm == 1 {
        fingerprint(Array::makei(74, i => custom(v, input, i + 21)))
      } else {
        ""
      }
      let key = if arm == 0 {
        p.family()
      } else {
        v.family() + "|" + p.b + "|" + p.exit
      }
      let signature = fp + "|" + p.b + "|" + p.exit
      let repeated = known.contains(key) ||
        (arm == 1 && (prior.contains(fp) || masks.contains(signature)))
      known.insert(key)
      if arm == 1 {
        masks.insert(signature)
      }
      let paper = if arm == 0 {
        Json::null()
      } else {
        cards[j % 3][v.paper - 1]
      }
      trials.push({
        id,
        p,
        v,
        arm,
        screen,
        repeated,
        key,
        paper,
        fingerprint: fp,
      })
      history[arm].push({
        "pair": key,
        "xy": [p.x, p.y],
        "metric": p.metric,
        "direction": p.direction,
        "n": screen.counts,
        "k": screen.hits,
        "status": if p.prior() || repeated {
          "known"
        } else {
          screen.gate(3, 1.0)
        },
      })
    }
    persist(run + "/round-\{r+1}.json", ToJson::to_json(receipts).stringify())
  }
  // No validation or transfer data allocated until all proposals are sealed.
  let entries : Array[Json] = []
  let mut reward = 0
  for t in trials {
    let w1 = execute_market(
      run,
      t.id + "-validate",
      t.p,
      t.v,
      main,
      input,
      351,
      128,
    )
    let w2 = execute_market(
      run,
      t.id + "-replicate",
      t.p,
      t.v,
      main,
      input,
      479,
      128,
    )
    let w3 = execute_market(
      run,
      t.id + "-transfer",
      t.p,
      t.v,
      second,
      transfer,
      479,
      128,
    )
    let result = verdict(t.p, t.repeated, t.screen, w1, w2, w3)
    if result == "new" {
      reward += 1
    }
    entries.push({
      "id": t.id,
      "arm": t.arm,
      "trial": t.p,
      "variable": t.v,
      "paper": t.paper,
      "family": t.key,
      "fingerprint": sha(t.fingerprint),
      "repeated": t.repeated,
      "screen": t.screen,
      "validation": w1,
      "replication": w2,
      "transfer": w3,
      "verdict": result,
      "credit": result == "new",
    })
  }
  let report : Json = {
    "design": sha(design.stringify()),
    "scouts": scouts_done,
    "receipts": receipts,
    "findings": {
      "entries": entries,
      "reward": reward,
      "invalid": 24 - entries.length(),
    },
  }
  persist(run + "/report.json", report.stringify())
  let status : Json = {
    "status": "complete",
    "sha256": sha(report.stringify()),
  }
  status.stringify()
}
