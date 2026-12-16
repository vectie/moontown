///|
/// Expose raw discrepancies only. No claim category or verified answer
/// appears in the input to the actor. One question per channel per pack.
fn signals(row : Json) -> Json raise {
  guard row
    is {
      "rows": Array(items),
      "cutoff": Number(cut, ..),
      "claim": [Number(t, ..), Number(n, ..)],
      ..
    } else {
    fail("Bad materials")
  }
  let ids = Set([])
  let mut elapsed = 0.0
  let mut count = 0.0
  let mut converted = 0.0
  let mut late = false
  for data in items {
    guard data
      is [
        Number(k, ..),
        Number(at, ..),
        Number(duration, ..),
        Number(mul, ..),
        Number(done, ..),
      ] else {
      fail("Bad row")
    }
    elapsed += duration
    count += done
    converted += duration * mul
    late = late || at > cut
    ids.insert(k.to_int())
  }
  fn bit(b : Bool) -> Double {
    if b {
      1.0
    } else {
      0.0
    }
  }
  [
    bit(t == elapsed),
    bit(t == converted),
    bit(n == count),
    bit(n == items.length().to_double()),
    bit(late),
    bit(ids.length() < items.length()),
  ]
}

///|
async fn policy_inputs(root : String, secret : String) -> Array[Json] {
  let menus : Array[Json] = []
  for family in ["policy-train", "policy-eval"] {
    for k in 0..<4 {
      let name = family + "-" + k.to_string()
      let (data, key) = packet(secret, name)
      guard verified(root, name) == data &&
        verified(root, name, key=true) == key &&
        key is Object(keys) else {
        fail("Unreviewed material")
      }
      let (ids, rows) = checker_rows(data)
      let material = digest(data.stringify())
      let no = []
      let yes = []
      for i, id in ids {
        if keys[id] is { "valid": true, .. } {
          yes.push(i)
        } else {
          no.push(i)
        }
      }
      guard no.length() == 4 && yes.length() == 4 else {
        fail("Expected clean controls")
      }
      for kind in ["discover", "check"] {
        let probe = kind == "discover"
        let options = if probe {
          [no[k], yes[(k + 1) % 4], yes[(k + 2) % 4], yes[(k + 3) % 4]]
        } else {
          [yes[k], no[(k + 1) % 4], no[(k + 2) % 4], no[(k + 3) % 4]]
        }
        options.sort()
        let features = []
        for i in options {
          features.push(signals(rows[i]))
        }
        menus.push({
          "id": name + "-" + kind,
          "series": family,
          "kind": kind,
          "held": family == "policy-eval",
          "material": material,
          "features": features,
          "targets": options.map(i => {
            if probe {
              no.contains(i)
            } else {
              yes.contains(i)
            }
          }),
        })
      }
    }
  }
  menus
}

///|
/// License is restricted to regenerated synthetic packets. Originals stay
/// in the examiner's directory. Neither held-out labels nor previous traces
/// enter the optimizer. The worker never installs its parameters.
async fn policy_pilot(
  root : String,
  seed : String,
  manifest_hash : String,
) -> Json {
  guard digest(read(root + "/holdout/manifest.json").stringify()) ==
    manifest_hash else {
    fail("Check the sealed manifest")
  }
  let items = policy_inputs(root, @fs.read_file(seed).text().trim().to_owned())
  let id = digest(Json::array(items).stringify())
  let base = root + "/policy/" + id
  dir(base)
  let completed = base + "/summary.json"
  if @fs.exists(completed) {
    return read(completed)
  }
  let lease = base + "/request.json"
  seal(lease, {
    "id": id,
    "memory_mib": 256,
    "time_ms": 30000,
    "node": "local-cpu",
    "licensed": true,
  })
  let schedule = @integration.run_json(
    setting("MOONTOWN_EVOLUTION_SERVICES_BIN"),
    ["place", lease],
  )
  guard schedule
    is { "workload_id": String(key), "selected_node_id": "local-cpu", .. } &&
    id == key else {
    fail("No local capacity")
  }
  let work = base + "/work.json"
  seal(work, {
    "items": items,
    "schema": "moontown.policy.local.v1",
    "placement": schedule,
    "permit": {
      "manifest": manifest_hash,
      "usage": "synthetic-research",
      "publish": false,
      "train": true,
      "digest": id,
    },
  })
  let start = now()
  let record = base + "/trial.json"
  if !@fs.exists(record) {
    let result = @async.with_timeout(30000, () => {
      @integration.run_json(setting("MOONTOWN_POLICY_BIN"), ["pilot", work])
    })
    seal(record, { "result": result, "elapsed_ms": now() - start })
  }
  guard read(record)
    is {
      "elapsed_ms": elapsed,
      "result": {
        "trajectory": Array(rows),
        "before": { "holdout": old, .. },
        "after": { "holdout": fresh, .. },
        "rollback_verified": true,
        "candidate": candidate,
        "publication": false,
        "parent": parent,
        ..
      },
      ..
    } &&
    rows.all(r => {
      r is { "case": String(q), .. } && q.has_prefix("policy-train-")
    }) else {
    fail("Invalid policy receipt")
  }
  let out : Json = {
    "actor": "evolution-linear-v1",
    "before": old,
    "after": fresh,
    "elapsed_ms": elapsed,
    "train_packs": 4,
    "unseen_packs": 4,
    "trajectory_groups": rows.length(),
    "model": candidate,
    "reverted_to": parent,
    "metered_cost": Json::null(),
    "publication": false,
    "decision": "hold",
    "id": id,
  }
  seal(completed, out)
  out
}
