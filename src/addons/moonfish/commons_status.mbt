///|
/// An edge is evidence of explicit uptake, never an award. Measure owners
/// and independent replays separately from messages and hypotheses.
fn open_counts(
  log : Array[Json],
  edges~ : Array[(String, String, String)] = [],
) -> Json {
  let authors : Map[String, String] = Map([])
  let measured = Set([])
  let evidence : Set[String] = Set([])
  let links : Array[Json] = []
  let adapted : Set[String] = Set([])
  let followups : Array[Json] = []
  let peer_results : Set[String] = Set([])
  let sources : Map[String, String] = Map([])
  let measured_sources : Set[String] = Set([])
  let supported_trials : Set[String] = Set([])
  let shared_trials : Set[String] = Set([])
  // A reply can cite a peer but execute the reader's own older code.
  // Only a previously published definition identifies the tool author.
  let versions : Map[String, (String, String)] = Map([])
  let origins : Map[String, String] = Map([])
  let published : Map[String, String] = Map([])
  let ambiguous = Set([])
  let proofs : Map[String, MethodProof] = Map([])
  let converged = Set([])
  let peer_versions = Set([])
  let derivatives = Set([])
  let readers = Set([])
  let mut peer_inspections = 0
  let mut changed_outputs = 0
  let mut self_runs = 0
  let mut peer_runs = 0
  let mut same_result = 0
  let mut reused = 0
  let mut questions = 0
  let mut retries = 0
  for record in log {
    guard record
      is {
        "public": {
          "id": String(id),
          "parent": String(parent),
          "by": String(who),
          "status": String(status),
          ..
        },
        ..
      } else {
      continue
    }
    if authors.get(parent) is Some(from) && from != who {
      if record is { "public": { "change": String(change), .. }, .. } &&
        !change.is_blank() &&
        !(status is ("blocked" | "duplicate" | "empty" | "unavailable" | "drop")) {
        adapted.insert(id)
        followups.push({
          "from": parent,
          "to": id,
          "authors": [from, who],
          "change": change,
          "status": status,
        })
      }
      links.push({
        "from": parent,
        "to": id,
        "authors": [from, who],
        "status": status,
      })
    }
    // Follow an explicit change through this author's own investigation.
    // A citation by itself, or a new author, cannot inherit a measurement.
    if authors.get(parent) == Some(who) && adapted.contains(parent) {
      adapted.insert(id)
    }
    if status == "idea" &&
      record
      is {
        "public": {
          "measurement": {
            "mode": "hypothesis",
            "source": { "url": String(url), .. },
            ..
          },
          ..
        },
        ..
      } {
      sources[id] = url
    } else if (authors.get(parent) == Some(who) || adapted.contains(id)) &&
      sources.get(parent) is Some(source) {
      sources[id] = source
    }
    let output = if status == "replayed" &&
      record is { "result": String(key), .. } {
      key
    } else if status is ("report" | "tool" | "reused") &&
      record
      is { "public": { "measurement": { "result": String(key), .. }, .. }, .. } {
      key
    } else {
      ""
    }
    if status == "reused" {
      reused += 1
    }
    if status == "inspected" &&
      record
      is { "public": { "measurement": { "version": String(v), .. }, .. }, .. } &&
      versions.get(v) is Some((author, _)) &&
      author != who &&
      !converged.contains((v, who)) &&
      !ambiguous.contains(v) {
      peer_inspections += 1
      edges.push((origins[v], id, "inspection"))
    }
    if output.length() == 64 &&
      record
      is { "public": { "measurement": { "version": String(v), .. }, .. }, .. } &&
      v.length() == 64 &&
      !ambiguous.contains(v) {
      if status is ("report" | "tool") {
        if method_proof(record) is Some(proof) &&
          !ambiguous.contains(proof.base) &&
          published.get(proof.origin) == Some(proof.base) &&
          authors.get(proof.origin) == Some(proof.author) {
          match versions.get(v) {
            None => {
              proofs[v] = proof
              edges.push((proof.origin, id, "derivation"))
              if proof.author != who {
                derivatives.insert(v)
                readers.insert(who)
                if proof.before != proof.after {
                  changed_outputs += 1
                }
              }
            }
            Some((origin, _)) if origin != who && proofs.get(v) == Some(proof) => {
              edges.push((origins[v], id, "convergence"))
              edges.push((proof.origin, id, "derivation"))
              converged.insert((v, who))
              if proof.author != who {
                readers.insert(who)
              }
            }
            _ => ()
          }
        }
        published[id] = v
      }
      match (status, versions.get(v)) {
        ("report" | "tool", None) => {
          versions[v] = (who, output)
          origins[v] = id
        }
        ("report" | "tool", Some((origin, _))) if origin != who &&
          (
            !converged.contains((v, who)) ||
            method_proof(record) != proofs.get(v)
          ) => ambiguous.insert(v)
        ("reused", Some((origin, prior))) =>
          if origin == who || converged.contains((v, who)) {
            self_runs += 1
          } else {
            peer_runs += 1
            edges.push((origins[v], id, "reuse"))
            readers.insert(who)
            peer_versions.insert(v)
            if prior == output {
              same_result += 1
            }
          }
        _ => ()
      }
    }
    if output != "" {
      if adapted.contains(id) {
        peer_results.insert(output)
      }
      if sources.get(id) is Some(url) {
        measured_sources.insert(url)
        supported_trials.insert(output)
        if adapted.contains(id) {
          shared_trials.insert(output)
        }
      }
    }
    authors[id] = who
    match status {
      "replayed" => {
        measured.insert(who)
        if record is { "result": String(key), .. } && key != "" {
          evidence.insert(key)
        }
      }
      "ask" => questions += 1
      "blocked" => retries += 1
      _ => ()
    }
  }
  {
    "questions": questions,
    "replayed": log
    .filter(e => e is { "public": { "status": "replayed", .. }, .. })
    .length(),
    "experimenters": measured.length(),
    "distinct_results": evidence.length(),
    "reading_hypotheses": log
    .filter(e => e is { "public": { "status": "idea", .. }, .. })
    .length(),
    "wiki_searches": log
    .filter(e => {
      e is { "public": { "status": "leads" | "empty", .. }, .. } &&
      !(e is { "public": { "measurement": { "reused_from": _, .. }, .. }, .. })
    })
    .length(),
    "wiki_reuses": log
    .filter(e => {
      e
      is {
        "public": {
          "status": "leads",
          "measurement": { "reused_from": _, .. },
          ..
        },
        ..
      }
    })
    .length(),
    "measured_source_urls": measured_sources.length(),
    "source_distinct_results": supported_trials.length(),
    "peer_source_distinct_results": shared_trials.length(),
    "reused": reused,
    "tool_reuse": {
      "self_runs": self_runs,
      "peer_runs": peer_runs,
      "peer_versions": peer_versions.length(),
      "peer_same_result": same_result,
      "peer_inspections": peer_inspections,
      "peer_executors": readers.length(),
      "peer_derivatives": derivatives.length(),
      "convergent_reproductions": converged.length(),
      "changed_outputs": changed_outputs,
      "unattributed": reused - self_runs - peer_runs,
    },
    "code_tools": log
    .filter(e => e is { "public": { "status": "tool" | "report", .. }, .. })
    .length(),
    "moonbit_tools": log
    .filter(e => {
      e
      is {
        "public": {
          "status": "tool"
          | "report",
          "measurement": { "language": "moonbit", .. },
          ..
        },
        ..
      }
    })
    .length(),
    "cross_resident": links,
    "peer_followups": followups,
    "peer_distinct_results": peer_results.length(),
    "blocked": retries,
  }
}

