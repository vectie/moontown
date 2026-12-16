///|
fn example_book_tool() -> Json {
  {
    "action": "code",
    "topic": "path",
    "why": "study",
    "refute": "zero",
    "need": "",
    "parent": "",
    "history": 6,
    "h": 2,
    "split": "positive",
    "examples": [0, 5],
    "moonbit": "pub fn score(b : Array[Array[Double]]) -> Double? { Some(b[5][3]-b[0][3]) }",
  }
}

///|
test "MoonBit source is bound to the protocol and repair cannot edit the expected answers" {
  let proposal = example_book_tool()
  assert_true(valid_open_proposal(proposal, { "board": [] }))
  guard revised_source(proposal, {
      "moonbit": "repaired",
      "examples": [1, 2],
      "h": 5,
      "history": 10,
    })
    is Some(next) else {
    fail("repair")
  }
  assert_true(
    next
    is { "h": 2, "history": 6, "examples": [0, 5], "moonbit": "repaired", .. },
  )
  assert_true(extension_signature(proposal) != extension_signature(next))
  assert_true(revised_source(proposal, { "moonbit": "" }) is None)
  guard proposal is Object(fields) else { fail("missing tool") }
  fields["program"] = []
  assert_false(valid_open_proposal(proposal, { "board": [] }))
  fields.remove("program")
  fields["action"] = "test"
  assert_false(valid_open_proposal(proposal, { "board": [] }))
}

///|
test "peer reuse is bound to the published method without mixed formula fields" {
  guard example_book_tool() is Object(fields) else { fail("tool") }
  let copy = inherit_method(
    {
      "action": "test",
      "cross": [],
      "program": [],
      "history": 40,
      "h": 4,
      "examples": [],
    },
    fields,
  )
  assert_true(valid_source_plan(copy))
  assert_eq(open_signature(copy), open_signature(example_book_tool()))
  let formula = inherit_method(fields, {
    "program": [["score", "id", 0]],
    "cross": [],
    "history": 8,
    "h": 2,
  })
  assert_false(formula is { "moonbit": _, .. })
  assert_false(formula is { "examples": _, .. })
}

