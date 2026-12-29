///|
/// Definitions are shared by the local account. A Book owns its notes and
/// receipts, while the same code may be studied by a different Book.
async fn library_command(root : String, op : String, arg : String) -> Json {
  let home = configured("HOME")
  let wiki = @env.get_env_var("MOONTOWN_RESEARCH_WIKI").unwrap_or(
    home + "/moonsuite/books/moonfish-finance/wiki",
  )
  guard wiki.has_suffix("/wiki") &&
    read_daily(wiki[:wiki.length() - 5].to_owned() + "/book.json")
    is { "id": String(book), .. } else {
    fail("No research Book")
  }
  let library = @env.get_env_var("MOONFISH_TOOL_HOME").unwrap_or(
    home + "/.moonsuite/products/moonfish/research-tools",
  )
  let bin = @env.get_env_var("MOONPROJ_WORKER_MOONFISH").unwrap_or(
    root + "/bin/fish",
  )
  guard bin.has_prefix("/") && library.has_prefix("/") else {
    fail("Invalid MoonFish paths")
  }
  @integration.run_json(bin, ["research-tools", library, book, op, arg])
}

///|
async fn library_register(
  root : String,
  event : Json,
  snapshots : Map[String, Json],
) -> Unit {
  guard event
    is {
      "folder": String(folder),
      "day": String(day),
      "public": {
        "status": "tool"
        | "report",
        "id": String(id),
        "measurement": { "digest": String(key), "result": String(hash), .. },
        ..
      },
      ..
    } else {
    return
  }
  let dir = root + "/commons/" + folder
  guard !(method_sample(root, dir, day, key, hash, snapshots) is Null) else {
    fail("Missing verified diagnostic inputs")
  }
  let receipt = library_command(root, "register", dir)
  guard receipt
    is {
      "registered": true,
      "origin": String(origin),
      "version": String(v),
      ..
    } &&
    id == origin &&
    read_daily(dir + "/desk-" + key + ".json") is { "draft": spec, .. } &&
    sha(spec.stringify()) == v else {
    fail("Mismatched tool registration")
  }
  persist(dir + "/registered.json", receipt.stringify())
}

///|
/// Replay registration alone after a crash or upgrade. Do not redispatch
/// the study, reissue its prompt or publish a second journal event.
async fn library_migrate(root : String, log : Array[Json]) -> Json {
  let snapshots = Map([])
  let issues : Array[String] = []
  for event in log {
    guard event
      is { "public": { "status": "report" | "tool", "id": String(id), .. }, .. } else {
      continue
    }
    library_register(root, event, snapshots) catch {
      _ => issues.push(id)
    }
  }
  let catalog = library_command(root, "list", "")
  guard catalog is { "tools": Array(tools), .. } else { fail("No library") }
  let record : Json = { "registered": tools.length(), "unverified": issues }
  resident_write(root + "/commons/registration.json", record.stringify())
  record
}

///|
async fn load_tool(root : String, version : String) -> Json {
  let item = library_command(root, "show", version)
  guard item
    is { "definition": spec, "metadata": { "version": String(v), .. }, .. } &&
    v == version &&
    sha(spec.stringify()) == version else {
    fail("Wrong tool version")
  }
  spec
}

///|
fn library_request(x : Json, inputs : Json) -> Bool {
  guard x is { "version": String(version), "action": String(action), .. } &&
    inputs is { "library": Array(items), .. } &&
    !(x is { "reuse": true, .. }) &&
    !(x is { "split": "report", .. }) &&
    !(x is { "moonbit": _, .. }) &&
    !(x is { "program": _, .. }) &&
    action is ("inspect" | "use" | "test") else {
    return false
  }
  if items.any(row => {
      row is { "version": String(v), "entry": String(entry), .. } &&
      v == version &&
      (action != "test" || entry == "score")
    }) {
    return true
  }
  // Recent search results are not a complete inventory. A resident may
  // follow an exact version already on their visible, frozen board. The
  // worker still resolves it through the Book-scoped content hash.
  action is ("inspect" | "use") &&
  (published_version(inputs, version) || returned_version(x, inputs))
}

