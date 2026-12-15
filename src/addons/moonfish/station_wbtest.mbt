///|
test "market notices bind dates, validated gates, risk exclusions and material changes" {
  let day = "2026-12-14"
  let plan : Json = {
    "observed": day,
    "entry": "2026-12-15",
    "expectation": [
      {
        "candidate": {
          "symbol": "000001.SZ",
          "industry": "test",
          "pattern": "trend",
          "samples": 12,
          "estimated_5d": 0.01,
        },
      },
    ],
  }
  fn market(stamp : String, risk : Bool, open : Bool) -> Json {
    {
      "source": { "through": stamp },
      "as_of": stamp,
      "buy_gate": {
        "open": true,
        "historical_pass": true,
        "prospective_pass": open,
        "post_lock_simulation_pass": true,
        "industry_current": true,
        "full_latest_industry_coverage": true,
      },
      "watch": [
        {
          "symbol": "000001.SZ",
          "signal_date": stamp,
          "planned": true,
          "decision": "planned",
          "risk": risk,
          "delisting": false,
          "rule": "trend",
          "name": "测试",
          "industry": "test",
          "stock_20": 0.05,
          "industry_20": 0.02,
          "samples": 12,
          "estimate": 0.01,
        },
      ],
    }
  }
  let empty = Json::null()
  let stale : Json = {
    "day": "2026-12-11",
    "reports": [{ "000001.SZ": [1, 8, 4, 0] }],
    "orders_enabled": false,
  }
  let initial = station_watch(plan, market(day, false, false), stale)
  assert_true(
    initial
    is {
      "active": {
        "000001.SZ": { "verified": false, "body": String(text), .. },
        ..
      },
      ..
    } &&
    text.contains("无同日判断"),
  )
  assert_eq(station_changes(empty, initial).length(), 1)
  assert_true(station_changes(initial, initial).is_empty())
  let verified = station_watch(plan, market(day, false, true), empty)
  assert_true(
    station_changes(initial, verified)
    is [{ "title": "验证更新 · 测试", .. }],
  )
  assert_true(
    station_changes(verified, initial)
    is [{ "title": "模拟观察 · 测试", .. }],
  )
  let outdated = station_watch(plan, market("2026-12-11", false, true), empty)
  assert_true(station_changes(empty, outdated).is_empty())
  assert_true(
    station_changes(initial, outdated)
    is [{ "title": "移出观察 · 测试", .. }],
  )
  assert_true(
    station_changes(
      verified,
      station_watch(plan, market(day, true, true), empty),
    )
    is [{ "title": "移出观察 · 测试", .. }],
  )
}

///|
async test "archived Dec 14 screen keeps three simulations only while the publication matches" {
  guard @env.get_env_var("MOONTOWN_STATION_ARCHIVE") is Some(path) else {
    return
  }
  guard read_daily(path) is { "mode": "replay", "next": plan, .. } else {
    fail("Expected archived simulation")
  }
  let index = read_daily(configured("MOONFISH_RESEARCH_INDEX"))
  let slate = station_watch(plan, index, Json::null())
  let changes = station_changes(Json::null(), slate)
  if !(index is { "as_of": "2026-12-14", .. }) {
    assert_true(changes.is_empty())
    assert_true(slate is { "status": "stale", .. })
    return
  }
  assert_eq(changes.length(), 3)
  assert_true(
    changes.all(row => {
      row is { "title": String(text), .. } && text.has_prefix("模拟观察")
    }),
  )
  assert_true(station_changes(slate, slate).is_empty())
}
