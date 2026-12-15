///|
#derive(ToJson, FromJson)
priv struct Variable {
  gap : String
  formula : Array[String]
  lookback : Int32
  percentile : Int32
  paper : Int32
}

///|
fn Variable::valid(v : Variable, count : Int32) -> Bool {
  let fields = ["O", "H", "L", "C", "V", "PO", "PH", "PL", "PC", "PV", "D", "T"]
  let f = v.formula
  guard f.length() == 4 &&
    v.lookback is (5..<=20) &&
    v.percentile is (25..<=75) &&
    ((count == 0 && v.paper == 0) || (v.paper > 0 && v.paper <= count)) &&
    !v.gap.is_blank() &&
    v.gap.length() <= 120 &&
    f.iter().all(k => fields.contains(k)) else {
    return false
  }
  for j in [0, 2] {
    if (f[j] is ("V" | "PV")) != (f[j + 1] is ("V" | "PV")) {
      return false
    }
  }
  !((f[0] == f[2] && f[1] == f[3]) || (f[0] == f[1] && f[2] == f[3]))
}

///|
/// Treat reversing a spread and changing the threshold as one research
/// family. Same-field ratios are a constant regardless of the chosen field.
fn Variable::family(v : Variable) -> String {
  let f = v.formula
  let legs = [0, 2].map(i => {
    if f[i] == f[i + 1] {
      "1"
    } else {
      f[i] + "/" + f[i + 1]
    }
  })
  legs.sort()
  legs.join("~")
}

///|
fn candidate(
  raw : Json,
  arm : Int32,
  cards : Array[Json],
) -> (Proposal, Variable) raise {
  guard raw is Object(map) else { fail("No experiment") }
  let data = map.copy()
  data["answer"] = "-"
  let p : Proposal = @json.from_json(Json::object(data))
  if arm == 0 {
    guard p.valid() else { fail("Invalid baseline") }
    return (p, { gap: "", formula: [], lookback: 0, percentile: 0, paper: 0, })
  }
  let v : Variable = @json.from_json(raw)
  guard p.a == "new" && p.valid_experiment() && v.valid(cards.length()) else {
    fail("Invalid invention")
  }
  (p, v)
}

///|
/// Index 0 is the first session with a predecessor (same as tape).
fn market_rows(days : Array[Session]) -> Array[Array[Double]] raise {
  let result = []
  for i in 1..<616 {
    let bars = days[i].bars
    let yesterday = days[i - 1].bars
    let b = bars["10:00:00"]
    result.push(
      [
        b.open,
        b.high,
        b.low,
        b.close,
        b.volume,
        bars["11:00:00"].open,
        bars["14:00:00"].open,
        bars["15:00:00"].open,
        yesterday["15:00:00"].close,
        yesterday["14:30:00"].open,
      ].map(s => @string.parse_double(s)),
    )
  }
  result
}

///|
fn custom(v : Variable, rows : Array[Array[Double]], i : Int32) -> Bool {
  let keys = ["O", "H", "L", "C", "V", "PO", "PH", "PL", "PC", "PV", "D", "T"]
  let indexes = v.formula.map(f => keys.search(f).unwrap())
  let values = []
  for d in (i - v.lookback)..<(i + 1) {
    let part = indexes.map(k => {
      if k < 5 {
        rows[d][k]
      } else if k < 10 {
        rows[d - 1][k - 5]
      } else {
        rows[d][k - 2]
      }
    })
    values.push(part[0] / part[1] - part[2] / part[3])
  }
  let current = values.pop().unwrap()
  let below = values.iter().filter(z => z < current).count()
  below * 100 >= v.lookback * v.percentile
}

///|
/// Compute a common pilot fingerprint, never a fingerprint on a holdout.
/// A complement differs only by quadrant labels.
fn fingerprint(mask : Array[Bool]) -> String {
  mask.map(bit => if bit == mask[0] { "1" } else { "0" }).join("")
}

///|
#derive(FromJson)
priv struct MarketReceipt {
  contract : String
  ticket : String
  reviewed : Bool
  mask : Array[Bool]
  counts : Array[Int32]
  hits : Array[Int32]
}

///|
async fn execute_market(
  run : String,
  id : String,
  p : Proposal,
  v : Variable,
  tape : Array[QuoteDay],
  rows : Array[Array[Double]],
  offset : Int32,
  size : Int32,
  news~ : EventSeries? = None,
) -> Window {
  let allocated = rows[offset - 21:offset + size].to_owned()
  let fields : Map[String, Json] = {
    "contract": "moonproj.market-interaction.v1",
    "rows": ToJson::to_json(allocated),
    "a": Json(p.a),
    "b": Json(p.b),
    "x": Json(p.x),
    "y": Json(p.y),
    "metric": Json(p.metric),
    "exit": Json(p.exit),
    "formula": ToJson::to_json(v.formula),
    "lookback": Json(v.lookback),
    "percentile": Json(v.percentile),
  }
  if news is Some(info) {
    fields["contract"] = "moonproj.release-interaction.v1"
    fields["window"] = info.for_job(offset, size)
  }
  let ticket = sha(id + "/" + Json::object(fields).stringify())
  fields["ticket"] = Json(ticket)
  let path = run + "/" + id + ".market"
  persist(path, Json::object(fields).stringify())
  let output = path + ".receipt"
  let value = if @fs.exists(output) {
    @json.parse(@fs.read_file(output).text(), reject_duplicate_keys=true)
  } else {
    guard @env.get_env_var("MOONTOWN_MOONPROJ_BIN") is Some(bin) &&
      bin.has_prefix("/") else {
      fail("Set MOONTOWN_MOONPROJ_BIN")
    }
    @integration.run_json(bin, [path])
  }
  let review : MarketReceipt = @json.from_json(value)
  guard review.contract == "moonproj.market-result.v1" &&
    review.ticket == ticket &&
    review.reviewed &&
    review.mask.length() == size else {
    fail("Missing independent review")
  }
  let panel = []
  for i in offset..<(offset + size) {
    let day = tape[i]
    let flags = day.flags.copy()
    if p.a == "new" {
      flags["new"] = match news {
        Some(info) => info.flag(i)
        None => custom(v, rows, i)
      }
    }
    guard flags[p.a] == review.mask[i - offset] else {
      fail("Feature disagreement")
    }
    panel.push({ ..day, flags, })
  }
  let w = measure(p, panel)
  guard w.counts == review.counts && w.hits == review.hits else {
    fail("Market outcome disagreement")
  }
  persist(output, value.stringify())
  w
}