///|
/// The board can project just a short title even for the resident's own
/// result. Follow only the exact version in the cited, frozen receipt.
fn returned_version(x : Json, inputs : Json) -> Bool {
  guard x is { "parent": String(parent), "version": String(version), .. } &&
    !parent.is_empty() &&
    version.length() == 64 &&
    version.iter().all(c => c is ('a'..<='f' | '0'..<='9')) &&
    inputs
    is {
      "thread": {
        "result": {
          "id": String(id),
          "status": String(status),
          "measurement": measurement,
          ..
        },
        ..
      },
      ..
    } &&
    id == parent else {
    return false
  }
  match (status, measurement) {
    ("searched", { "tools": Array(items), .. }) =>
      items.any(item => {
        item is { "version": String(v), "entry": "score" | "report", .. } &&
        v == version
      })
    ("report" | "tool" | "inspected" | "reused", { "version": String(v), .. }) =>
      v == version
    _ => false
  }
}

///|
fn published_version(inputs : Json, version : String) -> Bool {
  version.length() == 64 &&
  version.iter().all(c => c is ('a'..<='f' | '0'..<='9')) &&
  inputs is { "board": Array(board), .. } &&
  board.any(card => {
    card
    is {
      "id": String(id),
      "status": "tool"
      | "report"
      | "reused",
      "measurement": { "version": String(key), .. },
      ..
    } &&
    !id.is_empty() &&
    key == version
  })
}

///|
async fn library_replay(dir : String, spec : Json, tape : Json) -> Json {
  guard !(spec is { "entry": "opening", .. }) else {
    fail("Opening tools require the overnight event panel")
  }
  let report = open_compute(dir, {
    "contract": "moonfish.factor.v1",
    "diagnostic": spec,
    "tape": tape,
  })
  guard report is { "audit": summary, "records": Array(rows), .. } &&
    !rows.is_empty() else {
    fail("Missing tool result")
  }
  persist(dir + "/diagnostic.json", report.stringify())
  {
    "version": sha(spec.stringify()),
    "mode": "reuse",
    "audit": summary,
    "result": sha(report.stringify()),
  }
}

///|
async fn library_index(root : String) -> Array[Json] {
  guard library_command(root, "list", "") is { "tools": Array(items), .. } else {
    fail("No tool catalog")
  }
  // The price-only resident shelf cannot supply event7x6 inputs. Event
  // methods remain discoverable through station tools and research_search.
  items.filter(item => !(item is { "entry": "opening", .. }))
}

///|
/// Explicit verification lives outside the residents' journal. A manual
/// replay must never appear as an autonomous finding or generate a reward.
async fn verify_library_tool(
  root : String,
  version : String,
  day : String,
) -> Json {
  guard day.length() == 10 &&
    day[4] == '-' &&
    day[7] == '-' &&
    day.iter().all(c => c is ('0'..<='9' | '-')) &&
    @fs.exists(root + "/studies/market/" + day + ".json.sha") else {
    fail("Use a sealed market day")
  }
  let spec = load_tool(root, version)
  let tape = study_tape(root, day)
  let dir = root + "/commons/verification/" + day + "/" + version
  daily_dir(dir)
  let lock = @fs.open(
    dir + "/verify.lock",
    mode=ReadWrite,
    create_mode=OpenOrCreate,
  )
  defer lock.close()
  guard lock.try_lock(Exclusive) else { fail("Verification in progress") }
  let result = library_replay(dir, spec, tape)
  let proof : Json = {
    "replay": result,
    "raw_sha256": sha(tape.stringify()),
    "scored": false,
    "orders_enabled": false,
  }
  persist(dir + "/verification.json", proof.stringify())
  proof
}
