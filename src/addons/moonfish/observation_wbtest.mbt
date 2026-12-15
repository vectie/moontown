///|
test "a secondary match neither qualifies nor republishes the original notice" {
  let slate : Json = {
    "day": "2026-12-15",
    "status": "reviewed",
    "active": {
      "601579.SH": {
        "body": "模拟观察 · 待对账",
        "state": "prior",
        "name": "例",
        "verified": false,
      },
    },
  }
  let shown = observation_display(slate)
  assert_true(
    shown
    is {
      "active": {
        "601579.SH": { "verified": false, "body": String(b), .. },
        ..
      },
      ..
    } &&
    b.contains("待正式复权"),
  )
  assert_true(station_changes(slate, shown).is_empty())
  assert_true(station_changes(shown, slate).is_empty())
  assert_true(
    slate
    is {
      "active": { "601579.SH": { "body": "模拟观察 · 待对账", .. }, .. },
      ..
    },
  )
  assert_true(
    (Some(
      observation_display({
        "active": { "x": { "body": "已验证", "verified": true } },
      }),
    ) catch {
      _ => None
    })
    is None,
  )
}

///|
test "each private opinion retains its own symbol, evidence and breadth horizon" {
  let plans : Array[Json] = [
    { "cross": [] },
    { "cross": [["p", "positive", "c", 5]] },
    { "cross": [["q", "positive", "c", 1]] },
  ]
  let row : Json = {
    "601579.SH": {
      "view": "判断",
      "reason": "依据",
      "invalidate": "反例",
    },
    "603486.SH": {
      "view": "不应出现",
      "reason": "另一只",
      "invalidate": "无",
    },
  }
  let body = opinion_body(
    "601579.SH",
    "2026-12-15",
    "2026-12-11",
    [row, row, row],
    plans,
  )
  assert_true(
    body.contains("5日上涨占比") &&
    body.contains("1日上涨占比") &&
    body.contains("反例") &&
    !body.contains("不应出现"),
  )
  assert_true(
    (Some(
      opinion_body(
        "601579.SH",
        "2026-12-15",
        "2026-12-11",
        [row, row, Json::null()],
        plans,
      ),
    ) catch {
      _ => None
    })
    is None,
  )
}
