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
    learning: None,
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
  let with_site = {
    ..wave,
    checks: [
      first,
      {
        ..first,
        pages: 1,
        query: {
          ..requests[3],
          form: "环评",
          terms: ["新芯", "甲城"],
          rows: [0],
        },
      },
    ],
  }
  let concurrent = fab_next(graph, seeds, [with_site])
  for prefix in ["上游", "下游", "选址复读"] {
    assert_true(concurrent.any(r => r.via.has_prefix(prefix)))
  }
  graph.names["600004"] = "客户下游"
  graph.pairs.push({ a: "600003", b: "600004", hint: "组件", })
  graph.pairs.push({ a: "600003", b: "600001", hint: "回环", })
  let peer = queries.iter().find_first(r => r.issuer == "600003").unwrap()
  let reached = {
    ..wave,
    checks: [first, { ..first, query: peer, pages: 1, }],
  }
  let second = fab_next(graph, seeds, [reached])
  assert_true(
    second.any(q => {
      q.via == "下游 · 制造公司 → 客户公司 → 客户下游"
    }),
  )
  let blocked = {
    ..wave,
    checks: [first, { ..first, query: peer, pages: 0, }],
  }
  assert_true(
    !fab_next(graph, seeds, [blocked]).any(q => q.via.has_prefix("下游")),
  )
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
  let detached = fab_audited(
    { "keep": [], "unassigned": [0], "conflicts": [] },
    seeds,
    notes.facts,
    [s],
  )
  assert_eq(detached[0].row, -1)
  assert_eq(detached[0].city, "")
  let similar = fab_audited(
    { "keep": [0], "conflicts": [] },
    [{ ..seeds[0], name: "甲城新芯", }],
    [{ ..notes.facts[0], site: "甲城新科", }],
    [s],
  )
  assert_eq(similar[0].row, -1)
  assert_true(fab_other_size(seeds[0], "新芯65nm12英寸生产线"))
  assert_true(fab_other_size(seeds[0], "新芯8英寸和12吋合计"))
  assert_false(fab_other_size(seeds[0], "8英寸厂12月已量产"))
  let activity = { ..notes.facts[0], scope: "在建", }
  let dated = fab_audited(
    { "keep": [0, 1, 2, 3, 4, 5], "conflicts": [] },
    seeds,
    [
      {
        ..activity,
        source: { ..s, text: "新芯八英寸生产线施工总承包", },
      },
      {
        ..activity,
        field: "厂址",
        source: {
          ..s,
          text: "新芯公司位于甲城乙区，计划建设制造线",
        },
      },
      {
        ..activity,
        field: "工艺",
        source: { ..s, text: "工艺节点90nm-65nm55nm-28nm", },
      },
      {
        ..activity,
        field: "厂址",
        source: {
          ..s,
          text: "新芯公司，成立于去年，位于甲城乙区。",
        },
      },
      {
        ..activity,
        field: "厂址",
        scope: "现场",
        source: {
          ..s,
          text: "新芯公司晶圆厂位于甲城乙区创新路12号。",
        },
      },
      {
        ..activity,
        field: "厂址",
        source: {
          ..s,
          text: "经过积体电路制造公司甲城工厂现场审核和上线测试。",
        },
      },
    ],
    [s],
  )
  assert_eq(dated.map(f => f.scope), ["其他", "现场"])
  let candidate = {
    ..activity,
    field: "厂址",
    source: { ..s, text: "项目建设地址：甲城乙区", },
  }
  let utility = {
    ..s,
    text: "项目名称：新芯二期配套气站项目2、项目建设地址：甲城乙区",
  }
  assert_true(fab_wrong_project(candidate, [utility]))
  assert_false(
    fab_wrong_project(candidate, [{ ..utility, page: utility.page + 1, }]),
  )
  assert_true(
    fab_wrong_project(
      {
        ..candidate,
        source: { ..s, text: "新芯被甲城乙区列为重点建设项目", },
      },
      [],
    ),
  )
  let capacity = {
    ..activity,
    field: "产能",
    scope: "实际产能",
    source: { ..s, text: "该项目月产十万片", },
  }
  let permit = {
    ..s,
    text: "环评批复环评验收 该项目月产十万片",
  }
  let supply = {
    ..s,
    text: "项目设计产能(Nm3/h)新芯二期逻辑芯片600002022",
  }
  let verified = fab_audited(
    { "keep": [0, 1, 2, 3], "conflicts": [] },
    seeds,
    [
      {
        ..capacity,
        source: { ..s, text: "新芯二期逻辑芯片600002022", },
      },
      {
        ..activity,
        scope: "规划",
        site: "新芯二期气体供应项目",
        source: { ..s, text: "合同生效后25个月", },
      },
      {
        ..activity,
        scope: "规划",
        source: { ..s, text: "项目名称：能力提升建设项目", },
      },
      { ..capacity, source: { ..s, text: "新芯二期月产能6万片", }, },
    ],
    [],
    all_pages=[supply],
  )
  assert_eq(verified.map(f => f.source.text), ["新芯二期月产能6万片"])
  assert_eq(
    fab_audited({ "keep": [0], "conflicts": [] }, seeds, [capacity], [], all_pages=[
      permit,
    ])[0].scope,
    "环评或验收口径",
  )
  let website = {
    ..s,
    kind: Some("发布机构原文"),
    text: "前一个项目\n一期厂区\n另一个项目",
  }
  assert_eq(fab_short(website, "一期").text, "一期厂区")
  let planned = { ..notes.facts[0], scope: "规划", }
  let plan_only = fab_audited(
    { "keep": [0], "conflicts": [] },
    seeds,
    [planned],
    [s],
  )
  assert_eq(plan_only[0].scope, "规划")
  let preparing = "新芯二期尚未量产，处于量产准备阶段"
  let pending = fab_extract(
    {
      "facts": [
        {
          "i": 0,
          "row": 0,
          "site": "新芯",
          "city": "甲城",
          "field": "进度",
          "scope": "量产",
          "quote": preparing,
        },
      ],
      "leads": [],
    },
    seeds,
    [{ ..s, text: preparing, }],
    ["原图"],
  )
  assert_true(pending.facts.is_empty())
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
    learning: None,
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
  let selected = next
    .iter()
    .find_first(q => q.via.has_prefix("选址复读"))
    .unwrap()
  assert_true(selected.terms != check.query.terms)
  assert_true(next.any(q => q.rows == [1] && q.form == "环评"))
  assert_true(next.any(q => q.rows == [0] && q.form == "环保验收"))
  let replay = { ..prior, checks: [{ ..check, query: selected, }], }
  assert_true(
    !fab_next(g, seeds, [prior, replay]).any(q => {
      q.via.has_prefix("选址复读")
    }),
  )
}

