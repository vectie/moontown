///|
#derive(FromJson)
priv struct Bar {
  day : String
  open : String
  high : String
  low : String
  close : String
  volume : String
}

///|
priv struct Session {
  date : String
  bars : Map[String, Bar]
}

///|
fn sha(text : String) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(@utf8.encode(text)))
}

///|
fn sessions(rows : Array[Bar]) -> Array[Session] raise {
  let days : Array[Session] = []
  let mut last = ""
  for bar in rows {
    guard bar.day.length() == 19 && bar.day > last else {
      fail("Duplicate or unordered quote")
    }
    last = bar.day
    let date = bar.day[:10].to_owned()
    let time = bar.day[11:].to_owned()
    guard [
      "10:00:00", "10:30:00", "11:00:00", "11:30:00", "13:30:00", "14:00:00", "14:30:00",
      "15:00:00",
    ].contains(time) else {
      fail("Expected Shanghai end-of-bar time")
    }
    let hi = @string.parse_double(bar.high)
    let lo = @string.parse_double(bar.low)
    for price in [bar.open, bar.close] {
      let p = @string.parse_double(price)
      guard lo > 0.0 && lo <= p && p <= hi && hi < 100000.0 else {
        fail("Invalid price")
      }
    }
    if date < "2024-06-01" {
      continue
    }
    if !(days.last() is Some(prev) && prev.date == date) {
      days.push({ date, bars: {}, })
    }
    if @string.parse_double(bar.volume) > 0.0 {
      days.last().unwrap().bars[time] = bar
    }
  }
  days
}

///|
async fn archive(dir : String, symbol : String) -> (String, Array[Session]) {
  guard [
      "513130", "513100", "518880", "511260", "510300", "515050", "510050", "510500",
    ].contains(symbol) &&
    @json.parse(
      @fs.read_file(dir + "/manifest.json").text(),
      reject_duplicate_keys=true,
    )
    is {
      "contract": "moonfish.cycle.intraday-input.v1",
      "time_zone": "Asia/Shanghai",
      "bar_time": "end",
      "adjustment": "unadjusted",
      "files": Array(files),
      ..
    } else {
    fail("Expected MoonFish intraday archive")
  }
  let name = symbol + "-30m.json"
  guard files.filter(f => f is { "file": String(n), .. } && n == name)
    is [
      {
        "symbol": String(code),
        "minutes": 30,
        "sha256": String(hash),
        "rows": Number(count, ..),
        "first": String(first),
        "last": String(last),
        ..
      },
    ] &&
    code == symbol + ".SH" &&
    @fs.file_size(dir + "/" + name) <= 2097152L else {
    fail("Missing MoonFish receipt")
  }
  let content = @fs.read_file(dir + "/" + name)
  guard @crypto.bytes_to_hex_string(@crypto.sha256(content.binary())) == hash else {
    fail("MoonFish digest mismatch")
  }
  let rows : Array[Bar] = @json.from_json(
    @json.parse(content.text(), reject_duplicate_keys=true),
  )
  guard rows.length().to_double() == count &&
    rows.length() > 0 &&
    rows[0].day == first &&
    rows.last().unwrap().day == last else {
    fail("MoonFish coverage changed")
  }
  (hash, sessions(rows))
}
