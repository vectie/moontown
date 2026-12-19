///|
test "the resident must pick a specific cited product, never an unrelated suffix" {
  let file = { ..source(), issuer: "甲方", text: "首批芯片AX300量产", }
  let draft : Json = {
    "model": "AX300",
    "product": "驱动芯片",
    "reason": "有规格",
    "refs": [0],
  }
  assert_eq(select_product(draft, [file]).model, "AX300")
  assert_true(!has_model("AX300C、BAX300和AX300-A", "AX300"))
  assert_true(has_model("分辨率AX300320*240", "AX300"))
  try select_product(draft, [{ ..file, text: "AX300C量产", }]) catch {
    _ => return
  } noraise {
    _ => fail("Accepted a suffix model")
  }
}

///|
test "a supplier for the company does not corroborate a particular chip" {
  let file = {
    ..source(),
    issuer: "甲方",
    text: "AX300芯片用于电子纸",
  }
  let peer = {
    ..file,
    url: "second",
    code: "688002",
    issuer: "乙方",
    digest: "b",
    text: "乙方供应甲方晶圆",
  }
  let row : Json = {
    "from": "AX300",
    "to": "电子纸",
    "stage": "下游应用",
    "scope": "型号",
    "item": "用途",
    "state": "互证",
    "refs": [0, 1],
  }
  assert_true(
    link_from(row, [file, peer], "AX300") is Some({ state: "互补", .. }),
  )
  assert_true(
    link_from(row, [{ ..file, text: "AX300C用于电子纸", }, peer], "AX300")
    is None,
  )
  assert_eq(scoped("AX300", "型号", [peer]), "企业")
  assert_eq(
    adjudicate("AX300", "型号", "互证", [
      file,
      { ..peer, text: "电子纸使用AX300", },
    ]),
    "互证",
  )
}

///|
test "a newly cited counterparty can be followed, an unrelated machine cannot become a supplier" {
  let page = { ..source(), issuer: "甲公司", text: "传感器XY987", }
  let choice : Selection = {
    model: "XY987",
    product: "传感器",
    reason: "具名",
    evidence: [page],
  }
  let p : Product = {
    selection: choice,
    steps: [],
    rounds: 0,
    links: None,
    inventory: None,
    study: None,
  }
  assert_eq(
    inventory_request(choice.model),
    ({ "kind": "存量复查", "subject": "XY987" } : Json),
  )
  assert_eq(
    inventory_request(choice.model, study=true),
    ({ "kind": "自主研读", "subject": "XY987" } : Json),
  )
  let studied : Json = {
    "model": choice.model,
    "plan": { "subject": "甲厂", "project": "扩建" },
    "observed": { "next": "现场证据" },
  }
  assert_eq(
    inventory_gap({ ..p, study: Some(studied), }),
    "甲厂 扩建 现场证据",
  )
  let packet = fn(model : String) -> Json {
    { "profile": { "model": model }, "status": { "next": "复查工序" } }
  }
  assert_eq(inventory_gap({ ..p, inventory: Some(packet("ZZ111")), }), "")
  assert_eq(
    inventory_gap({ ..p, inventory: Some(packet(choice.model)), }),
    "复查工序",
  )
  let follow : Json = {
    "profile": { "model": choice.model },
    "plan": { "subject": "甲厂", "project": "一期工程" },
    "reread": { "review": { "next": "查投运" } },
  }
  assert_eq(
    inventory_gap({ ..p, inventory: Some(follow), }),
    "甲厂 一期工程 查投运",
  )
  let plan : Direction = {
    stage: "设备",
    question: "哪家",
    target: "688001",
    kind: "环评",
    form: "问询",
    topic: "晶圆",
    terms: ["晶圆"],
  }
  let t : Trace = {
    round: 1,
    plan,
    scope: "企业",
    state: "单方",
    finding: "合作",
    gap: "未验证",
    lead: "",
    checks: [],
    evidence: [
      {
        ..page,
        code: "688004",
        issuer: "新公司",
        text: "给第三方装机",
      },
    ],
  }
  assert_eq(qualify(p, t).scope, "旁证")
  let good = qualify(p, {
    ..t,
    evidence: [{ ..t.evidence[0], text: "为甲公司提供测试", }],
  })
  let linked = { ..p, rounds: 1, steps: [good], }
  assert_eq(partners(linked)["688004"], "新公司")
  assert_true(
    shelf([], linked.steps, "688004", stage="设备") is [{ "near": 3, .. }],
  )
}

