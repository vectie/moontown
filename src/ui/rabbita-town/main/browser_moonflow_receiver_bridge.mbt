///|
fn inspect_moonflow_receiver_json(
  run_id : String,
  handoff_token : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_run_id : @bridge.V, v_token : @bridge.V) => {
      @bridge.promise(() => {
        let v_run : @bridge.V = @bridge.checked_invoke(
          @bridge.global("String"),
          [@bridge.alternative(v_run_id, () => @bridge.value(""))],
        )
        let v_handoff : @bridge.V = @bridge.checked_invoke(
          @bridge.global("String"),
          [@bridge.alternative(v_token, () => @bridge.value(""))],
        )
        let v_reply : @bridge.V = @bridge.value((
          v_ok : @bridge.V,
          v_intake : @bridge.V,
          v_status : @bridge.V,
          v_error : @bridge.V,
        ) => {
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "contract_version",
                @bridge.value("moontown.moonflow-receiver-inspection.reply.v1"),
              ),
              ("ok", v_ok),
              ("requested_run_id", v_run),
              ("requested_handoff_token", v_handoff),
              ("intake", v_intake),
              ("status", v_status),
              ("error", v_error),
            ]),
          ])
        })
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^[A-Za-z0-9_.-]+$"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [v_run],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("^[0-9a-f]{64}$"),
                        @bridge.value(""),
                      ]),
                      "test",
                      [v_handoff],
                    ),
                  ),
                )
              },
            ),
          ) {
          return @bridge.checked_invoke(v_reply, [
            @bridge.value(false),
            @bridge.null_value,
            @bridge.null_value,
            @bridge.value("The MoonFlow run or handoff token is unsafe."),
          ])
        }
        let v_base : @bridge.V = @bridge.value(
          "/api/moonflow/runs/" +
          @bridge.text(v_run) +
          "/handoffs/" +
          @bridge.text(v_handoff) +
          "",
        )
        match
          @bridge.attempt_async(() => {
            let group_622 : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "all", [
                @bridge.list([
                  @bridge.checked_invoke(@bridge.global("fetch"), [
                    v_base,
                    @bridge.object([
                      (
                        "headers",
                        @bridge.object([
                          ("Accept", @bridge.value("application/json")),
                        ]),
                      ),
                    ]),
                  ]),
                  @bridge.checked_invoke(@bridge.global("fetch"), [
                    @bridge.value("" + @bridge.text(v_base) + "/status"),
                    @bridge.object([
                      (
                        "headers",
                        @bridge.object([
                          ("Accept", @bridge.value("application/json")),
                        ]),
                      ),
                    ]),
                  ]),
                ]),
              ]),
            )
            let v_intake_response : @bridge.V = @bridge.get(group_622, "0")
            let v_status_response : @bridge.V = @bridge.get(group_622, "1")
            let group_835 : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "all", [
                @bridge.list([
                  @bridge.checked_call(v_intake_response, "text", []),
                  @bridge.checked_call(v_status_response, "text", []),
                ]),
              ]),
            )
            let v_intake_text : @bridge.V = @bridge.get(group_835, "0")
            let v_status_text : @bridge.V = @bridge.get(group_835, "1")
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_intake_response, "ok")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_status_response, "ok")),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.checked_invoke(v_reply, [
                  @bridge.value(false),
                  @bridge.null_value,
                  @bridge.null_value,
                  @bridge.value(
                    "MoonFlow receiver intake/status returned HTTP " +
                    @bridge.text(@bridge.get(v_intake_response, "status")) +
                    "/" +
                    @bridge.text(@bridge.get(v_status_response, "status")) +
                    ".",
                  ),
                ]),
              )
            }
            return Some(
              @bridge.checked_invoke(v_reply, [
                @bridge.value(true),
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  v_intake_text,
                ]),
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  v_status_text,
                ]),
                @bridge.value(""),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.checked_invoke(v_reply, [
              @bridge.value(false),
              @bridge.null_value,
              @bridge.null_value,
              @bridge.value(
                "MoonTown could not inspect MoonFlow: " +
                @bridge.text(
                  @bridge.checked_invoke(@bridge.global("String"), [v_error]),
                ) +
                "",
              ),
            ])
          }
        }
        @bridge.missing
      })
    }),
    [@bridge.value(run_id), @bridge.value(handoff_token)],
  ).cast()
}

///|
async fn wait_moonflow_receiver_inspection(
  promise : @js.Promise[@js.Value],
) -> String noraise {
  promise.wait().cast() catch {
    _ =>
      "{\"contract_version\":\"moontown.moonflow-receiver-inspection.reply.v1\",\"ok\":false,\"requested_run_id\":\"\",\"requested_handoff_token\":\"\",\"intake\":null,\"status\":null,\"error\":\"MoonFlow receiver inspection ended before a response was available.\"}"
  }
}