///|
async test "real Book, supervision, replay and reuse of the generated MoonBit score" {
  guard @env.get_env_var("MOONTOWN_BOOK_TAPE_TEST") is Some(snapshot) else {
    return
  }
  scratch_book_lock.acquire()
  defer scratch_book_lock.release()
  let root = @fs.tmpdir(prefix="town-score")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/wiki")
  @fs.write_file(root + "/book.json", "{\"id\":\"scratch\"}")
  let saved = @env.get_env_var("MOONTOWN_RESEARCH_WIKI")
  @env.set_env_var("MOONTOWN_RESEARCH_WIKI", root + "/wiki")
  defer (if saved is Some(value) {
    @env.set_env_var("MOONTOWN_RESEARCH_WIKI", value)
  } else {
    @env.unset_env_var("MOONTOWN_RESEARCH_WIKI")
  })
  let tape = read_daily(snapshot)
  // Exercise the entire file-based path beyond both the former source
  // ceiling and the generic inbox payload, including registration and reuse.
  guard example_book_tool() is Object(plan_fields) &&
    plan_fields.get("moonbit") is Some(String(source)) else {
    fail("missing score")
  }
  let original = "// inherited observations\n".repeat(6000) + source
  plan_fields["moonbit"] = Json::string(original)
  let plan = Json::object(plan_fields)
  let result = code_trial(root, "test", plan, tape)
  guard result
    is {
      "language": "moonbit",
      "source": String(path),
      "audit": { "sessions": 27, .. },
      ..
    } else {
    fail(result.stringify())
  }
  assert_true(path.has_prefix("sources/"))
  assert_eq(@fs.readdir(root + "/inbox"), ["moonfish-tools.json"])
  let second = code_trial(root, "test", plan, tape)
  assert_eq(result, second)
  guard result is { "digest": String(key), "result": String(output), .. } &&
    tape is { "day": String(at), .. } else {
    fail("unbound result")
  }
  daily_dir(root + "/studies/market")
  let file = root + "/studies/market/" + at + ".json"
  let raw = tape.stringify()
  persist(file, raw)
  persist(file + ".sha", sha(raw))
  assert_true(
    method_sample(root, root, at, key, output, Map([]))
    is { "signals": Array(dates), .. } &&
    dates.length() == 27,
  )
  // Register only after both receipts, then use from a second scratch Book.
  let saved_library = @env.get_env_var("MOONFISH_TOOL_HOME")
  @env.set_env_var("MOONFISH_TOOL_HOME", root + "/shared")
  defer (if saved_library is Some(v) {
    @env.set_env_var("MOONFISH_TOOL_HOME", v)
  } else {
    @env.unset_env_var("MOONFISH_TOOL_HOME")
  })
  let event : Json = {
    "day": at,
    "public": {
      "by": "A",
      "id": "test",
      "parent": "",
      "topic": "trial",
      "status": "tool",
      "measurement": result,
    },
  }
  persist(root + "/event.json", event.stringify())
  let receipt = library_command(root, "register", root)
  guard receipt is { "registered": true, "version": String(version), .. } else {
    fail("Missing tool")
  }
  assert_eq(library_command(root, "register", root), receipt)
  daily_dir(root + "/second/wiki")
  persist(root + "/second/book.json", ({ "id": "second" } : Json).stringify())
  @env.set_env_var("MOONTOWN_RESEARCH_WIKI", root + "/second/wiki")
  assert_eq(library_index(root).length(), 1)
  let prior : Json = { "library": [], "board": [] }
  let remembered : Json = { "action": "inspect", "method_id": "test" }
  let (missing, empty) = resolve_method(root, remembered, prior, [Json::null()])
  assert_false(method_choice_valid(missing, empty))
  let (resolved, allowed) = resolve_method(root, remembered, prior, [event])
  assert_true(method_choice_valid(resolved, allowed))
  assert_true(resolved is { "version": String(v), .. } && v == version)
  assert_true(prior is { "library": [], .. })
  let fork = root + "/commons/branch/B"
  daily_dir(fork)
  guard example_book_tool() is Object(child) else { fail("missing score") }
  child["moonbit"] = "pub fn score(b : Array[Array[Double]]) -> Double? { Some(b[5][3]-b[1][3]) }"
  child["examples"] = [0, 4]
  child["change"] = "shorter interval"
  child["basis"] = {
    "version": version,
    "author": "A",
    "entry": "score",
    "origin": "test",
  }
  let proposal = Json::object(child)
  prepare_base(root, root + "/commons/branch", proposal)
  let changed = code_trial(fork, "child", proposal, tape)
  let comparison = compare_base(fork, proposal, changed, tape)
  guard comparison
    is {
      "before": String(parent),
      "after": String(measured),
      "version": String(v),
      "raw_sha256": String(pin),
      ..
    } &&
    v != version &&
    pin == sha(tape.stringify()) &&
    parent == output &&
    changed is { "result": String(actual), .. } &&
    actual == measured else {
    fail("unbound method comparison")
  }
  assert_eq(compare_base(fork, proposal, changed, tape), comparison)
  let branch : Json = {
    "day": at,
    "folder": "branch/B",
    "public": {
      "id": "child",
      "by": "B",
      "parent": "test",
      "topic": "shorter",
      "status": "tool",
      "measurement": changed,
      "comparison": comparison,
    },
  }
  persist(fork + "/event.json", branch.stringify())
  library_register(root, branch, Map([]))
  assert_eq(library_index(root).length(), 2)
  let registered = load_tool(root, version)
  assert_true(
    registered is { "moonbit": String(actual), .. } && actual == original,
  )
  assert_true(sha(registered.stringify()) == version)
  assert_true(sha(load_tool(root, v).stringify()) == v)
  let verification = verify_library_tool(root, version, at)
  guard verification is { "replay": reused, "raw_sha256": raw, .. } else {
    fail("verification")
  }
  let folder = "verification/" + at + "/" + version
  let replay_entry : Json = {
    "folder": folder,
    "by": "B",
    "day": at,
    "public": {
      "id": "replay",
      "by": "B",
      "status": "reused",
      "measurement": reused,
    },
  }
  persist(root + "/commons/" + folder + "/event.json", replay_entry.stringify())
  assert_true(
    thread_inputs(root, [replay_entry], "B", at)
    is [{ "id": "replay", "verified_input": { "raw_sha256": key, .. }, .. }] &&
    raw == key,
  )
  assert_true(thread_inputs(root, [replay_entry], "A", at) is [])
  assert_true(
    verification
    is { "replay": { "result": String(out), .. }, "scored": false, .. } &&
    out == output,
  )
  @env.set_env_var("MOONTOWN_RESEARCH_WIKI", root + "/wiki")
  let report = open_compute(root, {
    "contract": "moonfish.factor.v1",
    "tape": tape,
    "plan": plan,
  })
  assert_true(
    report
    is {
      "freeze": { "lead": Array(names), .. },
      "early": _,
      "late": _,
      "scored": false,
      "orders_enabled": false,
      ..
    } &&
    names.length() > 0,
  )
  daily_dir(root + "/panel")
  let panel = code_trial(root + "/panel", "coverage", panel_example(), tape)
  assert_true(
    panel
    is {
      "source": String(file),
      "audit": {
        "retrospective": true,
        "metrics": { "sessions": 85, "symbols": Number(n, ..), .. },
        ..
      },
      ..
    } &&
    n >= 2800 &&
    file.has_suffix(".mbt"),
    msg=panel.stringify(),
  )
}

