///|
#derive(ToJson)
priv struct FabSeed {
  row : Int32
  city : String
  name : String
  sizes : Array[Int32]
  product : String
  status : String
}

///|
#derive(ToJson, FromJson)
priv struct FabQuery {
  via : String
  issuer : String
  form : String
  terms : Array[String]
  rows : Array[Int32]
}

///|
#derive(ToJson, FromJson)
priv struct FabRead {
  query : FabQuery
  index : String
  matches : Int32
  attempts : Int32
  failures : Int32
  sources : Array[Source]
}

///|
fn fab_seeds(data : Json) -> Array[FabSeed] raise {
  guard data is { "cities": Array(cities), .. } else {
    fail("Missing fab atlas")
  }
  let seeds = []
  for city in cities {
    guard city is { "name": String(place), "entries": Array(rows), .. } else {
      fail("Missing city")
    }
    for e in rows {
      guard e
        is {
          "name": String(name),
          "product": String(product),
          "sizes": sizes,
          "status": String(status),
          ..
        } else {
        fail("Missing fab row")
      }
      seeds.push(FabSeed::{
        row: seeds.length(),
        city: place,
        name,
        sizes: @json.from_json(sizes),
        product,
        status,
      })
    }
  }
  seeds
}

///|
fn fab_queries(
  data : Json,
  g : Graph,
  seeds : Array[FabSeed],
) -> Array[FabQuery] raise {
  guard data is { "roles": Array(roles), .. } else { fail("Missing roles") }
  let fabs = Set([])
  for role in roles {
    if role is { "name": String(label), "ids": Array(ids), .. } &&
      (label.contains("晶圆代工") || label.contains("存储制造")) {
      for id in ids {
        if id is String(code) {
          fabs.insert(code)
        }
      }
    }
  }
  let out : Array[FabQuery] = []
  let generic = [
    "生产线", "晶圆厂", "万片", "量产", "投产", "生产基地", "英寸",
    "工艺平台",
  ]
  let peers : Map[String, Array[String]] = Map([])
  for p in g.pairs {
    if fabs.contains(p.a) == fabs.contains(p.b) {
      continue
    }
    let (id, name) = if fabs.contains(p.a) {
      (p.b, g.names[p.a])
    } else {
      (p.a, g.names[p.b])
    }
    if !listed(id) {
      continue
    }
    if !peers.contains(id) {
      peers[id] = []
    }
    if !peers[id].contains(name) {
      peers[id].push(name)
    }
  }
  for id in fabs {
    if listed(id) {
      out.push({
        via: "制造环节 · " + g.names[id],
        issuer: id,
        form: "年度报告",
        terms: generic,
        rows: [],
      })
    }
  }
  let ids = peers.keys().to_array()
  ids.sort_by((a, b) => {
    let n = peers[b].length() - peers[a].length()
    if n == 0 {
      a.compare(b)
    } else {
      n
    }
  })
  for id in ids[:ids.length().min(10)] {
    let links = peers[id]
    let terms = links[:links.length().min(4)].to_owned() +
      ["晶圆厂", "晶圆代工", "生产线", "英寸"]
    out.push({
      via: "供需反查 · " + g.names[id] + " ↔ " + links.join("、"),
      issuer: id,
      form: "年度报告",
      terms,
      rows: [],
    })
  }
  // One spelling can refer to different projects. Never collapse their row IDs.
  for s in seeds {
    if out.any(q => q.issuer == "" && q.form == s.name) {
      continue
    }
    let group = seeds.filter(x => x.name == s.name)
    out.push({
      via: "原图 · " + group.map(x => x.city).join("、"),
      issuer: "",
      form: s.name,
      terms: [
        s.name,
        s.city,
        "晶圆",
        "投产",
        "生产线",
        "片/月",
        "量产",
        "英寸",
      ],
      rows: group.map(x => x.row),
    })
  }
  out
}