///|
test "diagnose repetitive pages, follow a module reference, and do not promote OCR" {
  let file = { ..source(), issuer: "甲方", text: "驱动芯片AX300", }
  let page = {
    ..file,
    issuer: "www.vendor.example",
    kind: Some("跨站查证"),
    title: "M312.pdf",
    url: "https://www.vendor.example/M312.pdf",
    text: "M312 Driver AX300",
  }
  let q : Search = { issuer: "688001", form: "产品目录", terms: ["AX300"], }
  let c = { ..empty_check(q), failures: 0, hits: [file.url], }
  let d : Direction = {
    stage: "下游应用",
    question: "模组",
    kind: "产品目录",
    target: q.issuer,
    terms: q.terms,
    topic: "",
    form: "年报",
  }
  let t : Trace = {
    round: 1,
    plan: d,
    scope: "型号",
    finding: "图纸",
    state: "单方",
    lead: "M312",
    gap: "工厂",
    evidence: [page],
    checks: [c, c],
  }
  let p : Product = {
    selection: {
      model: "AX300",
      product: "驱动芯片",
      reason: "原文",
      evidence: [file],
    },
    steps: [t],
    inventory: None,
    study: None,
    links: None,
    rounds: 1,
  }
  assert_true(acquisition_gaps(p).contains("整批重复1次"))
  assert_true(acquisition_gaps(p).contains("跨站查证"))
  assert_true(paired_file(p, "M312") is Some(_))
  assert_true(paired_file(p, "M399") is None)
  let row : Json = {
    "from": "AX300",
    "to": "M312",
    "stage": "下游应用",
    "scope": "型号",
    "item": "型号",
    "state": "单方",
    "refs": [0],
  }
  let link = link_from(row, [page], "AX300").unwrap()
  assert_true(
    link_from(row, [{ ..page, kind: Some("页眉识别"), }], "AX300") is None,
  )
  let list = [{ ..link, state: "互证", }]
  merge_link(list, link)
  assert_eq(list[0].state, "互证")
  merge_link(list, { ..link, state: "冲突", })
  assert_eq(list[0].state, "冲突")
  assert_eq(list.length(), 1)
}

///|
test "site evidence retains the MoonFind receipt and treats aliases as one witness" {
  let seed = {
    ..source(),
    code: "web-www.example.com",
    issuer: "www.example.com",
    url: "https://www.example.com/start",
    kind: Some("跨站查证"),
  }
  let s : Selection = {
    model: "AX301",
    product: "驱动",
    reason: "案例",
    evidence: [source()],
  }
  let d : Direction = {
    kind: "跨站查证",
    question: "哪里",
    target: "Example",
    stage: "工厂",
    terms: ["厂区"],
    topic: "",
    form: "",
  }
  let q : Search = { issuer: d.target, terms: d.terms, form: d.kind, }
  let t : Trace = {
    round: 1,
    plan: d,
    scope: "企业",
    finding: "生产",
    gap: "厂址",
    state: "单方",
    evidence: [seed],
    checks: [empty_check(q)],
    lead: "",
  }
  let initial : Product = {
    steps: [t],
    selection: s,
    links: None,
    inventory: None,
    study: None,
    rounds: 1,
  }
  assert_true(site_targets(initial).contains("Example"))
  assert_true(
    html_origins({ ..initial, steps: [{ ..t, scope: "旁证", }], }).is_empty(),
  )
  let sibling = {
    ..seed,
    issuer: "www.example.cn",
    code: "web-www.example.cn",
    text: "厂区",
    url: "https://www.example.cn/",
    digest: "zz",
    kind: Some("自编采集"),
  }
  assert_true(!different_publisher(seed, sibling))
  assert_true(
    !different_publisher(seed, { ..sibling, kind: Some("站内查证"), }),
  )
  let packet : Packet = @json.from_json({
    "index": "site",
    "index_digest": "x",
    "matches": 0,
    "attempts": 1,
    "failures": [],
    "documents": [],
    "inspection": { "scans": [{ "page": 9 }], "routes": [] },
    "task": { "owner": "MoonFind" },
    "history": [{ "action": "复用" }],
    "collector": { "revision": "v1" },
  })
  let check = unpack(
    packet,
    { ..q, form: "站内查证", },
    [],
    Some({ "issuer": seed.digest }),
  )
  assert_true(
    check.details
    is Some(
      {
        "inspection": { "scans": [{ "page": 9, .. }], .. },
        "task": { "owner": "MoonFind", .. },
        "history": [{ "action": "复用", .. }],
        "collector": { "revision": "v1", .. },
        ..
      },
    ),
  )
}
