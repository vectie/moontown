///|
fn source() -> Source {
  {
    code: "688001",
    kind: None,
    issuer: "甲",
    title: "甲年报",
    date: "2026-04-20",
    url: "first",
    digest: "a",
    page: 3,
    text: "正文提及丙公司",
  }
}

///|
test "citations are materialized by the host and mirrors do not corroborate" {
  let a = source()
  let r : Review = {
    state: "互证",
    finding: "局部",
    gap: "待查",
    lead: "丙公司",
    refs: [0, 1],
  }
  let copy = { ..a, url: "second", text: "另一页", page: 7, digest: "b", }
  let b = { ..copy, issuer: "乙", code: "688002", }
  assert_eq(assess(r, [a, copy]).0, "单方")
  assert_eq(assess(r, [a, { ..b, digest: "a", }]).0, "单方")
  assert_eq(assess(r, [a, b]).0, "互证")
  assert_eq(assess(r, [a]).0, "未找到")
  assert_eq(assess({ ..r, lead: "不存在", }, [a, b]).2, "")
  assert_eq(assess(r, [a, b]).2, "丙公司")
}

///|
test "next question uses named mentions without adding a sale or repeating work" {
  let g = graph({
    "nodes": {
      "688001": { "name": "甲", "roles": [1] },
      "688002": { "name": "乙", "roles": [0] },
    },
    "stats": { "date": "2026-12-19" },
    "edges": [
      { "from": "688001", "to": "688002", "item": "处理器", "doc": "2025" },
    ],
  })
  let plan : Plan = {
    edge: 0,
    routes: None,
    left: "年报",
    right: "问询",
    topic: "处理器",
    terms: ["处理器"],
    question: "客户",
  }
  let n : Note = {
    wave: 1,
    layer: "产品",
    plan,
    a: "688001",
    b: "688002",
    lead: "丙公司",
    evidence: [source()],
    state: "单方",
    finding: "产品",
    gap: "厂区",
    checks: [],
  }
  expand(g, { ..n, lead: "丁公司", })
  assert_true(g.trails.is_empty())
  expand(g, n)
  expand(g, n)
  assert_eq(g.trails.length(), 1)
  assert_eq(g.pairs.length(), 2)
  assert_true(describe(g, 1).contains("同页提及"))
  assert_true(frontier(g, [n], "产品", 0).contains(1))
  let q = searches(g, { ..plan, edge: 1, }, [n], "协作")
  assert_eq(q[0].issuer, "688001")
  assert_eq(q[1].issuer, "丙公司")
  assert_eq(q[q.length() - 1].issuer, "")
  expand(g, { ..n, wave: 2, b: g.trails[0].b, lead: "", })
  assert_true(!frontier(g, [], "工厂", 0).contains(1))
}

///|
test "follow slows down when quiet without stopping research" {
  assert_eq(interval_minutes(true, false, 0), 30)
  assert_eq(interval_minutes(true, false, 3), 360)
  assert_eq(interval_minutes(true, true, 0), 360)
  assert_eq(interval_minutes(false, false, 0), 5)
}

///|
test "research reporting and a different issuer do not alone establish a supply contract" {
  let a = { ..source(), kind: Some("专利"), }
  let b = {
    ..source(),
    code: "600002",
    issuer: "乙",
    digest: "b",
    url: "other",
    text: "乙披露了自己的方案",
  }
  let r : Review = {
    state: "互证",
    finding: "互补",
    refs: [0, 1],
    gap: "产品",
    lead: "",
  }
  assert_eq(assess(r, [a, b]).0, "互补")
  assert_eq(assess(r, [{ ..a, kind: Some("论文"), }, b]).0, "互补")
}
