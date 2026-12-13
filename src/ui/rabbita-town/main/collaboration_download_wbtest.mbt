///|
fn collaboration_download_fixture(
  mode : String,
  run : () -> @js.Promise[@js.Value],
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_mode : @bridge.V, v_run : @bridge.V) => {
      @bridge.promise(() => {
        let v_prior : @bridge.V = @bridge.object([
          ("fetch", @bridge.get(@bridge.global("globalThis"), "fetch")),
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
        let mut v_downloaded : @bridge.V = @bridge.null_value
        @bridge.put(
          @bridge.global("globalThis"),
          "__townCollaborationGeneration",
          @bridge.value(7),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.object([
                (
                  "ok",
                  @bridge.value(
                    !@bridge.equal(v_mode, @bridge.value("http-error")),
                  ),
                ),
                ("status", @bridge.value(409)),
                (
                  "headers",
                  @bridge.checked_construct(@bridge.global("Map"), [
                    @bridge.list([
                      @bridge.list([
                        @bridge.value("Content-Length"),
                        @bridge.value("3"),
                      ]),
                      @bridge.list([
                        @bridge.value("X-Artifact-Digest"),
                        @bridge.value(
                          "sha256:ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
                        ),
                      ]),
                    ]),
                  ]),
                ),
                (
                  "json",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      @bridge.object([
                        ("error", @bridge.value("Captured source changed")),
                      ])
                    })
                  }),
                ),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_mode, @bridge.value("stale")),
                          ),
                        ) {
                        @bridge.put(
                          @bridge.global("globalThis"),
                          "__townCollaborationGeneration",
                          @bridge.value(8),
                        )
                        |> ignore
                      }
                      return @bridge.get(
                        @bridge.checked_call(
                          @bridge.checked_construct(
                            @bridge.global("TextEncoder"),
                            [],
                          ),
                          "encode",
                          [
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.equal(v_mode, @bridge.value("tamper")),
                                ),
                              ) {
                              @bridge.value("xyz")
                            } else {
                              @bridge.value("abc")
                            },
                          ],
                        ),
                        "buffer",
                      )
                    })
                  }),
                ),
              ])
            })
          }),
        )
        |> ignore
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
              v_downloaded = v_blob
              v_downloaded
            })
            |> ignore
            return @bridge.value("blob:fixture")
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.global("URL"),
          "revokeObjectURL",
          @bridge.value(() => @bridge.missing),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "setTimeout",
          @bridge.value((v_callback : @bridge.V) => {
            @bridge.invoke(v_callback, []) |> ignore
            return @bridge.value(0)
          }),
        )
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_run, []),
            )
            return Some(
              @bridge.value(
                "" +
                @bridge.text(v_result) +
                "|clicks=" +
                @bridge.text(v_clicks) +
                "|bytes=" +
                @bridge.text(
                  if @bridge.truth(v_downloaded) {
                    @bridge.resolve(
                      @bridge.checked_call(v_downloaded, "text", []),
                    )
                  } else {
                    @bridge.value("")
                  },
                ) +
                "",
              ),
            )
          })
          @bridge.put(
            @bridge.global("globalThis"),
            "fetch",
            @bridge.get(v_prior, "fetch"),
          )
          |> ignore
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
    [@bridge.value(mode), @bridge.value(run)],
  ).cast()
}

///|
async test "collaboration actual download bridge verifies bytes and fences stale callbacks" {
  town_test_async(async fn() {
    let expected = "sha256:ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
    for mode in ["ready", "tamper", "stale", "http-error"] {
      let result = collaboration_wait(
        collaboration_download_fixture(mode, fn() {
          collaboration_fetch_download(
            "/api/collaboration", "{}", 7, "source.bin", expected, 3,
          )
        }),
      )
      if mode == "ready" {
        assert_true(result.contains("clicks=1|bytes=abc"), msg=result)
      } else {
        assert_true(result.contains("clicks=0|bytes="), msg=result)
        if mode == "tamper" {
          assert_true(result.contains("digest"), msg=result)
        }
        if mode == "stale" {
          assert_true(result.contains("selection changed"), msg=result)
        }
        if mode == "http-error" {
          assert_true(result.contains("Captured source changed"), msg=result)
        }
      }
    }
  })
}
