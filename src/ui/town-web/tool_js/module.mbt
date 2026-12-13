///|
/// assets/templates/books/app-tool-book/app/tool.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_output : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspect_manifest : Ref[@bridge.V] = Ref(@bridge.missing)
  v_inspect_manifest.val = @bridge.value(() => {
    @bridge.promise(() => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_output.val))) {
        return @bridge.missing
      }
      @bridge.put(
        v_output.val,
        "textContent",
        @bridge.value(
          "Tool manifest is owned by this MoonBook. MoonClaw should replace this placeholder with domain-specific logic after accepted data exists.",
        ),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_output.val = @bridge.call(@bridge.global("document"), "getElementById", [
    @bridge.value("tool-output"),
  ])
  let v_button : @bridge.V = @bridge.call(
    @bridge.global("document"),
    "getElementById",
    [@bridge.value("refresh-tool")],
  )
  if @bridge.truth(v_button) {
    @bridge.call(v_button, "addEventListener", [
      @bridge.value("click"),
      v_inspect_manifest.val,
    ])
    |> ignore
  }
  @bridge.object([])
}
