///|
/// scripts/prepare-coffee-week04-awards.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let group_108 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value(
      "/Users/kq/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright",
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_108, "chromium")
  let v_fs : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:fs/promises"),
  ])
  let v_path : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:path"),
  ])
  @bridge.call(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.promise(() => {
          let group_301 : @bridge.V = @bridge.resolve(
            @bridge.invoke(@bridge.get(bindings, "load"), [
              @bridge.add(
                @bridge.value("file://"),
                @bridge.checked_call(v_path, "resolve", [
                  @bridge.value("src/ui/coffee-display/display-awards.js"),
                ]),
              ),
            ]),
          )
          let v_award_groups : @bridge.V = @bridge.get(group_301, "awardGroups")
          let v_browser : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_chromium, "launch", []),
          )
          let v_page : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_browser, "newPage", [
              @bridge.object([
                (
                  "viewport",
                  @bridge.object([
                    ("width", @bridge.value(1440)),
                    ("height", @bridge.value(740)),
                  ]),
                ),
                ("deviceScaleFactor", @bridge.value(1)),
              ]),
            ]),
          )
          let v_cards : @bridge.V = @bridge.resolve(
            @bridge.checked_call(@bridge.global("Promise"), "all", [
              @bridge.checked_call(
                @bridge.checked_call(v_award_groups, "filter", [
                  @bridge.value((v_g : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_g, "issue"), @bridge.value(4)),
                    )
                  }),
                ]),
                "flatMap",
                [
                  @bridge.value((v_g : @bridge.V) => {
                    @bridge.call(@bridge.get(v_g, "works"), "map", [
                      @bridge.value((v_w : @bridge.V) => {
                        @bridge.promise(() => {
                          let v_image : @bridge.V = @bridge.checked_call(
                            @bridge.resolve(
                              @bridge.checked_call(v_fs, "readFile", [
                                @bridge.add(
                                  @bridge.value("src/ui/coffee-display/"),
                                  @bridge.get(v_w, "thumb"),
                                ),
                              ]),
                            ),
                            "toString",
                            [@bridge.value("base64")],
                          )
                          return @bridge.value(
                            "<article><img src=\"data:image/webp;base64," +
                            @bridge.text(v_image) +
                            "\"><p>" +
                            @bridge.text(@bridge.get(v_g, "rank")) +
                            " · " +
                            @bridge.text(@bridge.get(v_w, "title")) +
                            " <small>" +
                            @bridge.text(@bridge.get(v_w, "author")) +
                            "</small></p></article>",
                          )
                        })
                      }),
                    ])
                  }),
                ],
              ),
            ]),
          )
          @bridge.resolve(
            @bridge.checked_call(v_page, "setContent", [
              @bridge.value(
                "<style>body{margin:0;padding:24px;background:#f6f2e9;color:#242424;font:18px sans-serif}main{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}img{width:100%;aspect-ratio:1672/941;object-fit:cover}article{background:#fff;padding:10px}p{margin:12px 0}small{float:right;color:#666}</style><h2>第四期 · 把冬天泡开</h2><main>" +
                @bridge.text(
                  @bridge.checked_call(v_cards, "join", [@bridge.value("")]),
                ) +
                "</main>",
              ),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_page, "screenshot", [
              @bridge.object([
                (
                  "path",
                  @bridge.value(
                    "output/coffee-quality-20261207/fourth-awards-preview.png",
                  ),
                ),
                ("fullPage", @bridge.value(true)),
              ]),
            ]),
          )
          |> ignore
          @bridge.resolve(@bridge.checked_call(v_browser, "close", []))
          |> ignore
          @bridge.missing
        })
      }),
      [],
    ),
    "catch",
    [
      @bridge.value((v_e : @bridge.V) => {
        @bridge.call(@bridge.global("console"), "error", [v_e]) |> ignore
        @bridge.put(@bridge.global("process"), "exitCode", @bridge.value(1))
        |> ignore
        @bridge.missing
      }),
    ],
  )
  |> ignore
  @bridge.object([])
}
