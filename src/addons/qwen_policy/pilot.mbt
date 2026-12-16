///|
/// An optional, small CPU actor. The same rollout, advantage, optimizer and
/// comparison code as the Qwen study, but a different, explicitly named model.
/// Features are computed without labels. Never import trajectories.
#derive(FromJson)
priv struct Menu {
  id : String
  kind : String
  series : String
  held : Bool
  material : String
  features : Array[Array[Double]]
  targets : Array[Bool]
}

///|
fn local_pass(digest : String, items : Array[Menu]) -> (Study, Pass) raise {
  let tasks = []
  let rows = []
  let ids = Set([])
  let train = Set([])
  let mut held = false
  let actor = sha(
    "evolution-linear-v1/raw-residual/normalized/weak-position-prior",
  )
  for item in items {
    guard item.kind is ("check" | "discover") &&
      item.features.length() == 4 &&
      item.targets.length() == 4 &&
      item.targets.contains(true) &&
      item.targets.contains(false) &&
      !ids.contains(item.id) &&
      item.material.length() == 64 &&
      !item.series.is_blank() &&
      (item.held || !held) else {
      fail("Invalid policy menu")
    }
    ids.insert(item.id)
    held = item.held
    if held {
      guard !train.contains(item.material) else {
        fail("Reused training issue")
      }
    } else {
      train.insert(item.material)
    }
    let code = if item.kind == "discover" { 0 } else { 40 }
    let task : Task = {
      id: item.id,
      series: item.series,
      kind: item.kind,
      held,
      prompt: item.material,
      options: Array::makei(4, k => {
        ({ id: k.to_string(), event: item.targets[k], } : OptionRow)
      }),
    }
    tasks.push(task)
    for turn in 0..<4 {
      let raw = Array::make(DIM, 0.0)
      let tokens = [code]
      for j in 0..<4 {
        let visible = item.features[(j + turn) % 4]
        guard visible.length() == 6 && visible.all(v => v >= 0.0 && v <= 1.0) else {
          fail("Unbounded feature")
        }
        for k, v in visible {
          raw[code + 6 * j + k] = v * 4.0
          tokens.push((v * 100.0).to_int())
        }
        raw[FIRST + j] = 0.01 * (4 - j).to_double()
      }
      let normalized = softmax(raw).map(x => @math.ln(x))
      let row : Forward = {
        id: item.id,
        turn,
        prompt_sha: sha(ToJson::to_json(tokens).stringify()),
        tokens,
        generated: FIRST,
        raw: normalized,
      }
      rows.push(row)
    }
  }
  guard !train.is_empty() && held else {
    fail("Need training and unseen tasks")
  }
  let study : Study = {
    schema: "moontown.policy.local.v1",
    selection: digest,
    cases: tasks,
  }
  let pass : Pass = { dataset: digest, actor, inputs: digest, results: rows, }
  (study, pass)
}

///|
fn apply_adapter(before : Pass, model : Adapter) -> Pass raise {
  guard model.parent == before.actor &&
    model.dataset == before.dataset &&
    model.b.length() == DIM * 4 else {
    fail("Wrong parent")
  }
  let results = []
  for row in before.results {
    let z = project(row, model.b)
    let token = FIRST +
      @sampling.greedy(z, @sampling.SamplingLimits::new(1, 4)).token_id
    let scores = row.raw.copy()
    for j, v in z {
      scores[FIRST + j] = v
    }
    results.push({
      ..row,
      generated: token,
      raw: softmax(scores).map(x => @math.ln(x)),
    })
  }
  { ..before, actor: sha(ToJson::to_json(model).stringify()), results, }
}

///|
fn pilot(data : Json) -> Json raise {
  guard data
    is {
      "schema": "moontown.policy.local.v1",
      "permit": {
        "usage": "synthetic-research",
        "publish": false,
        "train": true,
        "digest": String(license),
        ..
      },
      "placement": {
        "selected_node_id": "local-cpu",
        "workload_id": String(id),
        ..
      },
      "items": Array(items),
      ..
    } &&
    license == id &&
    license == sha(Json::array(items).stringify()) &&
    items.length() <= 128 else {
    fail("Missing matched grant")
  }
  let menus : Array[Menu] = @json.from_json(Json::array(items))
  let (study, base) = local_pass(license, menus)
  let batch = rollout(study, base)
  let training = base.results.filter(r => {
    menus.any(q => !q.held && q.id == r.id)
  })
  let trace = Json::array(batch.receipts)
  let model = update(base, batch, training, sha(trace.stringify()), "joint")
  let candidate = apply_adapter(base, model)
  let control = compare(study, base, base, None)
  let trial = compare(study, base, candidate, Some(model))
  let (_, restored) = local_pass(license, menus)
  guard control == compare(study, base, restored, None) else {
    fail("Recovery drift")
  }
  {
    "model": "evolution-linear-v1",
    "parent": base.actor,
    "parameters": model,
    "candidate": candidate.actor,
    "trajectory": trace,
    "training_rows": training.length(),
    "before": control,
    "after": trial,
    "rollback_verified": true,
    "publication": false,
  }
}
