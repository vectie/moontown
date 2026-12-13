///|
/// Technical context is available on demand, not part of the happy path.
/// Native details preserves keyboard access without a global expert-mode flag.
fn render_advanced_details(
  label : String,
  children : Array[@rabbita.Html],
  needs_attention~ : Bool = false,
  compact_label~ : String = "高级",
) -> @rabbita.Html {
  @html.details(class="town-advanced", open=needs_attention, [
    @html.summary(
      title=label,
      attrs=@html.Attrs::build().aria_label("Advanced · \{label}"),
      town_ui_label("sliders", compact_label),
    ),
    div(
      class="town-advanced-body",
      [
        if compact_label == "高级" {
          p(class="town-advanced-heading", label)
        } else {
          @html.nothing
        },
        ..children,
      ],
    ),
  ])
}

///|
/// Reveal invalid advanced input instead of hiding the way to fix it.
fn advanced_integer_needs_attention(value : String, max~ : Int32) -> Bool {
  let parsed = @string.parse_int(value.trim()) catch { _ => return true }
  parsed < 1 || parsed > max
}

///|
/// Optional Pack tools remain reachable before deferred bootstrap finishes.
fn open_advanced_pack_tools() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.call(
          @bridge.call(
            @bridge.call(@bridge.global("globalThis"), "__moonTownLoadPanel", []),
            "then",
            [
              @bridge.value((v_module : @bridge.V) => {
                @bridge.call(v_module, "installPackBridgePanel", []) |> ignore
                @bridge.method_if(
                  @bridge.call(@bridge.global("document"), "querySelector", [
                    @bridge.value("[data-pack-bridge-panel=\"launch\"]"),
                  ]),
                  "click",
                  [],
                )
                |> ignore
                @bridge.missing
              }),
            ],
          ),
          "catch",
          [
            @bridge.value(() => {
              let v_button : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "getElementById",
                [@bridge.value("town-pack-tools-open")],
              )
              if @bridge.truth(v_button) {
                @bridge.put(
                  v_button,
                  "textContent",
                  @bridge.value("扩展工具未载入 · 点击重试"),
                )
                |> ignore
              }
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
