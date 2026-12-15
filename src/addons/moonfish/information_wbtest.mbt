///|
test "Shanghai day boundary ignores a current or later release and an expired release" {
  let t = cutoff_at("2024-03-27")
  assert_eq(t, release_time("27/03/2024 10:00"))
  let s : EventSeries = {
    cutoffs: [t, t + 86400],
    published: [t - 86400, t - 60, t, t + 60],
    days: 1,
    minimum: 1,
  }
  assert_true(s.flag(0))
  let future = { ..s, published: [t, t + 60], }
  assert_false(future.flag(0))
  assert_true(future.flag(1))
  assert_true(
    s.for_job(0, 1) is { "published": [Number(one, ..)], .. } &&
    one.to_int() == t - 60,
  )
}

///|
test "reject invalid calendar and micro hypotheses together" {
  let q : Question = {
    channel: "sales",
    days: 3,
    minimum: 1,
    bid_heavy: 1,
    put_heavy: 0,
    forecast: 1,
    horizon: 1,
  }
  assert_true(q.valid())
  for
    bad in [
      { ..q, channel: "future", },
      { ..q, days: 0, },
      { ..q, minimum: 0, },
      { ..q, horizon: 0, },
    ] {
    assert_false(bad.valid())
  }
}
