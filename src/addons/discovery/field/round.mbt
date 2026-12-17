///|
/// Keep requests distinct on repair. Transport failures are retried by
/// resuming the same sealed request, not by spending a new decision.
async fn investigate(
  h : Habitat,
  seat : (String, String),
  number : Int32,
  visible : Array[Entry],
) -> Entry {
  let (name, focus) = seat
  let id = "r\{number}-" + name
  let handoff = if visible
    .filter(e => e.owner == name && !(e.plan.action is ("pass" | "stop")))
    .length() >=
    2 &&
    visible.any(e => e.owner != name && !(e.plan.action is ("pass" | "stop"))) {
    "\n复查自己连续两轮是否仍缺同样的证据。若同伴的假说有值得你独立核对的缺口，可用自己的专长接续或质疑并引用其 id。可以另立新题或不参与。"
  } else {
    ""
  }
  let prompt = plan_prompt(h, name, focus, visible) + handoff
  let first = (h.ask)(id + "-plan", prompt)
  fn prepare(raw : Json) -> (Plan, Json) raise {
    let plan = parse_plan(raw, name, visible)
    let evidence = if plan.action is ("pass" | "stop") {
      Json::null()
    } else {
      (h.read)(plan)
    }
    (plan, evidence)
  }
  let (plan, evidence) = prepare(first) catch {
    e =>
      prepare(
        (h.ask)(
          id + "-plan-fix",
          prompt +
          "\n上次答复 " +
          first.stringify() +
          "\n请修正 " +
          e.to_string(),
        ),
      )
  }
  if plan.action is ("pass" | "stop") {
    return {
      id,
      owner: name,
      version: h.version,
      plan,
      evidence: Json::null(),
      answer: Json::null(),
      checks: Json::null(),
    }
  }
  let context = if visible.search_by(e => e.id == plan.parent) is Some(i) {
    visible[i].note()
  } else {
    Json::null()
  }
  let question = h.rules +
    "\n居民 " +
    name +
    " 关注 " +
    focus +
    "\n本人的问题 " +
    ToJson::to_json(plan).stringify() +
    "\n所接续的研究 " +
    context.stringify() +
    "\n只读资料 " +
    evidence.stringify() +
    "\n" +
    h.schema
  let answer = (h.ask)(id + "-review", question)
  let (response, checks) = try (h.assess)(plan, evidence, answer) catch {
    e => {
      let repair = (h.ask)(
        id + "-review-fix",
        question +
        "\n上次答复 " +
        answer.stringify() +
        "\n请修正 " +
        e.to_string(),
      )
      (repair, (h.assess)(plan, evidence, repair))
    }
  } noraise {
    result => (answer, result)
  }
  {
    id,
    owner: name,
    version: h.version,
    plan,
    evidence,
    answer: response,
    checks,
  }
}

///|
/// Run an isolated wave. Only earlier, sealed rounds are visible. The
/// advisory mayor sees public bulletins only. Indexed slots give stable
/// publication order independent of how long each worker took.
/// ```moonbit nocheck
/// let (next,mayor)=@field.advance(habitat,previous,2)
/// ```
pub async fn advance(
  h : Habitat,
  history : Array[Entry],
  number : Int32,
) -> (Array[Entry], Json) {
  let names = h.members.map(m => m.0)
  let count = names.length()
  guard count is (2..<=8) &&
    number is (1..<=32) &&
    !h.version.is_empty() &&
    names
    .iter()
    .all(s => {
      s.length() is (1..<=30) &&
      s.iter().all(c => c is ('a'..<='z' | '0'..<='9'))
    }) &&
    Set::from_array(names).length() == count &&
    history.length() == (number - 1) * count else {
    fail("Invalid resident roster or round")
  }
  for i, e in history {
    guard e.owner == names[i % count] && e.id == "r\{i/count+1}-" + e.owner else {
      fail("History order mismatch")
    }
  }
  let visible = window(history)
  let log = history.map(e => e.bulletin())
  let before = @commons.observe(log, names, [])
  let slots : Array[Entry?] = Array::make(count, None)
  @async.with_task_group(group => {
    for i, m in h.members {
      group.spawn_bg(no_wait=false, () => {
        let entry = if @commons.held(before, m.0, h.version) {
          Entry::{
            id: "r\{number}-" + m.0,
            owner: m.0,
            version: h.version,
            plan: {
              action: "pass",
              parent: "-",
              question: "重复观察，暂停一轮",
              source: "-",
              feed: "-",
              query: "-",
              falsifier: "有新证据时重启",
            },
            evidence: Json::null(),
            answer: Json::null(),
            checks: Json::null(),
          }
        } else {
          investigate(h, m, number, visible)
        }
        slots[i] = Some(entry)
      })
    }
  })
  let entries : Array[Entry] = []
  for slot in slots {
    guard slot is Some(e) && @commons.valid(e.bulletin(), names) else {
      fail("Missing or invalid bulletin")
    }
    log.push(e.bulletin())
    entries.push(e)
  }
  (entries, @commons.observe(log, names, []))
}
