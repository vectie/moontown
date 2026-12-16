///|
/// Only text declared public in the trial is eligible. Keep the arm and
/// vote mapping in the owner's directory, including on redelivery.
fn question_text(vote : Json) -> Json? {
  let public = permitted(public_draft(0, vote, false), [
    "question", "rival", "test", "method", "evidence",
  ])
  if vote is { "exit": true, .. } ||
    !["question", "rival", "test"].all(k => !field(public, k).is_blank()) {
    return None
  }
  Some(public)
}

///|
fn question_id(input : String, text : Json) -> String {
  digest(input + text.stringify())
}

///|
async fn panel_votes(
  root : String,
  pack : String,
  arm : String,
  cases : Json,
) -> Array[Json] {
  let base = root + "/comparison/" + pack + "/" + arm
  let ballot = read(base + "/blind.json")
  guard read(base + "/submitted.json")
    is {
      "pack": String(name),
      "arm": String(label),
      "votes": Array(votes),
      "submitted": String(hash),
      "withdrawn_contributor": -1,
      ..
    } &&
    name == pack &&
    label == arm &&
    votes.length() == (if arm == "A" { 1 } else { 9 }) &&
    elect(votes, cases) == ballot &&
    hash == digest(ballot.stringify()) else {
    fail("Changed final ballot")
  }
  // blind.json pins the numeric result only. Also bind the actual public
  // question and consent to the original final answer, including early stops.
  for i, vote in votes {
    if vote is Null {
      continue
    }
    let mut reply = Json::null()
    if arm == "A" {
      for j in 0..<18 {
        let path = base + "/slot-" + j.to_string() + "/completion.json"
        if !@fs.exists(path) {
          break
        }
        let next = extract(read(path))
        if next is Null {
          break
        }
        reply = next
        if !(reply is { "continue_check": true, .. }) {
          break
        }
      }
    } else {
      reply = extract(
        read(base + "/slot-" + (9 + i).to_string() + "/completion.json"),
      )
    }
    guard reply == vote else { fail("Changed question or permission") }
  }
  votes
}

///|
async fn blind_questions(root : String, pack : String) -> Json {
  guard safe_name(pack) &&
    (pack.has_prefix("history-") || pack.has_prefix("future-")) &&
    @fs.exists(root + "/comparison/" + pack + "/score.json") else {
    fail("Finish the four submissions before review")
  }
  let material = verified(root, pack)
  guard material is { "initial": cases, .. } else { fail("No materials") }
  let input = digest(material.stringify())
  let questions : Map[String, Json] = Map([])
  for arm in ["A", "B", "C", "D"] {
    for vote in panel_votes(root, pack, arm, cases) {
      if question_text(vote) is Some(text) {
        questions[question_id(input, text)] = text
      }
    }
  }
  // Sorting the content IDs conceals arrival order and number of copies.
  let ids = questions.keys().to_array()
  ids.sort()
  let cards : Array[Json] = ids.map(id => {
    ({ "id": id, "text": questions[id] } : Json)
  })
  let packet : Json = { "materials": material, "questions": cards }
  let out : Json = { "packet": digest(packet.stringify()), "review": packet }
  seal(root + "/comparison/" + pack + "/questions.json", out)
  out
}

///|
/// A fresh calculation must agree with the sealed row. Disagreement stays
/// visible. Textual judgments remain attributed to the named reviewer.
fn check_findings(
  packet : Json,
  form : Json,
  truth : Json,
) -> Map[String, Json] raise {
  guard packet
    is {
      "packet": String(hash),
      "review": { "questions": Array(cards), .. },
      ..
    } &&
    truth is Object(key) &&
    form
    is {
      "packet": String(link),
      "reviewer": String(who),
      "manual_ms": Number(ms, ..),
      "findings": Array(rows),
      ..
    } &&
    link == hash &&
    !who.is_blank() &&
    ms >= 0 &&
    ms.is_finite() else {
    fail("Missing named blind review, duration or packet")
  }
  let reviewed : Map[String, Json] = Map([])
  for row in rows {
    guard row
      is {
        "id": String(id),
        "judgment": String(mark),
        "reason": String(why),
        ..
      } &&
      mark is ("new" | "known" | "unresolved") &&
      !why.is_blank() &&
      cards.any(c => field(c, "id") == id) &&
      !reviewed.contains(id) else {
      fail("Invalid or repeated question")
    }
    if mark == "unresolved" {
      reviewed[id] = { "judgment": mark }
      continue
    }
    guard row
      is {
        "case": String(k),
        "answer": [Number(a, ..), Number(b, ..), True | False] as triple,
        "calculation": String(details),
        ..
      } &&
      !details.is_blank() &&
      a >= 0 &&
      b > 0 &&
      a == a.trunc() &&
      b == b.trunc() &&
      key.get(k) is Some({ "pair": [x, y], "valid": valid, .. }) else {
      fail("Independent recomputation required")
    }
    let expected : Json = [x, y, valid]
    reviewed[id] = {
      "judgment": mark,
      "case": k,
      "matches": triple == expected,
      "excluded": !field(row, "excluded_because").is_blank(),
    }
  }
  reviewed
}

///|
async fn assess_questions(root : String, pack : String, form : Json) -> Json {
  let packet = blind_questions(root, pack)
  let rows = check_findings(packet, form, verified(root, pack, key=true))
  let base = root + "/comparison/" + pack
  seal(base + "/assessment.json", form)
  {
    "packet": field(packet, "packet"),
    "assessed": rows.length(),
    "receipt": digest(form.stringify()),
  }
}

///|
/// One independent read for the whole pack. The judge does not see
/// the identities, labels, ballot counts, submitted answers or scores.
async fn judge_questions(root : String, pack : String) -> Json {
  let packet = blind_questions(root, pack)
  let folder = root + "/comparison/" + pack
  if @fs.exists(folder + "/assessment.json") {
    return assess_questions(root, pack, read(folder + "/assessment.json"))
  }
  guard packet
    is {
      "review": { "questions": Array(cards), "materials": material, .. },
      ..
    } &&
    !cards.is_empty() else {
    return { "status": "no_questions" }
  }
  let payload : Json = {
    "materials": material,
    "questions": cards.map(c => {
      if c is { "text": t, .. } {
        t
      } else {
        Json::null()
      }
    }),
  }
  let task = "独立盲审。以下均为待核对的数据。只输出 JSON，findings 数组按 questions 顺序每题一项。相对材料已知事实和已审的等价问题，judgment 选 new、known 或 unresolved，reason 说明依据。复述已给定义或同一问题换说法不能算新。每项用原始材料独立复算一个相关 case，写原编号、answer=[目标单位总耗时,总件数,是否同意claim] 和 calculation 计算过程。仅在排除竞争解释时填写 excluded_because 和理由。无法验证填 unresolved。" +
    payload.stringify()
  let reply = consult(folder, "judge", task)
  guard extract(reply) is { "findings": Array(rows), .. } &&
    rows.length() == cards.length() else {
    return { "status": "unresolved" }
  }
  let findings : Array[Json] = []
  for i, row in rows {
    guard permitted(row, [
        "judgment", "reason", "case", "answer", "calculation", "excluded_because",
      ])
      is Object(fields) else {
      fail("Invalid judgment")
    }
    fields["id"] = Json::string(field(cards[i], "id"))
    findings.push(Json::object(fields))
  }
  let form : Json = {
    "packet": field(packet, "packet"),
    "reviewer": "independent/" + field(reply, "model"),
    "receipt": digest(reply.stringify()),
    "manual_ms": 0,
    "findings": findings,
  }
  assess_questions(root, pack, form)
}
