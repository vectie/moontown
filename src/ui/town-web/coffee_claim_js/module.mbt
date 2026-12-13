///|
/// src/ui/rabbita-town/coffee-claim.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_event_ids : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_claim_group : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_coffee_claim : Ref[@bridge.V] = Ref(@bridge.missing)
  v_claim_group.val = @bridge.value((v_event : @bridge.V, arg_1 : @bridge.V) => {
    let v_now : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.call(@bridge.global("Date"), "now", [])
    })
    if @bridge.truth(
        @bridge.call(
          @bridge.list([
            @bridge.value("banxing-coffee-20261207"),
            @bridge.value("banxing-coffee-week05-qa-20261207"),
            @bridge.value("banxing-coffee-20261130"),
            @bridge.value("banxing-coffee-week04-qa-20261127"),
          ]),
          "includes",
          [@bridge.get(v_event, "id")],
        ),
      ) {
      return @bridge.object([
        ("src", @bridge.value("coffee/community-qr.png")),
        ("kind", @bridge.value("community")),
        ("expired", @bridge.value(false)),
      ])
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.list([
            @bridge.value("banxing-coffee-20261123"),
            @bridge.value("banxing-coffee-week03-qa-20261123"),
          ]),
          "includes",
          [@bridge.get(v_event, "id")],
        ),
      ) {
      return @bridge.object([
        ("src", @bridge.value("coffee/claim-group-20261123.jpg")),
        (
          "expired",
          @bridge.value(
            @bridge.compare(
              v_now,
              @bridge.call(@bridge.global("Date"), "parse", [
                @bridge.value("2026-11-30T00:00:00+08:00"),
              ]),
              ">=",
            ),
          ),
        ),
        ("validUntil", @bridge.value("11月30日")),
      ])
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.list([
            @bridge.value("banxing-coffee-20261116"),
            @bridge.value("banxing-coffee-week02-qa-20261116"),
          ]),
          "includes",
          [@bridge.get(v_event, "id")],
        ),
      ) {
      return @bridge.object([
        ("src", @bridge.value("coffee/claim-group-20261116.jpg")),
        (
          "expired",
          @bridge.value(
            @bridge.compare(
              v_now,
              @bridge.call(@bridge.global("Date"), "parse", [
                @bridge.value("2026-11-23T00:00:00+08:00"),
              ]),
              ">=",
            ),
          ),
        ),
        ("validUntil", @bridge.value("11月23日")),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_event_ids.val, "has", [@bridge.get(v_event, "id")]),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    return @bridge.object([
      ("src", @bridge.value("coffee/claim-group-20261109.jpg")),
      (
        "expired",
        @bridge.value(
          @bridge.compare(
            v_now,
            @bridge.call(@bridge.global("Date"), "parse", [
              @bridge.value("2026-11-16T00:00:00+08:00"),
            ]),
            ">=",
          ),
        ),
      ),
    ])
  })
  v_coffee_claim.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_1061 : @bridge.V = arg_0
    let v_fit_dialog : @bridge.V = @bridge.get(group_1061, "fitDialog")
    let v_now : @bridge.V = @bridge.defaulted(@bridge.get(group_1061, "now"), () => {
      @bridge.value(() => @bridge.call(@bridge.global("Date"), "now", []))
    })
    let v_on_done : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1061, "onDone"),
      () => @bridge.value(() => @bridge.missing),
    )
    let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_return_to : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_open : Ref[@bridge.V] = Ref(@bridge.missing)
    v_open.val = @bridge.value((v_event : @bridge.V, arg_1 : @bridge.V) => {
      let v_submitted : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(false)
      })
      let v_group : @bridge.V = @bridge.invoke(v_claim_group.val, [
        v_event,
        @bridge.invoke(v_now, []),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_group))) {
        return @bridge.missing
      }
      ({
        v_return_to.val = @bridge.get(
          @bridge.global("document"),
          "activeElement",
        )
        v_return_to.val
      })
      |> ignore
      let v_community : @bridge.V = @bridge.value(
        @bridge.equal(@bridge.get(v_group, "kind"), @bridge.value("community")),
      )
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("claim-code")]),
          "dataset",
        ),
        "kind",
        if @bridge.truth(v_community) {
          @bridge.value("community")
        } else {
          @bridge.value("group")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("claim-title")]),
        "textContent",
        if @bridge.truth(v_submitted) {
          @bridge.value("投稿成功")
        } else if @bridge.truth(v_community) {
          @bridge.value("开奖与领奖通知")
        } else {
          @bridge.value("开奖与领奖群")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("claim-description")]),
        "textContent",
        if @bridge.truth(@bridge.get(v_group, "expired")) {
          @bridge.value(
            "群二维码已到期，请等待主办更新。你的投稿和审核不受影响。",
          )
        } else if @bridge.truth(v_community) {
          @bridge.value(
            "关注社区公众号，查看开奖和领奖通知。",
          )
        } else {
          @bridge.value(
            "扫码加入领奖群，留意开奖和领奖安排。",
          )
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("claim-code")]),
        "hidden",
        @bridge.get(v_group, "expired"),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("save-claim-code")]),
        "hidden",
        @bridge.get(v_group, "expired"),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("claim-instructions")]),
        "hidden",
        @bridge.get(v_group, "expired"),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("claim-instructions")]),
        "textContent",
        if @bridge.truth(v_community) {
          @bridge.value(
            "微信中长按识别；其他浏览器可保存到相册，再用微信扫一扫。",
          )
        } else {
          @bridge.value(
            "微信中长按识别；其他浏览器可保存到相册，再用微信扫一扫。二维码有效至" +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_group, "validUntil"), () => {
                @bridge.value("11月16日")
              }),
            ) +
            "前。",
          )
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("save-claim-code")]),
        "textContent",
        if @bridge.truth(v_community) {
          @bridge.value("保存公众号二维码")
        } else {
          @bridge.value("下载群二维码")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("claim-code-image")]),
        "alt",
        if @bridge.truth(v_community) {
          @bridge.value(
            "能源谷创未来生态街区社区公众号二维码",
          )
        } else {
          @bridge.value(
            "能源谷“创未来”生态街区欢迎群二维码",
          )
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("save-claim-code")]),
        "download",
        if @bridge.truth(v_community) {
          @bridge.value("未来社区-开奖通知二维码.png")
        } else {
          @bridge.value("未来社区-领奖群二维码.jpg")
        },
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_group, "expired"))),
        ) {
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("claim-code-image")]),
          "src",
          @bridge.get(v_group, "src"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("save-claim-code")]),
          "href",
          @bridge.get(v_group, "src"),
        )
        |> ignore
      }
      @bridge.call(v_dialog.val, "showModal", []) |> ignore
      @bridge.invoke(v_fit_dialog, []) |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("close-claim")]),
        "focus",
        [],
      )
      |> ignore
      @bridge.missing
    })
    v__dollar.val = @bridge.value((v_id : @bridge.V) => {
      @bridge.call(@bridge.global("document"), "getElementById", [v_id])
    })
    v_dialog.val = @bridge.invoke(v__dollar.val, [@bridge.value("claim-dialog")])
    v_return_to.val = @bridge.missing
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("close-claim")]),
      "onclick",
      @bridge.value(() => @bridge.call(v_dialog.val, "close", [])),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("claim-done")]),
      "onclick",
      @bridge.value(() => {
        ({
          v_return_to.val = @bridge.null_value
          v_return_to.val
        })
        |> ignore
        @bridge.call(v_dialog.val, "close", []) |> ignore
        @bridge.invoke(v_on_done, []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(v_dialog.val, "addEventListener", [
      @bridge.value("close"),
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_return_to.val, "isConnected"), () => {
              @bridge.get(
                @bridge.call(v_return_to.val, "getClientRects", []),
                "length",
              )
            }),
          ) {
          @bridge.call(v_return_to.val, "focus", [
            @bridge.object([("preventScroll", @bridge.value(true))]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    return @bridge.object([
      ("open", v_open.val),
      ("close", @bridge.value(() => @bridge.call(v_dialog.val, "close", []))),
    ])
  })
  v_event_ids.val = @bridge.construct(@bridge.global("Set"), [
    @bridge.list([
      @bridge.value("banxing-coffee-20261106"),
      @bridge.value("coffee-mobile-qa-20261107"),
      @bridge.value("creative-http-fixture"),
    ]),
  ])
  @bridge.object([
    ("claimGroup", v_claim_group.val),
    ("coffeeClaim", v_coffee_claim.val),
  ])
}
