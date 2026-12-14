///|
/// A bounded local capability. Only the design is visible before prediction.
/// Each row is one case with binary outcomes under all approved combinations.
#derive(ToJson, FromJson)
priv struct Design {
  label : String
  factors : Array[String]
  metrics : Array[String]
  ceiling : Int32
}

///|
#derive(ToJson, FromJson)
priv struct Panel {
  design : Design
  rows : Array[String]
}

///|
fn parse_panel(text : String, allowance : Int32) -> Panel raise {
  let panel : Panel = @json.from_json(@json.parse(text))
  let d = panel.design
  guard d.factors.length() >= 1 &&
    d.factors.length() <= 6 &&
    d.metrics.length() >= 1 &&
    d.metrics.length() <= 8 &&
    !d.label.trim().is_empty() &&
    d.label.length() <= 160 &&
    d.ceiling >= 1 &&
    d.ceiling <= 64 &&
    allowance >= 1 &&
    allowance <= panel.rows.length() &&
    panel.rows.length() <= 2048 else {
    fail("Invalid design, per-test limit or case allowance")
  }
  for names in [d.factors, d.metrics] {
    guard Set(names).length() == names.length() &&
      names.iter().all(n => !n.trim().is_empty() && n.length() <= 128) else {
      fail("Use unique, short dimension names")
    }
  }
  let width = (1 << d.factors.length()) * d.metrics.length()
  for row in panel.rows {
    guard row.length() == width && row.iter().all(c => c == '0' || c == '1') else {
      fail("Each case must cover all factor combinations and outcomes")
    }
  }
  panel
}

///|
priv struct Contrast {
  factor : Int32
  fixed_on : Array[Int32]
  metric : Int32
  target_pp : Int32
  pairs : Int32
}

///|
#derive(ToJson, FromJson)
priv struct Measurement {
  offset : Int32
  control : Int32
  variant : Int32
  pairs : Int32
  verdict : String
  split : Array[Int32]?
}

///|
/// Use exact integer comparisons. A directional miss is not a proof
/// against the mechanism. Do not re-use a case for another allocation.
fn assigned_pairs(
  panel : Panel,
  contrast : Contrast,
  offset : Int32,
) -> Array[String] raise {
  guard offset >= 0 &&
    contrast.pairs >= 1 &&
    contrast.pairs <= panel.design.ceiling &&
    offset <= panel.rows.length() - contrast.pairs else {
    fail("Insufficient cases")
  }
  let mut base = 0
  for n in contrast.fixed_on {
    base = base | (1 << (n - 1))
  }
  let treatment = base | (1 << (contrast.factor - 1))
  let width = panel.design.metrics.length()
  let rows = []
  for i in offset..<(offset + contrast.pairs) {
    let row = panel.rows[i]
    let off = if row[base * width + contrast.metric - 1] == '1' {
      "1"
    } else {
      "0"
    }
    let on = if row[treatment * width + contrast.metric - 1] == '1' {
      "1"
    } else {
      "0"
    }
    rows.push(off + on)
  }
  rows
}

///|
fn measure(
  panel : Panel,
  contrast : Contrast,
  offset : Int32,
) -> Measurement raise {
  let mut control = 0
  let mut variant = 0
  for row in assigned_pairs(panel, contrast, offset) {
    if row[0] == '1' {
      control += 1
    }
    if row[1] == '1' {
      variant += 1
    }
  }
  let delta = (variant - control) * 100
  let threshold = contrast.target_pp * contrast.pairs
  let verdict = if (threshold > 0 && delta >= threshold) ||
    (threshold < 0 && delta <= threshold) {
    "met"
  } else if delta * threshold < 0 {
    "opposite"
  } else {
    "missed"
  }
  { offset, control, variant, pairs: contrast.pairs, verdict, split: None, }
}
