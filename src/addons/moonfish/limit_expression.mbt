///|
/// Parse numeric expressions into the existing bounded MoonFish graph. No
/// eval, external calls, or model-selected data columns enter the worker.
fn lane_expressions(
  answer : Json,
  lanes~ : ReadOnlyArray[String] = limit_lanes,
) -> Json raise {
  guard answer is Object(fields) else { fail("Expected an object") }
  let rows : Array[Json] = []
  for lane in lanes {
    guard fields.get(lane) is Some(String(formula)) else {
      fail("Missing " + lane)
    }
    let text = formula.replace_all(old=" ", new="")
    let mut i = 0
    fn expression(depth : Int32) -> Json raise {
      guard depth <= 62 else { fail("Expression too deep") }
      let start = i
      while i < text.length() && !(text[i] is (40 | 41 | 44)) {
        i += 1
      }
      guard i > start else { fail("Empty expression") }
      let atom = text[start:i].to_owned()
      if i == text.length() || text[i] != 40 {
        // In OHLCV expressions H means high. The holding horizon h is a
        // separate plan field and is never exposed to the formula VM.
        if atom == "h" {
          return Json::string("hp")
        }
        if atom is ("o" | "hp" | "l" | "c" | "v" | "amount") {
          return Json::string(atom)
        }
        let n = @string.parse_double(atom) catch {
          _ => fail("Unknown column or operator: " + atom)
        }
        guard n.is_finite() else { fail("Invalid number") }
        return Json::number(n)
      }
      i += 1
      let args : Array[Json] = [expression(depth + 1)]
      while i < text.length() && text[i] == 44 {
        i += 1
        args.push(expression(depth + 1))
      }
      guard i < text.length() && text[i] == 41 else {
        fail("Missing ) at " + atom)
      }
      i += 1
      let key = "expr" + rows.length().to_string()
      let row : Array[Json] = [Json::string(key), Json::string(atom)]
      row.append(args)
      rows.push(Json::array(row))
      Json::string(key)
    }
    let source = expression(0)
    guard i == text.length() else {
      fail("Trailing expression " + text[i:].to_owned())
    }
    rows.push([lane, "id", source])
  }
  let data = fields.copy()
  data["program"] = Json::array(rows)
  Json::object(data)
}
