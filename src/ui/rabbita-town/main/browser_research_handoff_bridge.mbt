///|
fn moontown_product_api_path(route : String) -> String {
  @bridge.invoke(
    @bridge.value((v_route : @bridge.V) => {
      let v_pathname : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_clean : @bridge.V = @bridge.call(
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(v_route, () => @bridge.value("")),
        ]),
        "replace",
        [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^\\/+"),
            @bridge.value(""),
          ]),
          @bridge.value(""),
        ],
      )
      let v_prefix : @bridge.V = @bridge.value("/pack-apps/moontown/")
      v_pathname.val = @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "location"),
            "pathname",
          ),
          () => @bridge.value("/"),
        ),
      ])
      return if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_pathname.val, v_prefix)),
            () => @bridge.call(v_pathname.val, "startsWith", [v_prefix]),
          ),
        ) {
        @bridge.value(
          "" + @bridge.text(v_prefix) + "" + @bridge.text(v_clean) + "",
        )
      } else {
        @bridge.value("/" + @bridge.text(v_clean) + "")
      }
    }),
    [@bridge.value(route)],
  ).cast()
}

///|
fn inspect_research_handoff_json(
  endpoint : String,
  handoff_url : String,
  handoff_contract : String,
  handoff_id : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_endpoint : @bridge.V,
      v_handoff_url : @bridge.V,
      v_handoff_contract : @bridge.V,
      v_handoff_id : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_requested_url : @bridge.V = @bridge.checked_invoke(
          @bridge.global("String"),
          [@bridge.alternative(v_handoff_url, () => @bridge.value(""))],
        )
        match
          @bridge.attempt_async(() => {
            let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.checked_invoke(@bridge.global("String"), [
                  @bridge.alternative(v_endpoint, () => @bridge.value("")),
                ]),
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
                        (
                          "contract_version",
                          @bridge.value(
                            "moontown.research-handoff-inspection.request.v1",
                          ),
                        ),
                        ("handoff_url", v_requested_url),
                        ("expected_contract", v_handoff_contract),
                        ("expected_handoff_id", v_handoff_id),
                      ]),
                    ]),
                  ),
                ]),
              ]),
            )
            v_text.val = @bridge.resolve(
              @bridge.checked_call(v_response, "text", []),
            )
            if @bridge.truth(v_text.val) {
              return Some(v_text.val)
            }
            return Some(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  (
                    "contract_version",
                    @bridge.value(
                      "moontown.research-handoff-inspection.reply.v1",
                    ),
                  ),
                  ("ok", @bridge.value(false)),
                  ("requested_url", v_requested_url),
                  ("upstream_status", @bridge.value(0)),
                  ("handoff", @bridge.null_value),
                  (
                    "error",
                    @bridge.value(
                      "MoonTown inspection returned an empty HTTP " +
                      @bridge.text(@bridge.get(v_response, "status")) +
                      " response.",
                    ),
                  ),
                ]),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                (
                  "contract_version",
                  @bridge.value("moontown.research-handoff-inspection.reply.v1"),
                ),
                ("ok", @bridge.value(false)),
                ("requested_url", v_requested_url),
                ("upstream_status", @bridge.value(0)),
                ("handoff", @bridge.null_value),
                (
                  "error",
                  @bridge.value(
                    "MoonTown could not inspect the typed handoff: " +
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
    [
      @bridge.value(endpoint),
      @bridge.value(handoff_url),
      @bridge.value(handoff_contract),
      @bridge.value(handoff_id),
    ],
  ).cast()
}

///|
async fn wait_research_handoff_inspection(
  promise : @js.Promise[@js.Value],
) -> String noraise {
  promise.wait().cast() catch {
    _ =>
      "{\"contract_version\":\"moontown.research-handoff-inspection.reply.v1\",\"ok\":false,\"requested_url\":\"\",\"upstream_status\":0,\"handoff\":null,\"error\":\"MoonTown inspection failed before a response was available.\"}"
  }
}