///|
fn panel_example() -> Json {
  {
    "topic": "coverage",
    "need": "",
    "parent": "",
    "why": "check",
    "refute": "zero",
    "action": "code",
    "split": "report",
    "metrics": ["symbols", "sessions"],
    "moonbit": "pub fn report(x : Array[Array[Array[Double]]]) -> Array[Double] { [x.length().to_double(), x[0].length().to_double()] }",
    "examples": [[1, 85], [1, 85]],
  }
}

///|
test "a historical panel report must not be inherited as a prediction" {
  let plan = panel_example()
  assert_true(valid_open_proposal(plan, { "board": [] }))
  let reuse : Json = {
    "action": "test",
    "reuse": true,
    "parent": "p",
    "topic": "q",
    "why": "w",
    "refute": "no",
    "need": "",
  }
  assert_false(
    valid_open_proposal(reuse, { "board": [{ "id": "p", "status": "report" }] }),
  )
  guard plan is Object(fields) else { fail("plan") }
  fields["metrics"] = ["x", "x"]
  assert_false(valid_open_proposal(plan, { "board": [] }))
  let series : Array[Json] = Array::make(81, 0)
  fields["examples"] = [series, series]
  fields["metrics"] = Json::array(
    Array::makei(81, i => Json::string(i.to_string())),
  )
  assert_true(valid_open_proposal(plan, { "board": [] }))
}

///|
test "original and repaired source retain whitespace, examples and identity" {
  let body = "    // inherited measurements\n".repeat(6000) +
    "pub fn score(b : Array[Array[Double]]) -> Double? { Some(b[5][3]-b[0][3]) }"
  let submitted = attach_implementation(example_book_tool(), {
    "moonbit": body,
    "examples": [9, 9],
  })
  assert_true(valid_source_plan(submitted))
  assert_true(
    submitted is { "examples": [0, 5], "moonbit": String(s), .. } && s == body,
  )
  let repair = body + "\n"
  assert_true(
    revised_source(submitted, { "moonbit": repair, "examples": [1, 2] })
    is Some({ "moonbit": String(v), "examples": [0, 5], .. }) &&
    v == repair,
  )
  assert_true(revised_source(submitted, { "moonbit": " " }) is None)
}
