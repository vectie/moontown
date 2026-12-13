///|
fn submit_operator_request_json(
  title : String,
  prompt : String,
  target_book_id : String,
  cadence_ticks : String,
  quality_threshold : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_title : @bridge.V,
      v_prompt : @bridge.V,
      v_target_book_id : @bridge.V,
      v_cadence_ticks : @bridge.V,
      v_quality_threshold : @bridge.V,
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
    ],
  ).cast()
}

///|
fn submit_book_template_request_json(
  title : String,
  book_id : String,
  purpose : String,
  websites : String,
  cadence_ticks : String,
  analysis_method : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_title : @bridge.V,
      v_book_id : @bridge.V,
      v_purpose : @bridge.V,
      v_websites : @bridge.V,
      v_cadence_ticks : @bridge.V,
      v_analysis_method : @bridge.V,
    ) => {
      @bridge.promise(() => {
        match
          @bridge.attempt_async(() => {
            let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value("./api/book-template-requests"),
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
                        ("template_id", @bridge.value("pdf-evidence-watch")),
                        ("title", v_title),
                        ("book_id", v_book_id),
                        ("purpose", v_purpose),
                        ("websites", v_websites),
                        ("cadence_ticks", v_cadence_ticks),
                        ("analysis_method", v_analysis_method),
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
      @bridge.value(book_id),
      @bridge.value(purpose),
      @bridge.value(websites),
      @bridge.value(cadence_ticks),
      @bridge.value(analysis_method),
    ],
  ).cast()
}

///|
fn browser_moonclaw_guide_session_id() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      let v_key : @bridge.V = @bridge.value(
        "moontown.moonclaw-guide.session.v1",
      )
      match
        @bridge.attempt(() => {
          let v_random : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_existing : @bridge.V = @bridge.alternative(
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "getItem",
              [v_key],
            ),
            () => @bridge.value(""),
          )
          if @bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^[A-Za-z0-9_-]{1,80}$"),
                  @bridge.value(""),
                ]),
                "test",
                [v_existing],
              ),
            ) {
            return Some(v_existing)
          }
          v_random.val = @bridge.alternative(
            @bridge.method_if(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "crypto"),
                "randomUUID",
                [],
              ),
              "replaceAll",
              [@bridge.value("-"), @bridge.value("")],
            ),
            () => {
              @bridge.value(
                "" +
                @bridge.text(@bridge.call(@bridge.global("Date"), "now", [])) +
                "" +
                @bridge.text(
                  @bridge.call(
                    @bridge.call(
                      @bridge.call(@bridge.global("Math"), "random", []),
                      "toString",
                      [@bridge.value(16)],
                    ),
                    "slice",
                    [@bridge.value(2)],
                  ),
                ) +
                "",
              )
            },
          )
          let v_value : @bridge.V = @bridge.call(
            @bridge.value("browser-" + @bridge.text(v_random.val) + ""),
            "slice",
            [@bridge.value(0), @bridge.value(80)],
          )
          @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "localStorage"),
            "setItem",
            [v_key, v_value],
          )
          |> ignore
          return Some(v_value)
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("browser")
      }
      @bridge.missing
    }),
    [],
  ).cast()
}

///|
fn submit_moonclaw_guide_json(
  message : String,
  context : String,
  session_id : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_message : @bridge.V,
      v_context : @bridge.V,
      v_session_id : @bridge.V,
    ) => {
      @bridge.promise(() => {
        match
          @bridge.attempt_async(() => {
            let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value("./api/agent/chat"),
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
                        ("message", v_message),
                        ("context", v_context),
                        ("session_id", v_session_id),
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
                  @bridge.value(
                    "Moonclaw is unavailable: " +
                    @bridge.text(
                      @bridge.checked_invoke(@bridge.global("String"), [v_error]),
                    ) +
                    "",
                  ),
                ),
              ]),
            ])
          }
        }
        @bridge.missing
      })
    }),
    [@bridge.value(message), @bridge.value(context), @bridge.value(session_id)],
  ).cast()
}

///|
async fn wait_request_response_json(
  promise : @js.Promise[@js.Value],
) -> String noraise {
  promise.wait().cast() catch {
    _ =>
      "{\"ok\":false,\"error\":\"Request failed before a response was available.\"}"
  }
}