///|
test "only unresolved index hits get one second pass and proposal followups rotate" {
  let seeds = fab_fixture()
  let first = FabCheck::{
    learning: None,
    query: {
      issuer: "",
      via: "原图 · 甲城",
      form: "新芯",
      terms: ["新芯", "甲城"],
      rows: [0, 1],
    },
    documents: [],
    matches: 7,
    attempts: 3,
    failures: 0,
    pages: 0,
    index: "api",
  }
  let fact = FabFact::{
    row: 0,
    city: "甲城",
    site: "新芯",
    field: "厂址",
    scope: "规划",
    source: { ..source(), kind: Some("环评"), },
    via: "环评",
  }
  let wave = FabWave::{
    day: "2026-02-01",
    checks: [first],
    facts: [fact],
    leads: [],
    rejected: 0,
  }
  let jobs = fab_recovery(seeds, [wave])
  assert_eq(jobs.map(q => q.form), [
    "环评", "环保验收", "投产复查", "新芯",
  ])
  assert_eq(jobs[2].terms, ["新芯"])
  assert_true(jobs[0].via.has_prefix("附件复查"))
  let step = {
    ..wave,
    checks: jobs.map(q => { ..first, query: q, }),
    facts: [],
  }
  let permit = fab_recovery(seeds, [wave, step])
  assert_eq(permit.map(q => q.form), ["排污许可"])
  let done = { ..step, facts: [{ ..fact, field: "进度", scope: "量产", }], }
  assert_true(fab_recovery(seeds, [wave, done]).is_empty())
  let no_hits = { ..wave, facts: [], checks: [{ ..first, matches: 0, }], }
  assert_true(fab_recovery(seeds, [no_hits]).is_empty())
}

///|
test "an unresolved discrepancy remains a question and shares neither city nor attribution with its namesake" {
  let seeds = fab_fixture()
  let prior = FabWave::{
    checks: [],
    day: "2026-01-01",
    leads: [],
    rejected: 0,
    facts: [0, 1].map(i => FabFact::{
      row: i,
      city: seeds[i].city,
      site: seeds[i].name,
      field: if i == 0 {
        "差异"
      } else {
        "工艺"
      },
      scope: "其他",
      source: source(),
      via: "原图",
    }),
  }
  let q = fab_next(fab_graph(), seeds, [prior]).filter(q => {
    q.form == "批量查证"
  })
  assert_eq(q.length(), 1)
  assert_eq(q[0].rows, [0])
  let empty = FabCheck::{
    query: q[0],
    index: "collection",
    matches: 60,
    documents: [],
    attempts: 0,
    failures: 0,
    pages: 0,
    learning: Some(Json::null()),
  }
  let retry = fab_next(fab_graph(), seeds, [{ ..prior, checks: [empty], }])
  assert_eq(retry.filter(r => r.form == "批量查证").length(), 1)
  assert_true(
    fab_question_input(q[0], seeds, [prior])
    is { "context": ["甲城"], "terms": ["新芯"], "seen": [_], .. },
  )
  let done = {
    ..prior,
    facts: prior.facts.map(f => { ..f, field: "进度", }),
  }
  assert_true(
    !fab_next(fab_graph(), seeds, [done]).any(r => r.form == "批量查证"),
  )
}

