///|
async test "station metering needs exact requests, separates transport retries and discloses no identifiers" {
  let root = @fs.realpath(@fs.tmpdir(prefix="gate"))
  defer @async.protect_from_cancel(() => @fs.rmdir(root, recursive=true))
  let day = "2026-01-01"
  let path = root + "/commons/wake-B-1-" + day
  dir(path + "/session-trace")
  seal(path + "/session-request.json", {
    "model": "moongate/p",
    "prompt": "secret",
  })
  seal(path + "/session-reply.json", { "text": "answer" })
  let key = "11111111-1234-4000-8111-123456789012"
  let hash = digest("same-payload")
  let receipt : Json = {
    "schema": "moonclaw.round.v1",
    "roundKey": key,
    "model": "p",
    "requestSha256": hash,
  }
  let row : Json = {
    "request_id": "private-id",
    "app_type": "openclaw",
    "status_code": 200,
    "latency_ms": 128,
    "request_model": "p",
    "model": "p",
    "total_cost_usd": "0.2",
    "input_tokens": 72,
    "route": {
      "sentModel": "p",
      "roundKey": key,
      "outcome": "completed",
      "requestSha256": hash,
    },
  }
  let usage : Json = { "requestLogs": [row] }
  assert_true(
    station_meter(root, day, usage)
    is { "untraced": 1, "provider_usd": Null, .. },
  )
  seal(path + "/session-trace/" + key + ".json", receipt)
  let report = station_meter(root, day, usage)
  assert_true(
    report
    is {
      "provider_usd": 0.2,
      "verified_successes": 1,
      "input_tokens": 72,
      "matched_latency_ms": { "p95": 128, .. },
      ..
    },
  )
  for id in [key, hash, "secret", "private-id", "answer"] {
    assert_false(report.stringify().contains(id))
  }
  assert_true(
    station_meter(root, day, { "requestLogs": [row, row] })
    is { "verified_successes": 0, "provider_usd": Null, .. },
  )
  let next = "21111111-1234-4000-8111-123456789012"
  seal(
    path + "/session-trace/" + next + ".json",
    @json.parse(receipt.stringify().replace_all(old=key, new=next)),
  )
  assert_true(
    station_meter(root, day, usage)
    is {
      "same_body_retries": 1,
      "unmatched_or_failed": 1,
      "provider_usd": Null,
      "input_tokens": Null,
      ..
    },
  )
  assert_true(
    gate_price({ "total_cost_usd": 0.2, "route": { "pricingKnown": false } })
    is None,
  )
}
