///|
/// Use an operator-selected native field host. No path, argument or
/// executable is obtained from the public board or a model response.
async fn field_command(args : Array[String]) -> String {
  guard args is [mode, root, ..] && root.has_prefix("/") && root != "/" else {
    fail(
      "discovery field prototype|experiment|explore|industry|run|verify|status|pause|resume ABS_STATION ...",
    )
  }
  if args is [_, _, worker, target, ..] &&
    mode
    is ("run" | "verify" | "industry" | "explore" | "experiment" | "prototype") {
    guard worker.has_prefix("/") &&
      @fs.exists(worker) &&
      @string.parse_int(target) is n &&
      n > 0 &&
      (mode is ("explore" | "prototype") || n <= 32) else {
      fail("Provide a trusted native field host and a positive wave target")
    }
    let options = match args {
      ["prototype", _, _, _, home, session, samples, scope] if samples.has_prefix(
          "/",
        ) &&
        @fs.exists(samples) &&
        scope is ("cp" | "cn") =>
        ["prototype", root, target, home, session, samples, scope]
      ["experiment", _, _, _, home, session, brief] if brief.has_prefix("/") &&
        @fs.exists(brief) => ["experiment", root, target, home, session, brief]
      ["explore", _, _, _, home, session, cards, focus] if cards.has_prefix("/") &&
        @fs.exists(cards) =>
        ["explore", root, target, home, session, cards, focus]
      ["explore", _, _, _, home, session, cards] if cards.has_prefix("/") &&
        @fs.exists(cards) => ["explore", root, target, home, session, cards]
      ["industry", _, _, _, home, session, focus, cards] if cards.has_prefix(
          "/",
        ) &&
        @fs.exists(cards) =>
        ["station-industry", root, target, home, session, focus, cards]
      ["verify", _, _, _] => ["station-verify", root, target]
      ["run", _, _, _, home, session] =>
        ["station", root, target, home, session]
      ["run", _, _, _, home, session, delay] =>
        ["station", root, target, home, session, delay]
      _ =>
        fail(
          "field prototype ROOT HOST TARGET HOME SESSION ABS_SAMPLES cp|cn | field experiment ROOT HOST TARGET HOME SESSION ABS_BRIEF | field explore ROOT HOST TARGET HOME SESSION ABS_CARDS | field industry ROOT HOST TARGET HOME SESSION FOCUS ABS_CARDS | field run ROOT HOST TARGET HOME SESSION [SECONDS] | field verify ROOT HOST TARGET",
        )
    }
    return @integration.run_checked(worker, options).stdout.trim().to_owned()
  }
  let open_study = @fs.exists(root + "/explore.lock")
  guard args.length() == 2 && (open_study || @fs.exists(root + "/station.lock")) else {
    fail("Expected an initialized field station")
  }
  let marker = root + "/PAUSE"
  match mode {
    "pause" =>
      if !@fs.exists(marker) {
        @fs.write_file(
          marker,
          "moontown-field-pause",
          permission=0o600,
          create_mode=CreateNew,
        )
      }
    "resume" =>
      if @fs.exists(marker) {
        guard @fs.read_file(marker).text() == "moontown-field-pause" else {
          fail("External pause marker")
        }
        @fs.remove(marker)
      }
    "status" => ()
    _ => fail("Unknown field command")
  }
  if open_study {
    let file = root + "/ventures.json"
    let board = if @fs.exists(file) {
      @json.parse(@fs.read_file(file).text())
    } else {
      Json::object({ "wave": 0, "notes": [] })
    }
    return exploration_status(board, @fs.exists(marker)).stringify()
  }
  let mut prior = ""
  let mut completed = 0
  let mut joins = 0
  let mut tests = 0
  let authors : Map[String, String] = Map([])
  for i in 1..<=32 {
    let path = root + "/round-\{i}.json"
    if !@fs.exists(path) {
      continue
    }
    let raw = @fs.read_file(path).text()
    guard i == completed + 1 &&
      @json.parse(raw, reject_duplicate_keys=true)
      is {
        "contract": "moontown.field-round.v1",
        "round": Number(n, ..),
        "previous": String(prev),
        "entries": Array(entries),
        ..
      } &&
      n == i.to_double() &&
      prev == prior else {
      fail("Broken field history")
    }
    for e in entries {
      guard e
        is {
          "owner": String(who),
          "id": String(id),
          "plan": { "action": String(action), "parent": String(parent), .. },
          ..
        } else {
        fail("Malformed entry")
      }
      if !(action is ("stop" | "pass")) {
        tests += 1
        if authors.get(parent) is Some(other) && other != who {
          joins += 1
        }
      }
      authors[id] = who
    }
    prior = digest(raw)
    completed = i
  }
  let result : Json = {
    "completed": completed,
    "probes": tests,
    "peer_references": joins,
    "paused": @fs.exists(marker),
    "head": prior,
    "verification": "chain_only",
  }
  result.stringify()
}

///|
fn exploration_status(board : Json, paused : Bool) -> Json raise {
  guard board is { "wave": wave, "notes": Array(notes), .. } else {
    fail("Cannot read exploration board")
  }
  let authors : Map[String, String] = Map([])
  let mut links = 0
  for n in notes {
    if n
      is {
        "id": String(id),
        "resident": String(who),
        "parent": String(parent),
        ..
      } {
      if authors.get(parent) is Some(other) && other != who {
        links += 1
      }
      authors[id] = who
    }
  }
  {
    "mode": "explore",
    "prototype_runs": if board is { "prototypes": Array(builds), .. } {
      builds.length()
    } else {
      0
    },
    "experiments": if board is { "cycles": Array(cycles), .. } {
      cycles.length()
    } else {
      0
    },
    "completed": wave,
    "observations": notes.length(),
    "peer_references": links,
    "paused": paused,
  }
}