///|
async fn fab_acquire(h : Host, q : FabQuery) -> FabRead {
  if q.form is ("厂址复查" | "投产复查") {
    let request : Json = {
      "focus": if q.form == "厂址复查" {
        "facility-address"
      } else {
        "facility-operations"
      },
      "terms": q.terms,
    }
    let answer = @shell.Cmd(h.find, [
      h.root + "/find",
      "revisit",
      request.stringify(),
    ]).output(timeout_ms=120000, max_output_bytes=220000)
    answer.check()
    let packet : Packet = @json.from_json(@json.parse(answer.stdout()))
    let sources = []
    let check = unpack(
      packet,
      { issuer: "", form: q.form, terms: q.terms, },
      sources,
      None,
    )
    return {
      query: q,
      index: check.index,
      matches: check.matches,
      attempts: check.attempts,
      failures: check.failures,
      sources,
    }
  }
  if q.form is ("环评" | "环保验收" | "排污许可") {
    let request : Json = {
      "kind": q.form,
      "subject": q.terms[0],
      "issuer": "",
      "topic": q.terms[1],
      "terms": q.terms,
    }
    let sources = []
    let check = read_packet(
      h,
      { issuer: "", form: q.form, terms: q.terms, },
      sources,
      Some(request),
    )
    return {
      query: q,
      index: check.index,
      matches: check.matches,
      attempts: check.attempts,
      failures: check.failures,
      sources,
    }
  }
  let request : Json = {
    "issuer": q.issuer,
    "form": q.form,
    "terms": q.terms,
    "focus": if q.via.has_prefix("索引复查") {
      "facility-retry"
    } else {
      "facility"
    },
  }
  let answer = @shell.Cmd(h.find, [
    h.root + "/find",
    "disclosures",
    h.epoch,
    request.stringify(),
  ]).output(timeout_ms=170000, max_output_bytes=180000)
  answer.check()
  let packet : Packet = @json.from_json(@json.parse(answer.stdout()))
  let sources : Array[Source] = []
  ignore(
    unpack(
      packet,
      { issuer: q.issuer, form: q.form, terms: q.terms, },
      sources,
      None,
    ),
  )
  {
    query: q,
    index: packet.index,
    matches: packet.matches,
    attempts: packet.attempts,
    failures: packet.failures.length(),
    sources,
  }
}

///|
async fn fab_write(file : String, data : Json) -> Unit {
  @fs.write_file(
    file + ".part",
    data.stringify(indent=2) + "\n",
    permission=0o600,
  )
  @fs.rename(file + ".part", file, replace=true)
}

///|
async fn fab_batch(
  h : Host,
  queries : Array[FabQuery],
  tag : String,
) -> Array[FabRead] {
  let dir = h.root + "/reads-" + h.epoch + "-" + tag
  @fs.mkdir(dir, recursive=true, allow_exist=true, permission=0o700)
  let slots : Array[FabRead?] = Array::make(queries.length(), None)
  let mut next = 0
  @async.with_task_group(group => {
    for _ in 0..<3 {
      group.spawn_bg(no_wait=false, () => {
        while next < queries.length() {
          let i = next
          next += 1
          if @fs.exists(h.root + "/pause") {
            break
          }
          let query = queries[i]
          let file = dir + "/\{i}.json"
          if @fs.exists(file) {
            let saved : FabRead = @json.from_json(
              @json.parse(@fs.read_file(file).text()),
            )
            if Json(saved.query) == Json(query) && !saved.index.is_empty() {
              slots[i] = Some(saved)
              continue
            }
          }
          let item = fab_acquire(h, query) catch {
            e => {
              @stdio.stderr.write("MoonFind \{i} \{e}\n")
              FabRead::{
                query,
                index: "",
                matches: 0,
                attempts: 0,
                failures: 1,
                sources: [],
              }
            }
          }
          slots[i] = Some(item)
          fab_write(file, Json(item))
          println(
            "\{i} " +
            query.via +
            " " +
            query.form +
            " · \{item.sources.length()} 页",
          )
        }
      })
    }
  })
  if slots.any(x => x is None) {
    fail("Paused facility research")
  }
  slots.map(x => x.unwrap())
}

///|
async fn fab_run(h : Host, data : Json, prop : String, mode : String) -> Unit {
  let g = graph(data)
  let seeds = fab_seeds(
    @json.parse(
      @fs.read_file(prop + "/raw/domains/industry/cn-wafer-fabs/v1/data.json").text(),
    ),
  )
  let queries = fab_queries(data, g, seeds)
  fab_study(h, prop, mode, g, seeds, queries)
}