///|
async fn open_status(root : String) -> Json {
  let log = open_history(root)
  let visible = visible_history(root, "", log)
  let mayor = town_observer(visible)
  if mayor is Object(fields) {
    fields["observation"] = observe_commons(visible).summary
  }
  let base = root + "/commons"
  let residents : Array[Json] = []
  for name in research_residents {
    residents.push(ToJson::to_json(read_life(root, name)))
  }
  let day = decision_day(root)
  let path = base + "/live/budget-" + day + ".json"
  let used = if @fs.exists(path) && read_daily(path) is Array(keys) {
    keys.length()
  } else {
    0
  }
  let pending : Array[Json] = []
  let topics : Array[Json] = []
  for entry in log {
    guard entry is { "public": _, "folder": String(folder), .. } else {
      continue
    }
    let path = base + "/" + folder + "/tracking.json"
    if @fs.exists(path) &&
      read_daily(path)
      is {
        "id": id,
        "at": d,
        "plan": plan,
        "pending": Array(frozen),
        "marks": Array(marks),
        "status": status,
        ..
      } {
      pending.push({
        "id": id,
        "as_of": d,
        "schedule": plan,
        "signals": frozen.length(),
        "mature": marks.filter(m => !(m is { "missing": true, .. })).length(),
        "missing": marks.filter(m => m is { "missing": true, .. }).length(),
        "status": status,
      })
    }
    topics.push(desk_reviewed(root, entry))
  }
  {
    "residents": residents,
    "decision_day": day,
    "decisions_today": used,
    "mayor": mayor,
    "activity": open_counts(log),
    "tracking_errors": if @fs.exists(base + "/tracking.json") &&
      read_daily(base + "/tracking.json") is Array(reports) {
      reports.filter(r => r is { "status": "blocked", .. })
    } else {
      []
    },
    "tracking": pending,
    "journal": topics,
    "scored": false,
    "orders_enabled": false,
  }
}

///|
fn open_usable(report : Json, day : String) -> Bool {
  report
  is {
    "schema": "moontown.daily.v1",
    "mode": "close",
    "orders_enabled": false,
    "through": String(stamp),
    ..
  } &&
  day == stamp
}
