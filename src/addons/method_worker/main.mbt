///|
fn sha(text : String) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(@utf8.encode(text)))
}

///|
/// Only the public observations enter the temporary workspace. Run the
/// proposal against a generated array in a tool-free WASM program.
async fn examine(source : String, tasks : Json) -> Json {
  guard tasks is Array(rows) &&
    !rows.is_empty() &&
    rows.length() <= 64 &&
    source.length() <= 8192 &&
    source.contains("fn check(") &&
    !["extern", "import ", "fn main", "println(", "#external"].any(x => {
      source.contains(x)
    }) else {
    fail("Invalid checker")
  }
  let work = @fs.realpath(@fs.tmpdir(prefix="method-source"))
  defer @async.protect_from_cancel(() => @fs.rmdir(work, recursive=true))
  let scratch = @fs.realpath(@fs.tmpdir(prefix="method-run"))
  defer @async.protect_from_cancel(() => @fs.rmdir(scratch, recursive=true))
  let sdk = @fs.realpath(
    @env.get_env_var("MOON_HOME").unwrap_or(
      @env.get_env_var("HOME").unwrap() + "/.moon",
    ),
  )
  let code = StringBuilder()
  code.write_string(
    "///|\n" + source + "\n///|\nfn main {\n let results:Array[Json]=[]\n",
  )
  for row in rows {
    guard row
      is {
        "cutoff": Number(cut, ..),
        "claim": [Number(t, ..), Number(n, ..)],
        "rows": Array(batches),
        ..
      } &&
      batches.length() is (1..<=64) else {
      fail("Missing input")
    }
    let values : Array[Array[Int32]] = @json.from_json(Json::array(batches))
    guard values.all(b => b.length() == 5) else { fail("Unexpected input") }
    code.write_string(
      " results.push(ToJson::to_json(check(" +
      ToJson::to_json(values).stringify() +
      "," +
      cut.to_int().to_string() +
      ",[" +
      t.to_int().to_string() +
      "," +
      n.to_int().to_string() +
      "])))\n",
    )
  }
  code.write_string(" println(Json::array(results).stringify())\n}\n")
  @fs.write_file(work + "/checker.mbt", code.to_string(), permission=0o600)
  let limits = @sandbox.local_profile(
    "check-" + sha(source)[:12].to_owned(),
    work,
    scratch,
  )
  let reviewed = @env.get_env_var("MOONTOWN_REVIEWED_CHECKER_SHA256") ==
    Some(sha(source))
  let profile = {
    ..(if reviewed { limits.allow_degraded() } else { limits }),
    read_only_roots: [work, sdk + "/bin", sdk + "/lib"],
    allowed_commands: ["moon"],
  }
  let receipt = @sandbox.run_local_sandbox(
    profile,
    Exec(tool="moon", args=[
      "run", "--quiet", "--warn-list", "-a", "--target", "wasm-gc", "checker.mbt",
    ]),
    [{ capability_label: "moon", executable_path: sdk + "/bin/moon", }],
  )
  guard receipt.status is Exited &&
    receipt.exit_code == Some(0) &&
    !receipt.output_truncated else {
    fail(
      "Check failed " +
      ToJson::to_json(receipt.status).stringify() +
      " " +
      receipt.output +
      " " +
      ToJson::to_json(receipt.limit_reason).stringify(),
    )
  }
  let answers = @json.parse(
    receipt.output.trim().to_owned(),
    reject_duplicate_keys=true,
  )
  guard answers is Array(v) &&
    v.length() == rows.length() &&
    v.all(x => {
      x is [Number(a, ..), Number(b, ..)] &&
      a >= 0 &&
      b > 0 &&
      a.trunc() == a &&
      b.trunc() == b
    }) else {
    fail("Missing result")
  }
  {
    "source_sha256": sha(source),
    "input_sha256": sha(tasks.stringify()),
    "output": answers,
    "backend": receipt.backend,
    "enforcement": receipt.enforcement,
    "unverified_limits": receipt.unverified_limits,
  }
}

///|
async fn main {
  let raw = @utf8.decode(@stdio.stdin.read_all().binary())
  guard @json.parse(raw, reject_duplicate_keys=true)
    is {
      "contract": "moontown.check.v1",
      "source": String(src),
      "cases": cases,
      ..
    } else {
    fail("Wrong packet")
  }
  let result = examine(src, cases)
  let review = examine(src, cases)
  guard result == review else { fail("Non-repeatable output") }
  println(
    (
      {
        "contract": "moonproj.worker-result.v1",
        "worker": "check",
        "input_sha256": sha(raw),
        "reviewed": true,
        "result": result,
      } : Json).stringify(),
  )
}
