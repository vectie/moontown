///|
test "a reviewed receipt is bound to worker, exact inputs and outputs" {
  let raw = "one"
  let answer : Json = { "count": 3 }
  let receipt : Json = {
    "contract": "moonproj.receipt.v1",
    "worker": "moonfish",
    "input_sha256": sha(raw),
    "output_sha256": sha(answer.stringify()),
    "reviewed": true,
    "result": answer,
  }
  assert_eq(supervised_output(raw, receipt), answer)
  assert_true(
    (Some(supervised_output("two", receipt)) catch { _ => None }) is None,
  )
  for
    changed in [
      receipt.stringify().replace_all(old="moonfish", new="other"),
      receipt.stringify().replace_all(old="true", new="false"),
      receipt.stringify().replace_all(old="\"count\":3", new="\"count\":4"),
    ] {
    assert_true(
      (Some(supervised_output(raw, @json.parse(changed))) catch { _ => None })
      is None,
    )
  }
}

///|
test "paired scoring consumes only anonymous observations" {
  let tests = Map([])
  let result = score_report("SH", { "n": 4, "bits": [0, 16, 1, 49] }, tests)
  assert_true(
    result
    is {
      "measurements": {
        "growth-1": { "counts": [1, 1, 1, 1], "hits": [0, 0, 0, 1], .. },
        ..
      },
      ..
    },
  )
  assert_true(
    (Some(score_report("SH", { "n": 1, "bits": [64] }, tests)) catch {
      _ => None
    })
    is None,
  )
}
