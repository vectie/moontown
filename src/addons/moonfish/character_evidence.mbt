///|
/// Preserve the Phase 10 sample unit. Correlated stocks cannot turn one
/// session into thousands of independent trials. Only *initial* unmodified
/// experiments are frozen across all four tests.
fn stock_test_window(
  reports : Array[Json],
  venue : String,
  purge~ : Bool,
) -> Window raise {
  let flags = [
    "a", "b", "up", "longer", "older", "rise", "rising5", "volume", "gap", "move",
  ]
  let hypothesis : Proposal = {
    a: "a",
    b: "b",
    x: 1,
    y: 1,
    exit: "open",
    metric: "reversal",
    direction: 1,
    reason: "registered interaction",
    answer: "-",
  }
  let rows = []
  for i, r in reports {
    guard r is { "blocks": Array(blocks), "h": Number(h, ..), .. } &&
      blocks.length() == 4 &&
      h.to_int() is (1..<=5) else {
      fail("Incomplete interaction blocks")
    }
    for j, block in blocks {
      guard block is { "evidence": Array(events), .. } && events.length() == 5 else {
        fail("Incomplete trading week")
      }
      for k, event in events {
        // Entry is t+1. Purge by exchange session before filtering missing
        // labels so the last measured exit precedes the next signal window.
        if purge &&
          i == reports.length() - 1 &&
          5 * j + k + 1 + h.to_int() >= 20 {
          continue
        }
        guard event is Object(fields) && fields.get(venue) is Some(sample) else {
          fail("Missing venue")
        }
        if sample is Null {
          continue
        }
        guard sample is { "flags": state, "win": win, .. } else {
          fail("Incomplete stock outcome")
        }
        let inputs : Map[String, Bool] = @json.from_json(state)
        guard flags.all(k => inputs.contains(k)) else {
          fail("Missing controls")
        }
        rows.push((inputs, @json.from_json(win)))
      }
    }
  }
  measure_against(hypothesis, rows, flags)
}

///|
/// Fingerprint the actual inputs of a and b independently of local names,
/// operand order of commutative operations, and explanatory prose.
fn character_pair(plan : Json) -> String raise {
  let refs = character_terms(plan)
  guard refs.get("a") is Some(a) && refs.get("b") is Some(b) else {
    fail("Missing submission")
  }
  if a < b {
    a + "/" + b
  } else {
    b + "/" + a
  }
}

///|
fn character_terms(plan : Json) -> Map[String, String] raise {
  guard plan is { "program": Array(program), .. } else {
    fail("Missing formula")
  }
  let refs : Map[String, String] = Map([])
  if plan is { "amount_unit": "CNY", .. } {
    refs["amount"] = "amount:CNY"
  }
  if plan is { "cross": Array(columns), .. } {
    for column in columns {
      guard column is [String(key), op, source, lag] else { fail("Bad alias") }
      let input = if source is "amount" && refs.contains("amount") {
        Json::string(refs["amount"])
      } else {
        source
      }
      refs[key] = sha(([op, input, lag] : Json).stringify())
    }
  }
  for step in program {
    guard step is [String(name), String(op), ..] && step is Array(args) else {
      fail("Bad program")
    }
    let parts = []
    for arg in args[2:] {
      if arg is String(key) {
        parts.push(refs.get(key).unwrap_or(key))
      } else {
        parts.push(arg.stringify())
      }
    }
    if op is ("mul" | "add" | "min" | "max" | "and" | "or" | "eq") {
      parts.sort()
    }
    refs[name] = if op == "id" {
      parts[0]
    } else {
      sha(op + "(" + parts.join(",") + ")")
    }
  }
  refs
}

///|
fn character_gate(
  original : Array[Json],
  windows : Array[Array[Json]],
) -> Json raise {
  let awarded = []
  let seen = Set([])
  let mut reward = 0
  for i, plan in original {
    let anchor = windows.map(items => items[3 + i])
    let train = stock_test_window(anchor[0:2].to_owned(), "sh", purge=true)
    let validation = stock_test_window(anchor[2:4].to_owned(), "sh", purge=true)
    let replica = stock_test_window(anchor[4:6].to_owned(), "sh", purge=false)
    let transfer = stock_test_window(anchor[4:6].to_owned(), "sz", purge=false)
    let family = character_pair(plan)
    let q : Proposal = {
      a: "a",
      b: "b",
      x: 1,
      y: 1,
      exit: "open",
      metric: "reversal",
      direction: 1,
      reason: "registered interaction",
      answer: "-",
    }
    let decision = verdict(
      q,
      seen.contains(family),
      train,
      validation,
      replica,
      transfer,
    )
    seen.insert(family)
    if decision == "new" {
      reward += 1
    }
    awarded.push(
      (
        {
          "verdict": decision,
          "screen": train,
          "validation": validation,
          "replication": replica,
          "transfer": transfer,
        } : Json),
    )
  }
  { "reward": reward, "frozen": awarded }
}

///|
async fn character_loss(
  root : String,
  scope : String,
  changes : Array[Array[Json]],
  reviews : Array[Array[Json]],
) -> Json {
  let logs : Array[Array[Json]] = Array::makei(3, _ => [])
  let receipts = []
  let mut loss = 0
  let mut comparable = 0
  for g in 1..<changes.length() {
    for i, item in changes[g] {
      let input = reviews[g - 1][i]
      guard item is { "answer": v, .. } &&
        input is { "control": c, "variant": t, .. } else {
        fail("No method reply")
      }
      let id = "g" + g.to_string() + "-a" + i.to_string()
      let receipt = read_delta(
        root,
        id,
        sha(id + input.stringify()),
        sha(scope + i.to_string()),
        10,
        @json.from_json(c),
        @json.from_json(t),
        v.stringify(),
        logs[i],
      )
      if receipt is { "loss": Number(n, ..), "baseline": String(b), .. } {
        loss += n.to_int()
        if b != "" {
          comparable += 1
        }
      }
      receipts.push(receipt)
    }
  }
  { "loss": loss, "comparable": comparable, "checks": receipts }
}
