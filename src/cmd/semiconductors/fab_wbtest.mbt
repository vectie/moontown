///|
fn fab_fixture() -> Array[FabSeed] {
  [
    FabSeed::{
      row: 0,
      city: "甲城",
      name: "新芯",
      sizes: [8],
      product: "逻辑",
      status: "新厂",
    },
    FabSeed::{
      row: 1,
      city: "乙城",
      name: "新芯",
      sizes: [12],
      product: "逻辑",
      status: "建设或规划",
    },
  ]
}

///|
fn fab_graph() -> Graph raise {
  graph({
    "nodes": {
      "600001": { "name": "制造公司", "roles": [1] },
      "600002": { "name": "供方公司", "roles": [2] },
      "600003": { "name": "客户公司", "roles": [3] },
    },
    "stats": { "date": "2026-01-02" },
    "edges": [
      { "from": "600002", "to": "600001", "item": "材料" },
      { "from": "600001", "to": "600003", "item": "代工" },
    ],
  })
}

///|
test "one query can serve several cities and the graph is traversed in both directions" {
  let graph = fab_graph()
  let seeds = fab_fixture()
  let requests = fab_queries(
    { "roles": [{ "name": "晶圆代工与特色工艺", "ids": ["600001"] }] },
    graph,
    seeds,
  )
  assert_eq(requests.length(), 4)
  assert_eq(requests[3].rows, [0, 1])
  let first = FabCheck::{
    query: requests[0],
    documents: [],
    matches: 0,
    index: "",
    attempts: 0,
    failures: 1,
    pages: 0,
  }
  let wave = FabWave::{
    checks: [first],
    day: "2026-01-02",
    facts: [],
    rejected: 0,
    leads: [{ term: "隔壁晶圆厂", gap: "地址", source: source(), }],
  }
  let queries = fab_next(graph, seeds, [wave])
  assert_true(
    queries.any(q => q.issuer == "600002" && q.via.has_prefix("上游")),
  )
  assert_true(
    queries.any(q => q.issuer == "600003" && q.via.has_prefix("下游")),
  )
  assert_true(queries.any(q => q.form == "隔壁晶圆厂"))
  assert_true(
    !queries.any(q => q.issuer == "600001" && q.form == "年度报告"),
  )
}

///|
test "a proposal cannot move a passage across cities or turn a plan into volume production" {
  let s = {
    ..source(),
    text: "甲城新芯一期计划于年底量产；新芯二期进入风险量产阶段。",
  }
  let first : Json = {
    "i": 0,
    "row": 0,
    "site": "新芯",
    "city": "甲城",
    "field": "进度",
    "scope": "量产",
    "quote": "新芯二期进入风险量产阶段",
  }
  let answer : Json = {
    "facts": [
      first,
      {
        "i": 0,
        "row": 1,
        "site": "新芯",
        "city": "甲城",
        "field": "进度",
        "scope": "量产",
        "quote": "新芯二期进入风险量产阶段",
      },
      {
        "i": 0,
        "row": 0,
        "site": "新芯",
        "city": "甲城",
        "field": "进度",
        "scope": "量产",
        "quote": "新芯一期计划于年底量产",
      },
      {
        "i": 0,
        "row": 0,
        "site": "新芯",
        "city": "甲城",
        "field": "产能",
        "scope": "实际产能",
        "quote": "新芯月产能10万片",
      },
    ],
    "leads": [{ "i": 0, "term": "杜撰", "gap": "核实厂区" }],
  }
  let seeds = fab_fixture()
  let notes = fab_extract(answer, seeds, [s], ["原图"])
  assert_eq(notes.rejected, 3)
  assert_eq(notes.leads.length(), 0)
  let audited = fab_audited(
    { "keep": [0, 0, 99], "conflicts": [] },
    seeds,
    notes.facts,
    [s],
  )
  assert_eq(audited.length(), 1)
  assert_eq(audited[0].scope, "风险量产")
  assert_eq(audited[0].source.page, 3)
  let wave = fab_merge("2026-02-14", [], [notes, notes], [])
  assert_eq(wave.facts.length(), 1)
  assert_eq(fab_merge("2026-02-15", [], [notes], [wave]).facts.length(), 0)
}

///|
test "a successful environmental route reopens the site gap and rotates away after rereading" {
  let s = { ..source(), kind: Some("环评"), }
  let seeds = fab_fixture()
  let check = FabCheck::{
    query: {
      issuer: "甲城新芯",
      via: "环评 · 甲城新芯",
      form: "环评",
      terms: ["新芯", "甲城"],
      rows: [0],
    },
    index: "index",
    documents: [s.digest],
    pages: 1,
    matches: 1,
    attempts: 1,
    failures: 0,
  }
  let fact = FabFact::{
    row: 0,
    city: "甲城",
    site: "新芯",
    field: "工艺",
    scope: "规划",
    source: s,
    via: "环评",
  }
  let prior = FabWave::{
    day: "2026-01-01",
    checks: [check],
    facts: [fact],
    leads: [],
    rejected: 0,
  }
  let g = fab_graph()
  let next = fab_next(g, seeds, [prior])
  assert_true(next[0].via.has_prefix("选址复读"))
  assert_eq(next[1].rows, [1])
  let replay = { ..prior, checks: [{ ..check, query: next[0], }], }
  assert_true(
    !fab_next(g, seeds, [prior, replay]).any(q => {
      q.via.has_prefix("选址复读")
    }),
  )
}
