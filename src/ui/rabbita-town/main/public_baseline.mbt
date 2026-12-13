///|
fn building_public_baseline() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.and_then(
        @bridge.and_then(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(@bridge.global("process"))),
              @bridge.value("undefined"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.get(@bridge.global("process"), "versions"),
                      "node",
                    ),
                  ),
                ),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.value(
                @bridge.kind(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__townBakePublicBaseline",
                  ),
                ),
              ),
              @bridge.value("function"),
            ),
          )
        },
      )
    }),
    [],
  ).cast()
}

///|
fn publish_build_baseline_ffi(
  world : @energy_valley_contract.CompiledTownWorld,
  issues : FixedArray[@energy_valley_contract.ContractIssue],
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_world : @bridge.V, v_issues : @bridge.V) => {
        @bridge.call(@bridge.global("globalThis"), "__townBakePublicBaseline", [
          @bridge.object([("world", v_world), ("issues", v_issues)]),
        ])
      }),
      [@bridge.value(world), @bridge.value(issues)],
    ),
  )
}

///|
// Keep the MoonBit array API while the JavaScript boundary receives native JS arrays.
#cfg(target="js")
fn publish_build_baseline(
  world : @energy_valley_contract.CompiledTownWorld,
  issues : Array[@energy_valley_contract.ContractIssue],
) -> Unit {
  publish_build_baseline_ffi(world, FixedArray::from_array(issues[:]))
}

///|
fn packaged_public_world(
  seed : Int32,
) -> @energy_valley_contract.CompiledTownWorld? {
  @bridge.invoke(
    @bridge.value((v_seed : @bridge.V) => {
      let input = @bridge.global("__townBaselineInput")
      if @bridge.present(input) {
        @bridge.remove(@bridge.global("globalThis"), "__townBaselineInput")
        |> ignore
        // Substituted by the asset linker. Source previews use live compilation.
        let link = @bridge.value("__MOONTOWN_WORLD_SCHEMA_V1__")
        if @bridge.kind(link) == "object" &&
          @bridge.equal(@bridge.get(input, "digest"), @bridge.get(link, "0")) {
          @bridge.put(
            @bridge.global("globalThis"),
            "__townPublicBaseline",
            @bridge.unpack_world(
              @bridge.get(input, "rows"),
              @bridge.get(link, "1"),
            ),
          )
          |> ignore
        }
      }
      return if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__townPublicBaseline",
                  ),
                  "world",
                ),
                "layout_seed",
              ),
              v_seed,
            ),
          ),
        ) {
        @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "__townPublicBaseline"),
          "world",
        )
      } else {
        @bridge.missing
      }
    }),
    [@bridge.value(seed)],
  ).cast()
}

///|
fn packaged_public_world_issues_ffi() -> FixedArray[
  @energy_valley_contract.ContractIssue,
] {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.get(
        @bridge.get(@bridge.global("globalThis"), "__townPublicBaseline"),
        "issues",
      )
    }),
    [],
  ).cast()
}

///|
// Keep the MoonBit array API while the JavaScript boundary receives native JS arrays.
#cfg(target="js")
fn packaged_public_world_issues() -> Array[
  @energy_valley_contract.ContractIssue,
] {
  Array::from_fixed_array(packaged_public_world_issues_ffi())
}
