///|
fn character_csv(date : String, snapshots : Array[Json]) -> String raise {
  guard snapshots is [Object(a), Object(b), Object(c)] &&
    a.length() == b.length() &&
    a.length() == c.length() else {
    fail("Missing one or more stock snapshots")
  }
  let names = a.keys().collect()
  names.sort()
  let lines = [
    "\uFEFF观察日,主板代码,A方向,A周期,A已持续,A反转预警,B方向,B周期,B已持续,B反转预警,C方向,C周期,C已持续,C反转预警",
  ]
  for symbol in names {
    let row = [date, symbol]
    for table in [a, b, c] {
      guard table.get(symbol)
        is Some([Number(side, ..), period, age, Number(turn, ..)]) else {
        fail("Unmatched symbol")
      }
      if side == 0 {
        row.append(["未判断", "", "", ""])
      } else {
        row.append([
          if side > 0 {
            "向上"
          } else {
            "向下"
          },
          period.stringify(),
          age.stringify(),
          if turn == 1 {
            "是"
          } else {
            "否"
          },
        ])
      }
    }
    lines.push(row.join(","))
  }
  lines.join("\r\n") + "\r\n"
}
