///|
test "trace rejects ambiguity, reuse, a changed digest and mismatched models" {
  let id = "11111111-1234-4000-8111-123456789012"
  let hash = digest("actual")
  let claw : Json = {
    "schema": "moonclaw.round.v1",
    "model": "m",
    "roundKey": id,
    "requestSha256": hash,
  }
  fn log(request : String, status : Int32, actual : String) -> Json {
    {
      "app_type": "openclaw",
      "model": actual,
      "request_model": "m",
      "request_id": "r",
      "latency_ms": 70,
      "status_code": status,
      "session_id": "never-include",
      "route": {
        "outcome": "completed",
        "sentModel": "m",
        "roundKey": id,
        "requestSha256": request,
      },
    }
  }
  let valid = log(hash, 200, "m")
  let seen : Set[String] = Set([])
  for
    rows in [
      [],
      [valid, valid],
      [log(hash, 503, "m")],
      [log(hash, 200, "other")],
      [log(digest("other"), 200, "m")],
    ] {
    assert_true(
      (Some(trace_join(claw, rows, "moongate/m", seen)) catch { _ => None })
      is None,
    )
  }
  let receipt = trace_join(claw, [valid], "moongate/m", seen)
  assert_false(receipt.stringify().contains("never-include"))
  assert_true(
    (Some(trace_join(claw, [valid], "moongate/m", seen)) catch { _ => None })
    is None,
  )
}
