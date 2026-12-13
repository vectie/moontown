///|
/// Actual native HTTP and the production download function; only browser file
/// saving is observed with an in-memory DOM. No replacement fetch responses.
fn outcome_http_crossing(
  download : (String, String, Int32, String, String, Int32) -> @js.Promise[
    @js.Value,
  ],
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_download : @bridge.V) => {
      @bridge.promise(() => {
        let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_response : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_outcome : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_endpoint : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "process"),
            "env",
          ),
          "MOONTOWN_OUTCOME_HTTP_URL",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_endpoint))) {
          return @bridge.value("not-configured")
        }
        let v_request : @bridge.V = @bridge.value((
          v_action : @bridge.V,
          arg_1 : @bridge.V,
        ) => {
          let v_key : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.null_value
          })
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "contract_version",
                @bridge.value("moontown.collaboration.request.v1"),
              ),
              ("request_id", @bridge.value("bridge")),
              ("action", v_action),
              (
                "draft_id",
                @bridge.alternative(@bridge.get(v_key, "draft_id"), () => {
                  @bridge.value("")
                }),
              ),
              (
                "revision",
                @bridge.alternative(@bridge.get(v_key, "revision"), () => {
                  @bridge.value("")
                }),
              ),
              ("new_draft_id", @bridge.value("")),
              ("artifact_path", @bridge.value("")),
              ("draft", @bridge.null_value),
              ("payload", v_key),
            ]),
          ])
        })
        let v_send : @bridge.V = @bridge.value((
          v_action : @bridge.V,
          v_key : @bridge.V,
        ) => {
          @bridge.promise(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                v_endpoint,
                @bridge.object([
                  ("method", @bridge.value("POST")),
                  (
                    "headers",
                    @bridge.object([
                      ("Content-Type", @bridge.value("application/json")),
                    ]),
                  ),
                  ("body", @bridge.checked_invoke(v_request, [v_action, v_key])),
                ]),
              ]),
            )
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
              ) {
              return @bridge.invalid(
                @bridge.checked_invoke(@bridge.global("Error"), [
                  @bridge.add(
                    @bridge.value("native HTTP "),
                    @bridge.get(v_response, "status"),
                  ),
                ]),
              )
            }
            return @bridge.resolve(@bridge.checked_call(v_response, "json", []))
          })
        })
        let v_index : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_send, [@bridge.value("outcome-list")]),
        )
        let v_entry : @bridge.V = @bridge.checked_call(
          @bridge.get(v_index, "outcomes"),
          "find",
          [
            @bridge.value((v_x : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_x, "outcome_status"),
                  @bridge.value("partial"),
                ),
              )
            }),
          ],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_entry))) {
          return @bridge.invalid(
            @bridge.checked_invoke(@bridge.global("Error"), [
              @bridge.value("actual partial result missing"),
            ]),
          )
        }
        v_key.val = @bridge.object([
          ("draft_id", @bridge.get(v_entry, "draft_id")),
          ("revision", @bridge.get(v_entry, "revision")),
          ("result_digest", @bridge.get(v_entry, "result_digest")),
          ("review_version", @bridge.get(v_entry, "review_version")),
          ("review_digest", @bridge.get(v_entry, "review_digest")),
        ])
        v_response.val = @bridge.resolve(
          @bridge.checked_invoke(v_send, [
            @bridge.value("outcome-inspect"),
            v_key.val,
          ]),
        )
        v_outcome.val = if @bridge.truth(
            @bridge.checked_call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_response.val, "outcome"),
            ]),
          ) {
          @bridge.get(
            @bridge.get(v_response.val, "outcome"),
            @bridge.text(@bridge.value(0)),
          )
        } else {
          @bridge.get(v_response.val, "outcome")
        }
        let v_prior : @bridge.V = @bridge.object([
          ("document", @bridge.get(@bridge.global("globalThis"), "document")),
          (
            "generation",
            @bridge.get(
              @bridge.global("globalThis"),
              "__townCollaborationGeneration",
            ),
          ),
          ("create", @bridge.get(@bridge.global("URL"), "createObjectURL")),
          ("revoke", @bridge.get(@bridge.global("URL"), "revokeObjectURL")),
          ("timeout", @bridge.get(@bridge.global("globalThis"), "setTimeout")),
        ])
        let mut v_clicks : @bridge.V = @bridge.value(0)
        let mut v_captured : @bridge.V = @bridge.null_value
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.object([
            (
              "body",
              @bridge.object([
                ("appendChild", @bridge.value(() => @bridge.missing)),
              ]),
            ),
            (
              "createElement",
              @bridge.value(() => {
                return @bridge.object([
                  (
                    "click",
                    @bridge.value(() => {
                      ({
                        let prior = v_clicks
                        ({
                          v_clicks = @bridge.add(v_clicks, @bridge.value(1))
                          v_clicks
                        })
                        |> ignore
                        prior
                      })
                      |> ignore
                      @bridge.missing
                    }),
                  ),
                  ("remove", @bridge.value(() => @bridge.missing)),
                ])
              }),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("URL"),
          "createObjectURL",
          @bridge.value((v_blob : @bridge.V) => {
            ({
              v_captured = v_blob
              v_captured
            })
            |> ignore
            return @bridge.value("blob:native-http")
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.global("URL"),
          "revokeObjectURL",
          @bridge.value(() => @bridge.missing),
        )
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            let v_digest : Ref[@bridge.V] = Ref(@bridge.missing)
            @bridge.put(
              @bridge.global("globalThis"),
              "__townCollaborationGeneration",
              @bridge.value(70),
            )
            |> ignore
            let v_ok : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_download, [
                v_endpoint,
                @bridge.checked_invoke(v_request, [
                  @bridge.value("outcome-export"),
                  v_key.val,
                ]),
                @bridge.value(70),
                @bridge.value("retained.tar"),
                @bridge.get(v_outcome.val, "archive_digest"),
                @bridge.get(v_outcome.val, "archive_size_bytes"),
              ]),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(!@bridge.equal(v_clicks, @bridge.value(1))),
                    () => @bridge.value(!@bridge.truth(v_captured)),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_captured, "size"),
                        @bridge.get(v_outcome.val, "archive_size_bytes"),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_invoke(@bridge.global("Error"), [
                    @bridge.add(
                      @bridge.value(
                        "native download did not save exact archive: ",
                      ),
                      v_ok,
                    ),
                  ]),
                ),
              )
            }
            v_digest.val = @bridge.add(
              @bridge.value("sha256:"),
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.checked_construct(
                          @bridge.global("Uint8Array"),
                          [
                            @bridge.resolve(
                              @bridge.checked_call(
                                @bridge.get(@bridge.global("crypto"), "subtle"),
                                "digest",
                                [
                                  @bridge.value("SHA-256"),
                                  @bridge.resolve(
                                    @bridge.checked_call(
                                      v_captured,
                                      "arrayBuffer",
                                      [],
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ]),
                    ]),
                  ),
                  "map",
                  [
                    @bridge.value((v_x : @bridge.V) => {
                      @bridge.call(
                        @bridge.call(v_x, "toString", [@bridge.value(16)]),
                        "padStart",
                        [@bridge.value(2), @bridge.value("0")],
                      )
                    }),
                  ],
                ),
                "join",
                [@bridge.value("")],
              ),
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    v_digest.val,
                    @bridge.get(v_outcome.val, "archive_digest"),
                  ),
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_invoke(@bridge.global("Error"), [
                    @bridge.value("saved native archive digest mismatch"),
                  ]),
                ),
              )
            }
            for
              item_2205 in @bridge.entries(
                @bridge.list([
                  @bridge.value("selection"),
                  @bridge.value("filter"),
                  @bridge.value("route"),
                  @bridge.value("cancel"),
                ]),
              ) {
              let v_reason : @bridge.V = item_2205
              let v_previous_clicks : @bridge.V = v_clicks
              @bridge.put(
                @bridge.global("globalThis"),
                "__townCollaborationGeneration",
                @bridge.value(71),
              )
              |> ignore
              let v_stale : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_download, [
                  v_endpoint,
                  @bridge.checked_invoke(v_request, [
                    @bridge.value("outcome-export"),
                    v_key.val,
                  ]),
                  @bridge.value(70),
                  @bridge.add(v_reason, @bridge.value(".tar")),
                  @bridge.get(v_outcome.val, "archive_digest"),
                  @bridge.get(v_outcome.val, "archive_size_bytes"),
                ]),
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(!@bridge.equal(v_clicks, v_previous_clicks)),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(v_stale, "includes", [
                            @bridge.value("cancelled"),
                          ]),
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_invoke(@bridge.global("Error"), [
                      @bridge.add(
                        v_reason,
                        @bridge.value(" did not fence native download"),
                      ),
                    ]),
                  ),
                )
              }
            }
            let v_wrong : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_download, [
                v_endpoint,
                @bridge.checked_invoke(v_request, [
                  @bridge.value("outcome-export"),
                  v_key.val,
                ]),
                @bridge.value(71),
                @bridge.value("wrong.tar"),
                @bridge.add(
                  @bridge.value("sha256:"),
                  @bridge.checked_call(@bridge.value("0"), "repeat", [
                    @bridge.value(64),
                  ]),
                ),
                @bridge.get(v_outcome.val, "archive_size_bytes"),
              ]),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.equal(v_clicks, @bridge.value(1))),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(v_wrong, "includes", [
                          @bridge.value("identity"),
                        ]),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_invoke(@bridge.global("Error"), [
                    @bridge.value(
                      "wrong inspected archive identity was accepted",
                    ),
                  ]),
                ),
              )
            }
            let v_bad : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_download, [
                v_endpoint,
                @bridge.checked_invoke(v_request, [
                  @bridge.value("outcome-export"),
                  {
                    let object_2952 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_2952,
                      v_key.val,
                    ])
                    |> ignore
                    @bridge.put(
                      object_2952,
                      "review_version",
                      @bridge.value(99),
                    )
                    |> ignore
                    object_2952
                  },
                ]),
                @bridge.value(71),
                @bridge.value("missing.tar"),
                @bridge.get(v_outcome.val, "archive_digest"),
                @bridge.get(v_outcome.val, "archive_size_bytes"),
              ]),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.equal(v_clicks, @bridge.value(1))),
                  () => {
                    @bridge.checked_call(v_bad, "includes", [
                      @bridge.value("Download prepared"),
                    ])
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_invoke(@bridge.global("Error"), [
                    @bridge.value("missing native review was downloaded"),
                  ]),
                ),
              )
            }
            return Some(
              @bridge.add(
                @bridge.value(
                  "native-http-bridge:verified|clicks=1|stale=4|wrong-identity=blocked|missing-review=blocked|digest=",
                ),
                v_digest.val,
              ),
            )
          })
          @bridge.put(
            @bridge.global("globalThis"),
            "document",
            @bridge.get(v_prior, "document"),
          )
          |> ignore
          @bridge.put(
            @bridge.global("globalThis"),
            "__townCollaborationGeneration",
            @bridge.get(v_prior, "generation"),
          )
          |> ignore
          @bridge.put(
            @bridge.global("URL"),
            "createObjectURL",
            @bridge.get(v_prior, "create"),
          )
          |> ignore
          @bridge.put(
            @bridge.global("URL"),
            "revokeObjectURL",
            @bridge.get(v_prior, "revoke"),
          )
          |> ignore
          @bridge.put(
            @bridge.global("globalThis"),
            "setTimeout",
            @bridge.get(v_prior, "timeout"),
          )
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
    [@bridge.value(download)],
  ).cast()
}

///|
async test "retained outcome actual native HTTP download bridge preserves bytes and fences stale selections" {
  town_test_async(async fn() {
    let result = collaboration_wait(
      outcome_http_crossing(collaboration_fetch_download),
    )
    if result == "not-configured" {
      println(
        "Native HTTP crossing not configured; run verification with MOONTOWN_OUTCOME_HTTP_URL",
      )
    } else {
      assert_true(
        result.has_prefix("native-http-bridge:verified|clicks=1|stale=4"),
        msg=result,
      )
      println(result)
    }
  })
}
