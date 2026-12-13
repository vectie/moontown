///|
/// src/ui/rabbita-town/public-world.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_release : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reference_signature_input : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sha256 : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_public_world : Ref[@bridge.V] = Ref(@bridge.missing)
  v_reference_signature_input.val = @bridge.value(() => {
    return @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.list([
        @bridge.get(@bridge.global("globalThis"), "__wenyuReferenceLabels"),
        @bridge.get(@bridge.global("globalThis"), "__wenyuReferenceBuildings"),
        @bridge.get(@bridge.global("globalThis"), "__wenyuReferenceRoadGraph"),
        @bridge.get(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersections",
        ),
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraph",
        ),
        @bridge.get(@bridge.global("globalThis"), "__wenyuTownModulesJson"),
      ]),
    ])
  })
  v_sha256.val = @bridge.value((v_bytes : @bridge.V) => {
    @bridge.promise(() => {
      let v_hash : @bridge.V = @bridge.checked_construct(
        @bridge.global("Uint8Array"),
        [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(@bridge.global("crypto"), "subtle"),
              "digest",
              [@bridge.value("SHA-256"), v_bytes],
            ),
          ),
        ],
      )
      return @bridge.checked_call(
        @bridge.checked_call(@bridge.global("Array"), "from", [
          v_hash,
          @bridge.value((v_b : @bridge.V) => {
            @bridge.call(
              @bridge.call(v_b, "toString", [@bridge.value(16)]),
              "padStart",
              [@bridge.value(2), @bridge.value("0")],
            )
          }),
        ]),
        "join",
        [@bridge.value("")],
      )
    })
  })
  v_load_public_world.val = @bridge.value((v_references : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_release.val)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.global("globalThis"), "crypto"),
                    "subtle",
                  ),
                ),
              )
            }),
            () => {
              @bridge.checked_call(
                @bridge.checked_construct(@bridge.global("URLSearchParams"), [
                  @bridge.get(@bridge.global("location"), "search"),
                ]),
                "has",
                [@bridge.value("seed")],
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      let v_controller : @bridge.V = @bridge.checked_construct(
        @bridge.global("AbortController"),
        [],
      )
      let v_timeout : @bridge.V = @bridge.checked_invoke(
        @bridge.global("setTimeout"),
        [
          @bridge.value(() => @bridge.call(v_controller, "abort", [])),
          @bridge.value(8000),
        ],
      )
      {
        defer @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timeout])
          |> ignore
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.checked_construct(@bridge.global("URL"), [
                  @bridge.get(v_release.val, "file"),
                  @bridge.get(@bridge.get(bindings, "meta"), "url"),
                ]),
                @bridge.object([("signal", @bridge.get(v_controller, "signal"))]),
              ]),
            )
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
              ) {
              return Some(@bridge.missing)
            }
            let v_bytes : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "arrayBuffer", []),
            )
            @bridge.resolve(v_references) |> ignore
            let group_1084 : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "all", [
                @bridge.list([
                  @bridge.checked_invoke(v_sha256.val, [v_bytes]),
                  @bridge.checked_invoke(v_sha256.val, [
                    @bridge.checked_call(
                      @bridge.checked_construct(@bridge.global("TextEncoder"), []),
                      "encode",
                      [
                        @bridge.checked_invoke(
                          v_reference_signature_input.val,
                          [],
                        ),
                      ],
                    ),
                  ]),
                ]),
              ]),
            )
            let v_asset : @bridge.V = @bridge.get(group_1084, "0")
            let v_inputs : @bridge.V = @bridge.get(group_1084, "1")
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(v_asset, @bridge.get(v_release.val, "digest")),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        v_inputs,
                        @bridge.get(v_release.val, "inputs"),
                      ),
                    )
                  },
                ),
              ) {
              let v_stream : Ref[@bridge.V] = Ref(@bridge.missing)
              v_stream.val = @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_construct(@bridge.global("Blob"), [
                    @bridge.list([v_bytes]),
                  ]),
                  "stream",
                  [],
                ),
                "pipeThrough",
                [
                  @bridge.checked_construct(
                    @bridge.global("DecompressionStream"),
                    [@bridge.value("gzip")],
                  ),
                ],
              )
              @bridge.put(
                @bridge.global("globalThis"),
                "__townBaselineInput",
                @bridge.object([
                  ("digest", v_asset),
                  (
                    "rows",
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_construct(@bridge.global("Response"), [
                          v_stream.val,
                        ]),
                        "json",
                        [],
                      ),
                    ),
                  ),
                ]),
              )
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      @bridge.missing
    })
  })
  let link = @bridge.value("__MOONTOWN_WORLD_ASSET_V1__")
  v_release.val = if @bridge.kind(link) == "object" {
    link
  } else {
    @bridge.null_value
  }
  @bridge.object([
    ("referenceSignatureInput", v_reference_signature_input.val),
    ("loadPublicWorld", v_load_public_world.val),
  ])
}
