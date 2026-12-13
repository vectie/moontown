///|
/// A return link identifies a public place. Neither the work nor its owner is
/// carried in the link. The creative service resolves both on demand.
fn street_return_motion() -> PlayerMotion? {
  guard current_browser_query_param("place") == "cafe" &&
    initial_street_living_room() else {
    return None
  }
  town_landmarks_init()
  guard street_courtyard_point("cafe") is Some(p) else { return None }
  Some({
    from_x: p.0,
    from_y: p.1,
    to_x: p.0,
    to_y: p.1,
    started_seconds: 0.0,
    path: [p],
  })
}

///|
fn street_cafe_scope() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      let v_p : @bridge.V = @bridge.construct(
        @bridge.global("URLSearchParams"),
        [
          @bridge.alternative(
            @bridge.get(
              @bridge.get(@bridge.global("globalThis"), "location"),
              "search",
            ),
            () => @bridge.value(""),
          ),
        ],
      )
      return @bridge.call(
        @bridge.call(
          @bridge.list([@bridge.value("venue"), @bridge.value("series")]),
          "flatMap",
          [
            @bridge.value((v_k : @bridge.V) => {
              @bridge.call(@bridge.call(v_p, "getAll", [v_k]), "map", [
                @bridge.value((v_v : @bridge.V) => {
                  @bridge.add(
                    @bridge.add(
                      @bridge.add(@bridge.value("&"), v_k),
                      @bridge.value("="),
                    ),
                    @bridge.invoke(@bridge.global("encodeURIComponent"), [v_v]),
                  )
                }),
              ])
            }),
          ],
        ),
        "join",
        [@bridge.value("")],
      )
    }),
    [],
  ).cast()
}

///|
fn street_cafe_source() -> String {
  "./coffee-contest.html?source=street-cafe" + street_cafe_scope()
}

///|
fn render_street_cafe() -> @rabbita.Html {
  let source = street_cafe_source()
  @html.dialog(
    id="street-shop",
    class="street-shop",
    closedby="any",
    attrs=@html.Attrs::build().aria_labelledby("street-shop-title"),
    [
      header(class="nh-header", [
        h2(id="street-shop-title", town_ui_label("coffee", "咖啡亭")),
        button(
          type_="button",
          class="town-ui-icon-button",
          title="回到街区",
          id="street-shop-close",
          attrs=@html.Attrs::build().aria_label("回到街区"),
          town_ui_icon("close"),
        ),
      ]),
      p(
        id="street-shop-topic",
        attrs=@html.Attrs::build().role("status"),
        "正在查看活动…",
      ),
      div(id="street-shop-art", hidden=true, no_children()),
      div(class="nh-actions", [
        a(
          id="street-shop-entry",
          class="nh-button nh-button-primary",
          href=source,
          "查看活动",
        ),
        a(class="nh-button", href=source + "&wall=mine#gallery", "我的作品"),
      ]),
    ],
  )
}

///|
/// The sheet owns its public subscription. Walking by never starts a request.
fn street_cafe_open() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_sheet : @bridge.V = @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "getElementById",
          [@bridge.value("street-shop")],
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_sheet)), () => {
              @bridge.get(v_sheet, "open")
            }),
          ) {
          return @bridge.missing
        }
        let v_topic : @bridge.V = @bridge.call(v_sheet, "querySelector", [
          @bridge.value("#street-shop-topic"),
        ])
        let v_link : @bridge.V = @bridge.call(v_sheet, "querySelector", [
          @bridge.value("#street-shop-entry"),
        ])
        @bridge.put(
          v_topic,
          "textContent",
          @bridge.value("正在查看活动…"),
        )
        |> ignore
        @bridge.put(v_link, "hidden", @bridge.value(true)) |> ignore
        @bridge.put(
          @bridge.call(v_sheet, "querySelector", [
            @bridge.value("a[href*=\"wall=mine\"]"),
          ]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.call(v_sheet, "querySelector", [
            @bridge.value("#street-shop-close"),
          ]),
          "onclick",
          @bridge.value(() => @bridge.call(v_sheet, "close", [])),
        )
        |> ignore
        @bridge.call(v_sheet, "showModal", []) |> ignore
        @bridge.call(
          @bridge.call(
            @bridge.invoke(@bridge.global("__moonTownLoadCoffee"), []),
            "then",
            [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_492 : @bridge.V = arg_0
                let v_connect_shop : @bridge.V = @bridge.get(
                  group_492, "connectShop",
                )
                if @bridge.truth(
                    @bridge.and_then(@bridge.get(v_sheet, "open"), () => {
                      @bridge.get(v_sheet, "isConnected")
                    }),
                  ) {
                  @bridge.invoke(v_connect_shop, [v_sheet]) |> ignore
                }
                @bridge.missing
              }),
            ],
          ),
          "catch",
          [
            @bridge.value(() => {
              @bridge.put(
                v_topic,
                "textContent",
                @bridge.value("活动暂未连接，请关闭后重试"),
              )
              |> ignore
              @bridge.missing
            }),
          ],
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}
