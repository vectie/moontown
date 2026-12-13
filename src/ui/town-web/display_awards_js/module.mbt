///|
/// src/ui/coffee-display/display-awards.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_ai : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_work_caption : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ticker_duration : Ref[@bridge.V] = Ref(@bridge.missing)
  v_work_caption.val = @bridge.value((v_group : @bridge.V, v_work : @bridge.V) => {
    let v_source : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_work, "selection"),
            @bridge.value("organizer-display"),
          ),
        ),
      ) {
      @bridge.value("主办选展 · AI 创作")
    } else {
      @bridge.add(
        @bridge.get(v_group, "rank"),
        @bridge.value(" · 主办方确认获奖"),
      )
    }
    return @bridge.add(
      @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(@bridge.value("第"), @bridge.get(v_group, "issue")),
                @bridge.value("期 · "),
              ),
              @bridge.get(v_group, "theme"),
            ),
            @bridge.value(" · "),
          ),
          v_source,
        ),
        @bridge.value(" · "),
      ),
      @bridge.get(v_work, "author"),
    )
  })
  v_ticker_duration.val = @bridge.value((
    v_width : @bridge.V,
    v_viewport_width : @bridge.V,
  ) => {
    return @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(45),
      @bridge.value(
        @bridge.number(v_width) /
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(48),
            @bridge.value(
              @bridge.number(v_viewport_width) *
              @bridge.number(@bridge.value(0.012)),
            ),
          ]),
        ),
      ),
    ])
  })
  let v_prize_items : @bridge.V = @bridge.object([
    (
      "figure",
      @bridge.object([
        ("sprite", @bridge.value("figure")),
        ("title", @bridge.value("史迪奇公仔")),
        ("full", @bridge.value("assets/prize-figure-real.png")),
      ]),
    ),
    (
      "judy",
      @bridge.object([
        ("sprite", @bridge.value("figure")),
        ("title", @bridge.value("朱迪侦探手办")),
        ("thumb", @bridge.value("assets/prize-judy-v1.webp")),
        ("full", @bridge.value("assets/prize-judy-v1.png")),
      ]),
    ),
    (
      "warmFigure",
      @bridge.object([
        ("sprite", @bridge.value("figure")),
        ("title", @bridge.value("惊喜公仔")),
        ("full", @bridge.value("assets/prize-figure-real.png")),
        (
          "caption",
          @bridge.value("公仔实物参考，以主办方兑奖安排为准"),
        ),
      ]),
    ),
    (
      "tote",
      @bridge.object([
        ("sprite", @bridge.value("tote")),
        ("title", @bridge.value("白色帆布包")),
        ("full", @bridge.value("assets/prize-tote-real.png")),
      ]),
    ),
    (
      "coffee",
      @bridge.object([
        ("sprite", @bridge.value("coffee")),
        ("title", @bridge.value("半醒咖啡券")),
      ]),
    ),
  ])
  let v_real : @bridge.V = @bridge.value((
    v_title : @bridge.V,
    v_author : @bridge.V,
    v_asset : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_extra : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.object([]))
    let object_539 = @bridge.object([])
    @bridge.put(object_539, "kind", @bridge.value("work")) |> ignore
    @bridge.put(object_539, "title", v_title) |> ignore
    @bridge.put(object_539, "author", v_author) |> ignore
    @bridge.put(
      object_539,
      "thumb",
      @bridge.value("assets/" + @bridge.text(v_asset) + "-thumb.webp"),
    )
    |> ignore
    @bridge.put(
      object_539,
      "full",
      @bridge.value("assets/" + @bridge.text(v_asset) + ".png"),
    )
    |> ignore
    @bridge.put(object_539, "ai", @bridge.value(false)) |> ignore
    @bridge.put(object_539, "selection", @bridge.value("organizer")) |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [object_539, v_extra])
    |> ignore
    object_539
  })
  v_ai.val = @bridge.value((
    v_title : @bridge.V,
    v_author : @bridge.V,
    v_asset : @bridge.V,
  ) => {
    @bridge.object([
      ("kind", @bridge.value("work")),
      ("title", v_title),
      ("author", v_author),
      (
        "thumb",
        @bridge.value("assets/" + @bridge.text(v_asset) + "-thumb.webp"),
      ),
      ("full", @bridge.value("assets/" + @bridge.text(v_asset) + ".png")),
      ("ai", @bridge.value(true)),
      ("selection", @bridge.value("organizer-display")),
    ])
  })
  let v_archive : @bridge.V = @bridge.list([
    @bridge.object([
      ("issue", @bridge.value(4)),
      ("theme", @bridge.value("把冬天泡开")),
      ("rank", @bridge.value("一等奖")),
      ("prize", @bridge.value("warmFigure")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_ai.val, [
            @bridge.value("冬天沿着热气醒来"),
            @bridge.value("云间"),
            @bridge.value("week04-thaw"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("issue", @bridge.value(4)),
      ("theme", @bridge.value("把冬天泡开")),
      ("rank", @bridge.value("二等奖")),
      ("prize", @bridge.value("tote")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_ai.val, [
            @bridge.value("窗上春信"),
            @bridge.value("南枝"),
            @bridge.value("week04-bloom"),
          ]),
          @bridge.invoke(v_ai.val, [
            @bridge.value("融冰航线"),
            @bridge.value("岸芷"),
            @bridge.value("week04-river"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("issue", @bridge.value(4)),
      ("theme", @bridge.value("把冬天泡开")),
      ("rank", @bridge.value("三等奖")),
      ("prize", @bridge.value("coffee")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_ai.val, [
            @bridge.value("掌心有暖"),
            @bridge.value("晚禾"),
            @bridge.value("week04-knit"),
          ]),
          @bridge.invoke(v_ai.val, [
            @bridge.value("琥珀里的冬日"),
            @bridge.value("小岛"),
            @bridge.value("week04-glass"),
          ]),
          @bridge.invoke(v_ai.val, [
            @bridge.value("海风回暖"),
            @bridge.value("汀白"),
            @bridge.value("week04-tide"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("issue", @bridge.value(3)),
      ("theme", @bridge.value("暖暖")),
      ("rank", @bridge.value("一等奖")),
      ("prize", @bridge.value("warmFigure")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_real, [
            @bridge.value("惬意"),
            @bridge.value("勺子"),
            @bridge.value("week03-winner"),
            @bridge.object([
              (
                "entryId",
                @bridge.value(
                  "bf30aa696e7e0e6f8a03c29486744b1ff0ad69686d623655b2a2212f5ba9c7ce",
                ),
              ),
              ("confirmedOn", @bridge.value("2026-11-27")),
            ]),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("issue", @bridge.value(3)),
      ("theme", @bridge.value("暖暖")),
      ("rank", @bridge.value("二等奖")),
      ("prize", @bridge.value("tote")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_ai.val, [
            @bridge.value("窗边的温度"),
            @bridge.value("松子拿铁"),
            @bridge.value("week03-window"),
          ]),
          @bridge.invoke(v_ai.val, [
            @bridge.value("晒一会儿太阳"),
            @bridge.value("晴川"),
            @bridge.value("week03-sun"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("issue", @bridge.value(3)),
      ("theme", @bridge.value("暖暖")),
      ("rank", @bridge.value("三等奖")),
      ("prize", @bridge.value("coffee")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_ai.val, [
            @bridge.value("一针一线的暖"),
            @bridge.value("绒绒"),
            @bridge.value("week03-stitch"),
          ]),
          @bridge.invoke(v_ai.val, [
            @bridge.value("夜归的一盏灯"),
            @bridge.value("晚风邮局"),
            @bridge.value("week03-night"),
          ]),
          @bridge.invoke(v_ai.val, [
            @bridge.value("捧住一小片晴天"),
            @bridge.value("山茶"),
            @bridge.value("week03-water"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("issue", @bridge.value(1)),
      ("theme", @bridge.value("半醒咖啡")),
      ("rank", @bridge.value("一等奖")),
      ("prize", @bridge.value("figure")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_real, [
            @bridge.value("深秋半醒，刚刚好"),
            @bridge.value("小王"),
            @bridge.value("work-autumn"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("issue", @bridge.value(1)),
      ("theme", @bridge.value("半醒咖啡")),
      ("rank", @bridge.value("二等奖")),
      ("prize", @bridge.value("tote")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_ai.val, [
            @bridge.value("一盏未醒"),
            @bridge.value("白桃乌龙"),
            @bridge.value("award-second-ink"),
          ]),
          @bridge.invoke(v_ai.val, [
            @bridge.value("醒来频率"),
            @bridge.value("薄荷星"),
            @bridge.value("award-second-op"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("issue", @bridge.value(1)),
      ("theme", @bridge.value("半醒咖啡")),
      ("rank", @bridge.value("三等奖")),
      ("prize", @bridge.value("coffee")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_real, [
            @bridge.value("勺子"),
            @bridge.value("勺子"),
            @bridge.value("work-spoon"),
          ]),
          @bridge.invoke(v_real, [
            @bridge.value("森林氧吧"),
            @bridge.value("草莓奶昔"),
            @bridge.value("work-forest"),
          ]),
          @bridge.invoke(v_ai.val, [
            @bridge.value("早安，半醒"),
            @bridge.value("小满"),
            @bridge.value("award-third-line"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("issue", @bridge.value(2)),
      ("theme", @bridge.value("变身")),
      ("rank", @bridge.value("一等奖")),
      ("prize", @bridge.value("judy")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_real, [
            @bridge.value("执豆为杖 予你醇香"),
            @bridge.value("魔法使"),
            @bridge.value("week02-winner"),
            @bridge.object([
              (
                "entryId",
                @bridge.value(
                  "c14d65aa5fc59a9269078b73a8d4ddf5d374d273ecbd4391a5058e4780587125",
                ),
              ),
              ("confirmedOn", @bridge.value("2026-11-22")),
            ]),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("issue", @bridge.value(2)),
      ("theme", @bridge.value("变身")),
      ("rank", @bridge.value("二等奖")),
      ("prize", @bridge.value("tote")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_ai.val, [
            @bridge.value("折光新生"),
            @bridge.value("风铃"),
            @bridge.value("week02-refraction"),
          ]),
          @bridge.invoke(v_ai.val, [
            @bridge.value("破茧时刻"),
            @bridge.value("青禾"),
            @bridge.value("week02-butterfly"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("issue", @bridge.value(2)),
      ("theme", @bridge.value("变身")),
      ("rank", @bridge.value("三等奖")),
      ("prize", @bridge.value("coffee")),
      (
        "works",
        @bridge.list([
          @bridge.invoke(v_ai.val, [
            @bridge.value("风雨之后"),
            @bridge.value("栗子云"),
            @bridge.value("week02-storm"),
          ]),
          @bridge.invoke(v_ai.val, [
            @bridge.value("醒成一束光"),
            @bridge.value("橘子汽水"),
            @bridge.value("week02-cyanotype"),
          ]),
          @bridge.invoke(v_ai.val, [
            @bridge.value("一杯新世界"),
            @bridge.value("一朵慢云"),
            @bridge.value("week02-origami"),
          ]),
        ]),
      ),
    ]),
  ])
  let v_award_groups : @bridge.V = @bridge.list([])
  for item_2751 in @bridge.entries(v_archive) {
    let v_group : @bridge.V = item_2751
    let v_winners : @bridge.V = @bridge.call(
      @bridge.get(v_group, "works"),
      "filter",
      [
        @bridge.value((v_work : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_work, "selection"),
                @bridge.value("organizer"),
              ),
            ),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_work, "ai"))),
          )
        }),
      ],
    )
    if @bridge.truth(@bridge.get(v_winners, "length")) {
      @bridge.call(v_award_groups, "push", [
        {
          let object_2903 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_2903, v_group,
          ])
          |> ignore
          @bridge.put(object_2903, "works", v_winners) |> ignore
          object_2903
        },
      ])
      |> ignore
    }
    let v_selected : @bridge.V = @bridge.call(
      @bridge.get(v_group, "works"),
      "filter",
      [
        @bridge.value((v_work : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_work, "selection"),
              @bridge.value("organizer-display"),
            ),
          )
        }),
      ],
    )
    if @bridge.truth(@bridge.get(v_selected, "length")) {
      let mut v_exhibit : @bridge.V = @bridge.call(v_award_groups, "find", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "issue"),
                @bridge.get(v_group, "issue"),
              ),
            ),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_item, "rank"))),
          )
        }),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_exhibit))) {
        ({
          v_exhibit = @bridge.object([
            ("issue", @bridge.get(v_group, "issue")),
            ("theme", @bridge.get(v_group, "theme")),
            ("works", @bridge.list([])),
          ])
          v_exhibit
        })
        |> ignore
        @bridge.call(v_award_groups, "push", [v_exhibit]) |> ignore
      }
      @bridge.call(
        @bridge.get(v_exhibit, "works"),
        "push",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_selected]),
        ]),
      )
      |> ignore
    }
  }
  @bridge.object([
    ("prizeItems", v_prize_items),
    ("awardGroups", v_award_groups),
    ("workCaption", v_work_caption.val),
    ("tickerDuration", v_ticker_duration.val),
  ])
}
