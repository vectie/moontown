///|
async test "status and feedback ignore the activation file and retain yesterday's review" {
  let root = @fs.tmpdir(prefix="limit-review")
  defer @fs.rmdir(root, recursive=true)
  let base = root + "/limit-up/"
  daily_dir(base + "references")
  daily_dir(base + "2026-12-25")
  daily_dir(base + "2026-12-28")
  persist(base + "active.json", "{}")
  persist(
    base + "2026-12-28/window.json",
    ({ "target": "2026-12-28" } : Json).stringify(),
  )
  let receipt : Json = {
    "target": "2026-12-25",
    "results": [
      { "by": "A", "outcome": "opened" },
      { "by": "B", "outcome": "miss" },
    ],
  }
  persist(base + "2026-12-25/settled.json", receipt.stringify())
  assert_true(
    limit_status(root)
    is {
      "window": { "target": "2026-12-28", .. },
      "forecast": Null,
      "settled": Null,
      "last_review": { "target": "2026-12-25", .. },
      ..
    },
  )
  assert_true(
    limit_feedback(root, "2026-12-25", "A")
    is [{ "by": "A", "outcome": "opened", .. }],
  )
  assert_eq(limit_feedback(root, "2026-12-24", "A").length(), 0)
}

///|
test "next exchange day crosses a weekend and requires a complete matching publication" {
  let source : Json = {
    "stages": {
      "public_daily_close": {
        "status": "complete",
        "through": "2026-12-25",
        "trading_days": ["2026-12-24", "2026-12-25", "2026-12-28"],
      },
    },
  }
  assert_eq(next_exchange_day(source, "2026-12-25"), Some("2026-12-28"))
  assert_eq(next_exchange_day(source, "2026-12-24"), None)
  assert_eq(next_exchange_day(source, "2026-12-28"), None)
}

///|
test "predictions close at the opening auction, never backfill an observed result" {
  let fri = "2026-12-25"
  let mon = "2026-12-28"
  assert_false(limit_open(fri, mon, (fri, 1019)))
  assert_true(limit_open(fri, mon, (fri, 1020)))
  assert_true(limit_open(fri, mon, ("2026-12-27", 220)))
  assert_true(limit_open(fri, mon, (mon, 554)))
  assert_false(limit_open(fri, mon, (mon, 555)))
  assert_false(limit_open(fri, mon, ("2026-12-29", 0)))
}
