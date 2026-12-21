///|
test "formula correction cannot change a study, shorten coverage, or expand it without a compiler request" {
  let intent : Json = {
    "action": "test",
    "history": 22,
    "h": 2,
    "topic": "original",
    "schedule": { "minimum": 3, "every": 2, "basis": "valid" },
  }
  let proposal : Json = {
    "history": 23,
    "h": 3,
    "topic": "new",
    "schedule": {},
    "cross": [],
    "program": [["score", "id", "c"], ["eligible", "id", 1]],
  }
  assert_true(
    formula_candidate(intent, proposal, false) is { "history": 22, .. },
  )
  let corrected = formula_candidate(intent, proposal, true)
  assert_true(
    corrected
    is {
      "history": 23,
      "h": 2,
      "topic": "original",
      "schedule": { "minimum": 3, .. },
      ..
    },
  )
  guard proposal is Object(fields) else { fail("proposal") }
  fields["history"] = 22
  assert_true(
    (Some(formula_candidate(corrected, proposal, true)) catch { _ => None })
    is None,
  )
  fields["history"] = 56
  assert_true(
    (Some(formula_candidate(corrected, proposal, true)) catch { _ => None })
    is None,
  )
}

///|
async test "a transient study failure is retryable only for the same sealed packet without a reply" {
  let root = @fs.tmpdir(prefix="study-busy")
  defer @fs.rmdir(root, recursive=true)
  let dir = root + "/store/.moonsuite/products/moonclaw/jobs/index"
  daily_dir(dir)
  let runs : Json = {
    "runs": [
      {
        "id": "run-oneoff-a",
        "status": "Failed",
        "error": ({ "retryable": true, "http_status": 503 } : Json).stringify(),
      },
    ],
  }
  persist(dir + "/runs.json", runs.stringify())
  persist(root + "/packet.json", ({ "packet_id": "a" } : Json).stringify())
  persist(root + "/question.txt", "sealed")
  assert_true(transient_study(root, "sealed"))
  assert_false(transient_study(root, "other"))
  persist(root + "/answer.json", "{}")
  assert_false(transient_study(root, "sealed"))
  assert_false(
    transient_failure(
      ({ "retryable": true, "http_status": 401 } : Json).stringify(),
    ),
  )
}
