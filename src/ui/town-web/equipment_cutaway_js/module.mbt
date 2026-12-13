///|
/// src/ui/landmark-studio/web/equipment-cutaway.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let load = (id : @bridge.V) => {
    let key = @bridge.text(id)
    // Only these fixed module names may reach the dynamic import binding.
    let family = match key {
      "ST-01" => "st"
      "DP-02" | "ET-04" | "IM-09" => "vacuum"
      "LI-03" | "IN-05" | "TE-06" => "optics"
      "WC-07" | "CT-08" | "CP-10" => "wet"
      "PK-11" => "package"
      "FT-12" => "test-cell"
      _ => {
        let error = @bridge.construct(@bridge.global("RangeError"), [
          @bridge.value("Unknown equipment ID: " + key),
        ])
        return @bridge.call(@bridge.global("Promise"), "reject", [error])
      }
    }
    let loaded = @bridge.invoke(@equipment_support.required(bindings, "load"), [
      @bridge.value("./equipment-cutaway-" + family + ".js"),
    ])
    @bridge.call(loaded, "then", [
      @bridge.value((module_ : @bridge.V) => {
        @bridge.call(module_, "buildCutaway", [id])
      }),
    ])
  }
  @bridge.object([("loadCutaway", @bridge.value(load))])
}
