///|
/// Use an operator-selected native field host. No path, argument or
/// executable is obtained from the public board or a model response.
async fn field_command(args : Array[String]) -> String {
  guard args is [mode, root, ..] && root.has_prefix("/") && root != "/" else {
    fail(
      "discovery field industry|run|verify|status|pause|resume ABS_STATION ...",
    )
  }
  if args is [_, _, worker, target, ..] &&
    mode is ("run" | "verify" | "industry") {
    guard worker.has_prefix("/") &&
      @fs.exists(worker) &&
      @string.parse_int(target) is (1..<=32) else {
      fail("Provide a trusted native field host and 1..32 rounds")
    }
    let options = match args {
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
          "field industry ROOT HOST TARGET HOME SESSION FOCUS ABS_CARDS | field run ROOT HOST TARGET HOME SESSION [SECONDS] | field verify ROOT HOST TARGET",
        )
    }
    return @integration.run_checked(worker, options).stdout.trim().to_owned()
  }
  guard args.length() == 2 && @fs.exists(root + "/station.lock") else {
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
