///|
#derive(FromJson, ToJson)
priv struct Question {
  channel : String
  days : Int32
  minimum : Int32
  bid_heavy : Int32
  put_heavy : Int32
  forecast : Int32
  horizon : Int32
}

///|
fn Question::valid(q : Question) -> Bool {
  q.channel is ("bank" | "auto" | "sales" | "issuers") &&
  q.days is (1 | 2 | 3 | 4 | 5 | 7 | 10 | 14) &&
  q.minimum is (1..<=3) &&
  q.bid_heavy is (0 | 1) &&
  q.put_heavy is (0 | 1) &&
  (q.forecast == 1 || q.forecast == -1) &&
  q.horizon is (1 | 2)
}

///|
priv struct EventSeries {
  cutoffs : Array[Int32]
  published : Array[Int32]
  days : Int32
  minimum : Int32
}

///|
fn EventSeries::flag(self : EventSeries, i : Int32) -> Bool {
  let end = self.cutoffs[i]
  let mut n = 0
  for t in self.published {
    if t > end - 60 {
      break
    }
    if t > end - self.days * 86400 {
      n += 1
    }
    if n >= self.minimum {
      return true
    }
  }
  false
}

///|
fn EventSeries::for_job(self : EventSeries, i : Int32, size : Int32) -> Json {
  let start = self.cutoffs[i] - self.days * 86400
  let stop = self.cutoffs[i + size - 1] - 60
  let stamps = self.published.filter(t => t > start && t <= stop)
  {
    "published": stamps,
    "cutoffs": self.cutoffs[i:i + size].to_owned(),
    "minimum": self.minimum,
    "days": self.days,
  }
}

///|
fn cutoff_at(date : String) -> Int32 raise {
  guard date.length() == 10 else { fail("Missing session date") }
  let t = @time.PlainDateTime::of(
    @string.parse_int(date[:4].to_owned()),
    @string.parse_int(date[5:7].to_owned()),
    @string.parse_int(date[8:].to_owned()),
    hour=2,
  )
  t.to_unix_second().to_int()
}

///|
fn release_time(released : String) -> Int32 raise {
  guard released.length() == 16 &&
    released[2:3] == "/"[:] &&
    released[5:6] == "/"[:] &&
    released[10:11] == " "[:] &&
    released[13:14] == ":"[:] else {
    fail("No HKEX release minute")
  }
  let t = @time.PlainDateTime::of(
    @string.parse_int(released[6:10].to_owned()),
    @string.parse_int(released[3:5].to_owned()),
    @string.parse_int(released[:2].to_owned()),
    hour=@string.parse_int(released[11:13].to_owned()),
    minute=@string.parse_int(released[14:].to_owned()),
  )
  t.to_unix_second().to_int() - 28800
}

///|
priv struct DisclosureBook {
  cutoffs : Array[Int32]
  channels : Map[String, Array[Int32]]
  digests : Map[String, String]
}

///|
fn DisclosureBook::series(self : DisclosureBook, q : Question) -> EventSeries {
  {
    cutoffs: self.cutoffs,
    published: self.channels[q.channel],
    days: q.days,
    minimum: q.minimum,
  }
}

///|
async fn disclosures(root : String, dates : Array[QuoteDay]) -> DisclosureBook {
  let channels : Map[String, Array[Int32]] = Map([])
  let digests = Map([])
  let seen = Set([])
  let cutoffs = dates.map(d => cutoff_at(d.date))
  for name in ["bank", "auto", "sales"] {
    let raw = @fs.read_file(root + "/" + name + ".json").text()
    guard @json.parse(raw, reject_duplicate_keys=true)
      is {
        "schema": "moonfind.events.v1",
        "source": String(kind),
        "checked": Number(checked, ..),
        "events": Array(list),
        ..
      } &&
      kind == name &&
      checked.to_int() >= cutoffs.last().unwrap() &&
      !list.is_empty() else {
      fail("Incomplete release channel " + name)
    }
    let times = []
    for row in list {
      guard row
        is {
          "listed": String(released),
          "published": String(sec),
          "url": String(url),
          "channel": String(c),
          "digest": String(hash),
          ..
        } &&
        name == c &&
        url.has_prefix("https://www1.hkexnews.hk/listedco/listconews/") &&
        url.has_suffix(".pdf") &&
        !seen.contains(url) &&
        sha(
          url["https://www1.hkexnews.hk".length():].to_owned() +
          " " +
          released +
          " " +
          c,
        ) ==
        hash else {
        fail("Invalid disclosure source")
      }
      let t = release_time(released)
      guard t == @string.parse_int(sec) && t <= checked.to_int() else {
        fail("Changed release timestamp")
      }
      seen.insert(url)
      times.push(t)
    }
    times.sort()
    channels[name] = times
    digests[name] = sha(raw)
  }
  let both = channels["bank"] + channels["auto"]
  both.sort()
  channels["issuers"] = both
  { cutoffs, channels, digests, }
}

///|
fn summary(book : DisclosureBook, i : Int32) -> String {
  let result = []
  for k in ["bank", "auto", "sales", "issuers"] {
    let counts = []
    for days in [1, 3, 7, 14] {
      let v : EventSeries = {
        days,
        cutoffs: book.cutoffs,
        published: book.channels[k],
        minimum: 1,
      }
      counts.push(
        Array::makei(31, j => v.flag(i * 31 + j)).filter(x => x).length(),
      )
    }
    result.push(k + "=" + ToJson::to_json(counts).stringify())
  }
  result.join(" ")
}

///|
fn paired_prompt(
  sample : String,
  counts : String,
  history : Array[Json],
) -> String {
  "请自主设计一对日内价格事件实验，比较价格变量与此前公开的信息。只使用10点前已知信息，考察10:30至exit时刻。先导31天涨超10基点事件数/样本：" +
  sample +
  "。B变量：" +
  TEN +
  "。A变量对照为量价历史中的价格算式：formula四个字段依次表示第一项除以第二项减去第三项除以第四项。只能选首半小时开高低收O H L C或昨日同期PO PH PL PC、昨收D、昨末小时开T。避免相同比值，选有实质变化的算式。若高于此前lookback天的percentile分位则A为真。" +
  "实验只替换A，过去days个自然日内，所选channel至少公开minimum份文件时为真。bank工行、auto比亚迪、issuers两者合计、sales吉利理想长城月度产销或交付发布。只知道发生，不知道利好利空。1/3/7/14日内至少1份的先导覆盖天数：" +
  counts +
  "。结合样本量，避免过稀。两组的B变量、条件x和y(1真0假)、exit、metric(win涨超10基点,loss低于10基点,stress涨超20基点)及预测direction(1偏高,-1偏低)相同。a填new，gap为变量名。" +
  "另提一个不计分的新盘口实验：bid_heavy为五档买量大于卖量，put_heavy为当月累计标准认沽成交量高于认购，状态均用1真0假；两者同时符合时预测下一次报价至再过horizon次报价的中间价方向forecast(1升,-1降)。" +
  "仅突破简单统计、跨时间和标的复现才奖励。禁止复述已探索组合。前轮仅探索数据[价格和公告两个四格计数及命中,顺序00/01/10/11]：" +
  ToJson::to_json(history).stringify() +
  "。只返回结构化JSON，reason简述你的假说，不做投资建议。"
}
