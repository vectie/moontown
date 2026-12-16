///|
/// Run fresh, paired read-only lookups against a single immutable snapshot.
/// Never use this cache for inference, open web searches, mutable queues or
/// independent reviewers. Clear it between problems and after the invocation.
async fn replay_lookup(
  program : String,
  args : Array[String],
  domain : String,
) -> String {
  let text = @integration.run_checked(program, args).stdout
  if domain == "moonbook" {
    guard text.contains("wiki/sources/" + args[3] + ".md") else {
      fail("Missing source")
    }
  } else {
    let data = @json.parse(text)
    guard (
        domain == "moonfind" &&
        data is { "selection": "book-terms.v1", "checked": _, .. }
      ) ||
      (domain == "lunanexa" && data is { "selected_node_id": "local-cpu", .. }) else {
      fail("No verified lookup")
    }
  }
  digest(text)
}

///|
async fn repeated(
  program : String,
  args : Array[String],
  domain : String,
  cache : Bool,
) -> (Meter, String) {
  let start = now()
  let mut output = ""
  let mut calls = 0
  let mut hits = 0
  let mut verified = 0
  for _ in 0..<3 {
    if cache && output != "" {
      hits += 1
      verified += 1
      continue
    }
    calls += 1
    let receipt = replay_lookup(program, args, domain) catch { _ => "" }
    if receipt != "" {
      if output == "" {
        output = receipt
      }
      if output == receipt {
        verified += 1
      }
    }
  }
  let meter : Meter = {
    calls,
    repeats: calls - 1,
    ms: (now() - start).to_double(),
    usd: None,
    human_ms: Some(0.0),
    verified,
    errors: 3 - verified,
    recurrent: 0,
    reused: hits,
  }
  (meter, output)
}

///|
async fn benchmark(root : String, domain : String, watch : String) -> Json {
  guard domain is ("moonbook" | "moonfind" | "lunanexa") else {
    fail("Only replayable reads")
  }
  let records = []
  let seen = Set([])
  for i in 0..<4 {
    let work = root + "/bench/" + domain + "/" + i.to_string()
    dir(work)
    let id = digest("read-" + i.to_string())
    let (bin, args, rev) = match domain {
      "moonbook" => {
        let book = work + "/book"
        let receipt = remember(book, work, { "probe": id })
        (
          setting("MOONTOWN_MOONBOOK_BIN"),
          ["wiki", "query", book, field(receipt, "id")],
          field(receipt, "source_sha256"),
        )
      }
      "moonfind" => {
        guard read(watch + "/allow.json")
          is { "offline": true, "queries": Array(names), .. } &&
          names.get(i) is Some(String(q)) &&
          !seen.contains(q) else {
          fail("Four scoped, distinct public snapshots required")
        }
        seen.insert(q)
        let hash = digest(
          @fs.read_file(watch + "/" + digest(q) + ".json").text(),
        )
        (setting("MOONTOWN_MOONFIND_BIN"), ["book-snapshot", watch, q], hash)
      }
      _ => {
        let lease = work + "/grant.json"
        seal(lease, {
          "id": id,
          "memory_mib": 256 + 64 * i,
          "time_ms": 30000,
          "node": "local-cpu",
          "licensed": true,
        })
        (
          setting("MOONTOWN_EVOLUTION_SERVICES_BIN"),
          ["place", lease],
          digest(read(lease).stringify()),
        )
      }
    }
    let a = repeated(bin, args, domain, i % 2 == 1)
    let b = repeated(bin, args, domain, i % 2 == 0)
    let (before, after) = if i % 2 == 0 { (a, b) } else { (b, a) }
    let same = before.1 == after.1 &&
      before.0.verified == 3 &&
      after.0.verified == 3
    let row : Paired = {
      issue: digest(id + rev),
      revision: rev,
      held: true,
      status: if same {
        "complete"
      } else {
        "failed"
      },
      opportunities: 3,
      control: before.0,
      treatment: if same {
        after.0
      } else {
        { ..after.0, verified: 0, errors: 3, reused: 0, }
      },
    }
    records.push(row)
  }
  compare_domain(root, {
    "schema": "moontown.aggregates.v1",
    "scope": "isolated-replay",
    "grant": "local-public-snapshot-only",
    "domain": domain,
    "floor": 1.0,
    "rows": records,
    "authorized": true,
  })
}
