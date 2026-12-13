///|
/// src/ui/rabbita-town/viewport.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_destination : @bridge.V = @bridge.construct(@bridge.global("URL"), [
    @bridge.value("./"),
    @bridge.get(@bridge.global("location"), "href"),
  ])
  @bridge.put(
    v_destination,
    "search",
    @bridge.get(@bridge.global("location"), "search"),
  )
  |> ignore
  @bridge.put(
    v_destination,
    "hash",
    @bridge.get(@bridge.global("location"), "hash"),
  )
  |> ignore
  @bridge.call(@bridge.global("location"), "replace", [
    @bridge.get(v_destination, "href"),
  ])
  |> ignore
  @bridge.object([])
}
