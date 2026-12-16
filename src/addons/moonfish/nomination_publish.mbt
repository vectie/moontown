///|
fn nomination_notice(result : Json, day : String) -> (String, String)? {
  guard result
    is {
      "status": "observed",
      "day": String(d),
      "by": String(by),
      "decision": {
        "action": "nominate",
        "symbol": String(code),
        "view": String(view),
        "reason": String(reason),
        "invalidate": String(stop),
        ..
      },
      "review": {
        "reviewed": true,
        "day": String(at),
        "raw_through": String(raw),
        "official_through": String(base),
        "historical_pass": true,
        "prospective_pass": false,
        "orders_enabled": false,
        "scored": false,
        "h": h,
        "pick": {
          "symbol": String(s),
          "name": String(name),
          "close": price,
          "rank": rank,
          ..
        },
        "early": { "n": n1, "vs_momentum": a, .. },
        "late": { "n": n2, "vs_momentum": b, .. },
        ..
      },
      ..
    } &&
    research_residents.contains(by) &&
    day == d &&
    d == at &&
    d == raw &&
    code == s else {
    return None
  }
  let body = [
    day +
    " · " +
    s +
    " · 收盘 " +
    price.stringify() +
    " · 因子排名 " +
    rank.stringify(),
    by + " · " + view,
    reason,
    "失效条件 · " + stop,
    "次日开盘起 " +
    h.stringify() +
    " 个交易日。高分组相对五日动量组的历史毛差，前段 " +
    n1.stringify() +
    " 日 " +
    a.stringify() +
    "、后段 " +
    n2.stringify() +
    " 日 " +
    b.stringify() +
    " 个百分点。组均值，未计成本。",
    "原始行情核对至 " +
    raw +
    "，正式复权至 " +
    base +
    "。仅研究，未通过前瞻验证。",
  ].join("\n")
  Some(("研究提名 · " + name, body))
}

///|
/// Only a reviewed research observation may create an individual alert.
/// The id follows the frozen trading day and author across process restarts.
async fn publish_nomination(close : NominationDay, result : Json) -> Unit {
  let today = daily_clock().0
  guard nomination_notice(result, today) is Some((title, body)) &&
    result is { "by": String(who), .. } &&
    today == close.day else {
    return
  }
  let dir = nomination_home(close.folder, who)
  guard read_daily(dir + "/review.json") is Object(review) &&
    result is { "review": receipt, .. } &&
    receipt == Json::object(review) else {
    fail("Changed nomination review")
  }
  let message = @bus.publish(
    configured("MOONTOWN_CHANNEL"),
    "market",
    "MoonTown",
    "nomination-" + today + "-" + who,
    title,
    body,
    sha(result.stringify()),
    alert=true,
  )
  persist(dir + "/message.json", message.stringify())
}

///|
/// The absence of an eligible name is a real outcome. Do not issue a
/// summary until every decision is known, or when a name was published.
async fn empty_close(close : NominationDay) -> Unit {
  let file = close.folder + "/summary.json"
  if @fs.exists(file) || daily_clock().0 != close.day {
    return
  }
  let mut rejected = 0
  for name in research_residents {
    let path = nomination_home(close.folder, name) + "/result.json"
    if !@fs.exists(path) {
      return
    }
    match read_daily(path) {
      { "status": "rejected", .. } => rejected += 1
      { "status": "abstained", .. } => ()
      _ => return
    }
  }
  let message = @bus.publish(
    configured("MOONTOWN_CHANNEL"),
    "market",
    "MoonTown",
    "screen-" + close.day,
    "主板研究 · 暂无通过项",
    close.day +
    " · " +
    rejected.to_string() +
    " 项提名未通过分段回放，" +
    (research_residents.length() - rejected).to_string() +
    " 位未提名。仅研究，无交易指令。",
    close.proof,
    alert=true,
  )
  persist(file, message.stringify())
}
