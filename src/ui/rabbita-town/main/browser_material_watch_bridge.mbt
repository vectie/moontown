///|
// Keep the legacy five-argument bridge untouched for cadence watches.
fn submit_local_material_request_json(
  title : String,
  prompt : String,
  target_book_id : String,
  cadence_ticks : String,
  quality_threshold : String,
  material_sources : String,
  material_acceptance : String,
  material_next_action : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_title : @bridge.V,
      v_prompt : @bridge.V,
      v_target_book_id : @bridge.V,
      v_cadence_ticks : @bridge.V,
      v_quality_threshold : @bridge.V,
      v_sources : @bridge.V,
      v_acceptance : @bridge.V,
      v_next_action : @bridge.V,
    ) => {
      @bridge.promise(() => {
        match
          @bridge.attempt_async(() => {
            let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value("./api/operator-requests"),
                @bridge.object([
                  ("method", @bridge.value("POST")),
                  (
                    "headers",
                    @bridge.object([
                      ("Content-Type", @bridge.value("application/json")),
                    ]),
                  ),
                  (
                    "body",
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      @bridge.object([
                        ("title", v_title),
                        ("prompt", v_prompt),
                        ("target_book_id", v_target_book_id),
                        ("cadence_ticks", v_cadence_ticks),
                        ("quality_threshold", v_quality_threshold),
                        ("watch_mode", @bridge.value("local-material")),
                        ("material_sources", v_sources),
                        ("material_acceptance", v_acceptance),
                        ("material_next_action", v_next_action),
                      ]),
                    ]),
                  ),
                ]),
              ]),
            )
            v_text.val = @bridge.resolve(
              @bridge.checked_call(v_response, "text", []),
            )
            if @bridge.truth(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownRefreshRuntimeSnapshots",
                ),
              ) {
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(@bridge.global("Promise"), "resolve", []),
                  "then",
                  [
                    @bridge.value(() => {
                      @bridge.call(
                        @bridge.global("globalThis"),
                        "__moontownRefreshRuntimeSnapshots",
                        [],
                      )
                    }),
                  ],
                ),
                "catch",
                [@bridge.value(() => @bridge.missing)],
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
              ) {
              match
                @bridge.attempt(() => {
                  let v_parsed : @bridge.V = @bridge.call(
                    @bridge.global("JSON"),
                    "parse",
                    [v_text.val],
                  )
                  return Some(
                    @bridge.call(@bridge.global("JSON"), "stringify", [
                      @bridge.object([
                        ("ok", @bridge.value(false)),
                        (
                          "error",
                          @bridge.alternative(@bridge.get(v_parsed, "error"), () => {
                            v_text.val
                          }),
                        ),
                      ]),
                    ]),
                  )
                }) {
                Ok(Some(result)) => return Some(result)
                Ok(None) => ()
                Err(_) =>
                  return Some(
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      @bridge.object([
                        ("ok", @bridge.value(false)),
                        (
                          "error",
                          @bridge.alternative(v_text.val, () => {
                            @bridge.get(v_response, "statusText")
                          }),
                        ),
                      ]),
                    ]),
                  )
              }
            }
            return Some(v_text.val)
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("ok", @bridge.value(false)),
                (
                  "error",
                  @bridge.checked_invoke(@bridge.global("String"), [v_error]),
                ),
              ]),
            ])
          }
        }
        @bridge.missing
      })
    }),
    [
      @bridge.value(title),
      @bridge.value(prompt),
      @bridge.value(target_book_id),
      @bridge.value(cadence_ticks),
      @bridge.value(quality_threshold),
      @bridge.value(material_sources),
      @bridge.value(material_acceptance),
      @bridge.value(material_next_action),
    ],
  ).cast()
}