///|
test "the next pass consumes the original MoonFind receipt, independent of source attribution" {
  let raw : Json = {
    "index": "collection",
    "index_digest": "file",
    "matches": 1,
    "attempts": 1,
    "failures": [],
    "documents": [
      {
        "channel": "环评",
        "url": "https://example.gov.cn",
        "issuer": "某局",
        "title": "项目",
        "code": "web",
        "digest": "test",
        "date": "2026-01-01",
        "passages": [{ "text": "新芯厂", "page": 1 }],
      },
    ],
    "inspection": {
      "pages": ["test:1"],
      "search": ["新芯厂"],
      "coverage": [[1, 1]],
    },
    "collector": { "revision": "revision" },
    "history": [{ "action": "修订" }],
  }
  let p : Packet = @json.from_json(raw)
  let receipt = fab_learning(p)
  assert_true(
    receipt
    is {
      "collector": { "revision": "revision", .. },
      "history": [{ "action": "修订", .. }],
      ..
    },
  )
  let sources = []
  let query = FabQuery::{
    via: "原图",
    issuer: "",
    form: "批量查证",
    terms: ["新芯"],
    rows: [0],
  }
  ignore(
    unpack(
      p,
      { issuer: "", form: query.form, terms: query.terms, },
      sources,
      None,
    ),
  )
  assert_eq(sources[0].kind, Some("环评"))
  let check = fab_check({
    query,
    index: p.index,
    matches: 1,
    attempts: 1,
    failures: 0,
    sources,
    learning: Some(receipt),
  })
  let prior = FabWave::{
    day: "2026-01-01",
    checks: [check],
    leads: [],
    facts: [],
    rejected: 0,
  }
  let req = fab_question_input(query, fab_fixture(), [prior])
  assert_true(req is { "openDiscovery": true, "hostTrials": true, .. })
  assert_false(req is { "provider": _, .. })
  assert_false(req is { "url": _, .. })
  assert_true(
    req
    is {
      "seen": ["test:1"],
      "tried": ["新芯厂"],
      "feedback": { "returnedPages": 1, "questionsWithEvidence": 0, .. },
      ..
    },
  )
}

///|
test "only audited observations reach MoonFind and peer evidence forms the control" {
  let q = FabQuery::{
    via: "复查",
    issuer: "",
    form: "批量查证",
    terms: ["新芯"],
    rows: [0],
  }
  let a = source()
  let b = { ..a, digest: "b", }
  let c = { ..a, digest: "c", }
  let batch = FabRead::{
    query: q,
    index: "x",
    attempts: 1,
    matches: 2,
    failures: 0,
    sources: [a, b],
    learning: Some({
      "inspection": {
        "session": "sample",
        "pages": ["a:3", "b:3"],
        "search": [],
      },
      "outcome": { "newFields": [[0, "产线"]] },
    }),
  }
  let reads = [
    batch,
    {
      ..batch,
      query: { ..q, form: "年报", },
      learning: None,
      sources: [b, c],
    },
  ]
  let f = FabFact::{
    row: 0,
    city: "甲城",
    site: "新芯",
    field: "产线",
    scope: "现场",
    source: a,
    via: "复查",
  }
  let wave = FabWave::{
    day: "2026-12-26",
    rejected: 2,
    leads: [],
    checks: reads.map(fab_check),
    facts: [
      f,
      { ..f, field: "工艺", source: b, },
      { ..f, field: "进度", source: c, },
      { ..f, row: -1, },
      { ..f, field: "差异", },
    ],
  }
  let review = fab_feedback([], wave, reads, wave.checks[0]).unwrap()
  let request = fab_question_input(q, fab_fixture(), [wave])
  let id = fab_key(wave.day + request.stringify())
  let saved = { ..batch, learning: Some({ "inspection": { "session": id } }), }
  assert_true(fab_current_read(saved, wave.day, fab_fixture(), [wave]))
  assert_false(fab_current_read(saved, wave.day, fab_fixture(), []))
  assert_false(fab_current_read(saved, "2026-12-27", fab_fixture(), [wave]))
  assert_true(fab_current_read(reads[1], wave.day, fab_fixture(), []))
  assert_true(
    review
    is {
      "shared": ["b:3"],
      "baseline": [[0, "工艺"], [0, "进度"]],
      "reviewed": [
        [0, "产线", "a:3", "fact"],
        [0, "工艺", "b:3", "fact"],
        [-1, "产线", "a:3", "candidate"],
        [0, "差异", "a:3", "dispute"],
      ],
      ..
    },
  )
  assert_true(
    fab_question_input(q, fab_fixture(), [wave])
    is {
      "feedback": {
        "history": [{ "outcome": { "newFields": [[0, "产线"]], .. }, .. }],
        "comparisons": { "otherRoutes": [[0, "进度", "复查", "甲"]], .. },
        ..
      },
      ..
    },
  )
}
