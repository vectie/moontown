///|
/// src/ui/rabbita-town/styles/energy-valley-life-hud.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_css_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
    @bridge.value("./energy-valley-life-hud.css"),
    @bridge.get(@bridge.get(bindings, "meta"), "url"),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "MoonTown HUD keeps its own palette and town-state disclosure",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_css : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            v_css_url,
            @bridge.value("utf8"),
          ]),
        )
        let v_marker : @bridge.V = @bridge.value(
          "/* Final MoonTown responsive authority",
        )
        let v_authority_start : @bridge.V = @bridge.checked_call(
          v_css,
          "indexOf",
          [v_marker],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "notEqual", [
          v_authority_start,
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              v_authority_start,
              @bridge.checked_call(v_css, "indexOf", [
                @bridge.value("/* MoonTown progressive disclosure"),
              ]),
              ">",
            ),
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("--town-panel: #27362d;"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\.town-topbar-town-state"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "\\.town-topbar-leading,\\n\\.town-topbar-trailing \\{\\n\\s*min-height: 54px;\\n\\s*display: flex;\\n\\s*align-items: center;",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "\\.town-tool-dock \\{[\\s\\S]*?display: flex;\\n\\s*align-items: center;",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("--town-gold: #f2c94c;"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\.town-graduated \\.moonclaw-pet,"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Contemporary civic HUD|#dceff3|--town-cyan"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("top: calc\\(188px|left: calc\\(min\\(340px"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "final mobile HUD authority keeps portrait and landscape lanes clear",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_css : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            v_css_url,
            @bridge.value("utf8"),
          ]),
        )
        let v_authority : @bridge.V = @bridge.checked_call(v_css, "slice", [
          @bridge.checked_call(v_css, "indexOf", [
            @bridge.value("/* Final MoonTown responsive authority"),
          ]),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_authority,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("@media \\(max-width: 680px\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_authority,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "@media \\(orientation: landscape\\) and \\(max-height: 430px\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_authority, "matchAll", [
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value(
                        "\\.town-graduated \\.town-quest-wrap,\\n\\s*\\.town-graduated \\.quest-tracker-done \\{\\n\\s*display: none !important;",
                      ),
                      @bridge.value("g"),
                    ]),
                  ]),
                ]),
              ]),
            ),
            "length",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_authority, "matchAll", [
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("transform: translateX\\(-50%\\);"),
                      @bridge.value("g"),
                    ]),
                  ]),
                ]),
              ]),
            ),
            "length",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_authority, "matchAll", [
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value(
                        "bottom: calc\\(100px \\+ var\\(--town-safe-bottom\\)\\);",
                      ),
                      @bridge.value("g"),
                    ]),
                  ]),
                ]),
              ]),
            ),
            "length",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_authority, "matchAll", [
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value(
                        "\\.town-actions\\.town-utility-disclosure \\{\\n\\s*position: absolute;\\n\\s*top: auto;",
                      ),
                      @bridge.value("g"),
                    ]),
                  ]),
                ]),
              ]),
            ),
            "length",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_authority,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("min-width: 48px;\\n\\s*min-height: 48px;"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_authority,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              ":has\\(\\.town-dock-more\\[open\\]\\) \\.town-player-wrap,[\\s\\S]*?visibility: hidden;\\n\\s*pointer-events: none;",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_authority,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("top: calc\\(188px"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
