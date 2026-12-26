///|
/// Raw daily strategies have their own publication clock. The adjusted
/// portfolio continues to use the NAS revision and its original gate.
fn strategy_market(tape : Json, coverage : Json, proof : String) -> Json raise {
  guard tape
    is {
      "day": String(day),
      "through": String(anchor),
      "adjusted": false,
      "days": Array(days),
      "sessions": Array(gap),
      ..
    } &&
    days.length() == 85 &&
    gap.length() < 85 &&
    days[84 - gap.length()] is { "day": String(base), .. } &&
    base == anchor &&
    coverage
    is {
      "day": String(at),
      "official_through": String(adjusted),
      "sessions": Array(rows),
      "eligible": Number(universe, ..),
      "amount_excluded": 0,
      "adjusted": false,
      "orders_enabled": false,
      ..
    } &&
    universe > 0 &&
    at == day &&
    adjusted == anchor &&
    rows.length() == gap.length().max(1) else {
    fail("Incomplete daily publication")
  }
  let mut last = ""
  for i, row in rows {
    guard row
      is {
        "day": String(d),
        "complete": true,
        "missing": 0,
        "conflicts": [],
        "matched": Number(m, ..),
        "traded": Number(n, ..),
        ..
      } &&
      d > last &&
      m == n &&
      n >= 2800 &&
      days[85 - rows.length() + i]
      is { "day": String(t), "bars": Object(bars), .. } &&
      t == d &&
      bars.length() == n.to_int() &&
      (
        gap.is_empty() ||
        (
          gap[i] is { "date": String(s), "commit": String(key), .. } &&
          s == d &&
          !key.is_blank()
        )
      ) else {
      fail("Daily quotes disagree")
    }
    last = d
  }
  guard last == day else { fail("Wrong daily cutoff") }
  {
    "contract": "moontown.daily-market.v1",
    "day": day,
    "basis": "unadjusted",
    "verified_through": day,
    "adjusted_through": anchor,
    "sha256": proof,
    "sessions": rows,
    "eligible": universe,
    "orders_enabled": false,
  }
}

///|
async fn publish_daily_market(root : String, day : String) -> Json {
  let folder = close_directory(root, day)
  let text = @fs.read_file(folder + "/market.json").text()
  let proof = sha(text)
  guard proof == @fs.read_file(folder + "/market.sha").text() &&
    @json.parse(text) is { "tape": tape, "coverage": coverage, .. } &&
    tape is { "day": String(at), .. } &&
    at == day &&
    @fs.read_file(root + "/studies/market/" + day + ".json.sha").text() ==
    sha(tape.stringify()) else {
    fail("Residents and selection must use the same frozen market")
  }
  let publication = strategy_market(tape, coverage, proof)
  let dir = root + "/strategies/market"
  daily_dir(dir)
  persist(dir + "/" + day + ".json", publication.stringify())
  publication
}