///|
fn execute_moonflow_receiver_json(
  product_endpoint : String,
  action : String,
  run_id : String,
  handoff_token : String,
  intake_json : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_product_endpoint : @bridge.V,
      v_action : @bridge.V,
      v_run_id : @bridge.V,
      v_token : @bridge.V,
      v_intake_json : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_requested_action : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_action, @bridge.value("reconcile"))),
          ) {
          @bridge.value("reconcile")
        } else {
          @bridge.value("start")
        }
        let v_run : @bridge.V = @bridge.checked_invoke(
          @bridge.global("String"),
          [@bridge.alternative(v_run_id, () => @bridge.value(""))],
        )
        let v_handoff : @bridge.V = @bridge.checked_invoke(
          @bridge.global("String"),
          [@bridge.alternative(v_token, () => @bridge.value(""))],
        )
        let v_reply : @bridge.V = @bridge.value((
          v_ok : @bridge.V,
          v_product : @bridge.V,
          v_status : @bridge.V,
          v_error : @bridge.V,
        ) => {
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "contract_version",
                @bridge.value("moontown.moonflow-receiver-settlement.reply.v1"),
              ),
              ("ok", v_ok),
              ("action", v_requested_action),
              ("product_execution", v_product),
              ("receiver_status", v_status),
              ("error", v_error),
            ]),
          ])
        })
        match
          @bridge.attempt_async(() => {
            let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_intake : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.checked_invoke(@bridge.global("String"), [
                  @bridge.alternative(v_intake_json, () => @bridge.value("")),
                ]),
              ],
            )
            let v_expected_base : @bridge.V = @bridge.value(
              "/api/moonflow/runs/" +
              @bridge.text(v_run) +
              "/handoffs/" +
              @bridge.text(v_handoff) +
              "",
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(v_intake, "binding"),
                          "handoff_token",
                        ),
                        v_handoff,
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(@bridge.get(v_intake, "payload"), "run"),
                            "run_id",
                          ),
                          v_run,
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(v_intake, "binding"),
                          "receipt_path",
                        ),
                        @bridge.value(
                          "" + @bridge.text(v_expected_base) + "/receipt",
                        ),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.checked_invoke(v_reply, [
                  @bridge.value(false),
                  @bridge.null_value,
                  @bridge.null_value,
                  @bridge.value(
                    "MoonFlow receipt path or launch identity drifted.",
                  ),
                ]),
              )
            }
            let v_product_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.checked_invoke(@bridge.global("String"), [
                  @bridge.alternative(v_product_endpoint, () => {
                    @bridge.value("")
                  }),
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
                            "moontown.moonflow-research-" +
                            @bridge.text(v_requested_action) +
                            ".request.v1",
                          ),
                        ),
                        ("intake", v_intake),
                      ]),
                    ]),
                  ),
                ]),
              ]),
            )
            let v_product_text : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_product_response, "text", []),
            )
            let v_product : @bridge.V = if @bridge.truth(v_product_text) {
              @bridge.checked_call(@bridge.global("JSON"), "parse", [
                v_product_text,
              ])
            } else {
              @bridge.null_value
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_product_response, "ok")),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_product, "ok")),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_product, "callback_status"),
                          @bridge.value("delivered"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_product, "receiver_receipt")),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.checked_invoke(v_reply, [
                  @bridge.value(false),
                  v_product,
                  @bridge.null_value,
                  @bridge.alternative(@bridge.get(v_product, "error"), () => {
                    @bridge.value(
                      "MoonTown product execution returned HTTP " +
                      @bridge.text(@bridge.get(v_product_response, "status")) +
                      ".",
                    )
                  }),
                ]),
              )
            }
            let v_receipt_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value("" + @bridge.text(v_expected_base) + "/receipt"),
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
                      @bridge.get(v_product, "receiver_receipt"),
                    ]),
                  ),
                ]),
              ]),
            )
            let v_receipt_text : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_receipt_response, "text", []),
            )
            v_status.val = if @bridge.truth(v_receipt_text) {
              @bridge.checked_call(@bridge.global("JSON"), "parse", [
                v_receipt_text,
              ])
            } else {
              @bridge.null_value
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_receipt_response, "ok")),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_status.val, "contract_id"),
                              @bridge.value("moonflow.receiver-status.v1"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_status.val, "run_id"),
                            v_run,
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_status.val, "handoff_token"),
                          v_handoff,
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_status.val, "status"),
                        @bridge.value("accepted"),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.checked_invoke(v_reply, [
                  @bridge.value(false),
                  v_product,
                  v_status.val,
                  @bridge.value(
                    "MoonFlow did not accept the correlated receiver receipt (HTTP " +
                    @bridge.text(@bridge.get(v_receipt_response, "status")) +
                    ").",
                  ),
                ]),
              )
            }
            return Some(
              @bridge.checked_invoke(v_reply, [
                @bridge.value(true),
                v_product,
                v_status.val,
                @bridge.value(""),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.checked_invoke(v_reply, [
              @bridge.value(false),
              @bridge.null_value,
              @bridge.null_value,
              @bridge.value(
                "MoonTown could not settle MoonFlow: " +
                @bridge.text(
                  @bridge.checked_invoke(@bridge.global("String"), [v_error]),
                ) +
                "",
              ),
            ])
          }
        }
        @bridge.missing
      })
    }),
    [
      @bridge.value(product_endpoint),
      @bridge.value(action),
      @bridge.value(run_id),
      @bridge.value(handoff_token),
      @bridge.value(intake_json),
    ],
  ).cast()
}

///|
async fn wait_moonflow_receiver_settlement(
  promise : @js.Promise[@js.Value],
) -> String noraise {
  promise.wait().cast() catch {
    _ =>
      "{\"contract_version\":\"moontown.moonflow-receiver-settlement.reply.v1\",\"ok\":false,\"action\":\"start\",\"product_execution\":null,\"receiver_status\":null,\"error\":\"MoonFlow receiver settlement ended before a response was available.\"}"
  }
}
