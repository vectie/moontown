///|
/// Optional public collaboration piggybacks on an existing decision. The
/// resident does not read the shared Book and the mayor never sees a thread.
async fn circle_context(root : String, who : String) -> Json {
  let base = root + "/circles"
  if !@fs.exists(base + "/pool.json") {
    return Json::null()
  }
  let pool = read_daily(base + "/pool.json")
  guard pool is { "participants": Array(names), .. } &&
    names.contains(Json::string(who)) else {
    return Json::null()
  }
  let posted = base + "/board.json"
  let withdrawals = root + "/commons/withdrawals.json"
  let key = sha(pool.stringify())
  let withdrawn = if @fs.exists(withdrawals) {
    read_daily(withdrawals).stringify()
  } else {
    "[]"
  }
  let current = if @fs.exists(posted) &&
    read_daily(posted)
    is {
      "grant": String(bound),
      "withdrawals": String(snapshot),
      "public": safe,
      ..
    } &&
    key == bound &&
    snapshot == sha(withdrawn) {
    safe
  } else {
    Json::null()
  }
  {
    "public": current,
    "people": names,
    "grant": key,
    "choices": "仅在你愿意公开且本次有公开产出时，可以在私有 thread 内另写 circle 对象，share 为 true，action 为 form/invite/join/decline/post/dissent/request/split/leave/dissolve/need/deliver/used/own/release。group 取英文短名，text 只含同意公开的想法或异议，target 是被邀请人、邀请人、分组新名或你实际使用的交付记录 id，credits 仅申请资源时取正整数。need 与 used 须有独立需求、实际使用证据。可不参与。",
  }
}

///|
async fn offer_circle(
  root : String,
  who : String,
  shared : Json,
  answer : Json,
  posted : Json,
) -> Unit {
  guard shared
    is { "thread": { "circles": { "grant": String(original), .. }, .. }, .. } &&
    answer
    is {
      "thread": {
        "circle": {
          "share": true,
          "group": String(group),
          "text": String(text),
          "action": String(action),
          ..
        } as proposal,
        ..
      },
      ..
    } &&
    posted
    is { "public": { "by": String(person), "id": String(event), .. }, .. } &&
    who == person &&
    !event.is_blank() &&
    !text.is_blank() &&
    text.length() <= 600 &&
    action != "pass" else {
    return
  }
  let current = circle_context(root, who)
  guard current is { "grant": String(grant), .. } && grant == original else {
    return
  }
  let id = who + "-" + sha(event)
  let peer = if proposal is { "target": String(key), .. } { key } else { "" }
  let credits = if proposal is { "credits": Number(n, ..), .. } &&
    n == n.trunc() {
    n.to_int()
  } else {
    0
  }
  let item : Json = {
    "by": who,
    "id": id,
    "grant": grant,
    "group": group,
    "action": action,
    "text": text,
    "target": peer,
    "credits": credits,
    "evidence": event,
  }
  let out = root + "/circles/outbox"
  daily_dir(out)
  persist(out + "/" + id + ".json", item.stringify())
}