///|
fn execute_research_handoff_json(
  endpoint : String,
  action : String,
  handoff_url : String,
  handoff_contract : String,
  handoff_id : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_endpoint : @bridge.V,
      v_action : @bridge.V,
      v_handoff_url : @bridge.V,
      v_handoff_contract : @bridge.V,
      v_handoff_id : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_requested_action : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_action, @bridge.value("reconcile"))),
          ) {
          @bridge.value("reconcile")
        } else {
          @bridge.value("start")
        }
        let v_requested_url : @bridge.V = @bridge.checked_invoke(
          @bridge.global("String"),
          [@bridge.alternative(v_handoff_url, () => @bridge.value(""))],
        )
        match
          @bridge.attempt_async(() => {
            let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.checked_invoke(@bridge.global("String"), [
                  @bridge.alternative(v_endpoint, () => @bridge.value("")),
                ]),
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
                        (
                          "contract_version",
                          @bridge.value(
                            "moontown.research-handoff-" +
                            @bridge.text(v_requested_action) +
                            ".request.v1",
                          ),
                        ),
                        ("handoff_url", v_requested_url),
                        ("expected_contract", v_handoff_contract),
                        ("expected_handoff_id", v_handoff_id),
                      ]),
                    ]),
                  ),
                ]),
              ]),
            )
            v_text.val = @bridge.resolve(
              @bridge.checked_call(v_response, "text", []),
            )
            if @bridge.truth(v_text.val) {
              return Some(v_text.val)
            }
            return Some(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  (
                    "contract_version",
                    @bridge.value(
                      "moontown.research-handoff-execution.reply.v1",
                    ),
                  ),
                  ("ok", @bridge.value(false)),
                  ("action", v_requested_action),
                  ("requested_url", v_requested_url),
                  (
                    "handoff_id",
                    @bridge.checked_invoke(@bridge.global("String"), [
                      @bridge.alternative(v_handoff_id, () => @bridge.value("")),
                    ]),
                  ),
                  ("execution_status", @bridge.value("blocked")),
                  ("review_status", @bridge.value("blocked")),
                  ("callback_status", @bridge.value("not-attempted")),
                  ("callback_http_status", @bridge.value(0)),
                  ("package", @bridge.null_value),
                  (
                    "error",
                    @bridge.value(
                      "MoonTown execution returned an empty HTTP " +
                      @bridge.text(@bridge.get(v_response, "status")) +
                      " response.",
                    ),
                  ),
                ]),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                (
                  "contract_version",
                  @bridge.value("moontown.research-handoff-execution.reply.v1"),
                ),
                ("ok", @bridge.value(false)),
                ("action", v_requested_action),
                ("requested_url", v_requested_url),
                (
                  "handoff_id",
                  @bridge.checked_invoke(@bridge.global("String"), [
                    @bridge.alternative(v_handoff_id, () => @bridge.value("")),
                  ]),
                ),
                ("execution_status", @bridge.value("blocked")),
                ("review_status", @bridge.value("blocked")),
                ("callback_status", @bridge.value("pending-reconcile")),
                ("callback_http_status", @bridge.value(0)),
                ("package", @bridge.null_value),
                (
                  "error",
                  @bridge.value(
                    "MoonTown could not settle the durable handoff: " +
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
    [
      @bridge.value(endpoint),
      @bridge.value(action),
      @bridge.value(handoff_url),
      @bridge.value(handoff_contract),
      @bridge.value(handoff_id),
    ],
  ).cast()
}

///|
async fn wait_research_handoff_execution(
  promise : @js.Promise[@js.Value],
) -> String noraise {
  promise.wait().cast() catch {
    _ =>
      "{\"contract_version\":\"moontown.research-handoff-execution.reply.v1\",\"ok\":false,\"action\":\"start\",\"requested_url\":\"\",\"handoff_id\":\"\",\"execution_status\":\"blocked\",\"review_status\":\"blocked\",\"callback_status\":\"pending-reconcile\",\"callback_http_status\":0,\"package\":null,\"error\":\"MoonTown execution ended before a response was available.\"}"
  }
}
