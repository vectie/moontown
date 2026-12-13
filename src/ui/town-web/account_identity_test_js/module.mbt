///|
/// src/ui/rabbita-town/account_identity.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "SSO uses the existing same-origin cookie, never a browser bearer",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
          @bridge.global("globalThis"),
          @bridge.value("fetch"),
          @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
            @bridge.promise(() => {
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                v_url,
                @bridge.value("/account/self.json"),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(v_options, "credentials"),
                @bridge.value("same-origin"),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(v_options, "cache"),
                @bridge.value("no-store"),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(v_options, "headers"),
                @bridge.missing,
              ])
              |> ignore
              return @bridge.checked_call(@bridge.global("Response"), "json", [
                @bridge.object([
                  ("state", @bridge.value("bound")),
                  (
                    "account",
                    @bridge.object([
                      ("user_id", @bridge.value("lunanexa:a")),
                      ("display_name", @bridge.value("Alice")),
                    ]),
                  ),
                ]),
              ])
            })
          }),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.resolve(
            @bridge.checked_invoke(
              @bridge.get(bindings, "loadUnifiedAccount"),
              [],
            ),
          ),
          @bridge.object([
            ("authoritative", @bridge.value(true)),
            (
              "account",
              @bridge.object([
                ("user_id", @bridge.value("lunanexa:a")),
                ("display_name", @bridge.value("Alice")),
              ]),
            ),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "signed-out and unavailable SSO never request a fallback visitor",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        for
          item_774 in @bridge.entries(
            @bridge.list([
              @bridge.value("sign-in-required"),
              @bridge.value("unavailable"),
            ]),
          ) {
          let v_state : @bridge.V = item_774
          @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
            @bridge.global("globalThis"),
            @bridge.value("fetch"),
            @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.checked_call(@bridge.global("Response"), "json", [
                  @bridge.object([("state", v_state)]),
                ])
              })
            }),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "loadUnifiedAccount"),
                [],
              ),
            ),
            @bridge.object([
              ("authoritative", @bridge.value(true)),
              ("account", @bridge.null_value),
            ]),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "only explicit disabled or an older host permits legacy desktop identity",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
          @bridge.global("globalThis"),
          @bridge.value("fetch"),
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.checked_call(@bridge.global("Response"), "json", [
                @bridge.object([("state", @bridge.value("disabled"))]),
              ])
            })
          }),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "loadUnifiedAccount"),
                [],
              ),
            ),
            "authoritative",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
          @bridge.global("globalThis"),
          @bridge.value("fetch"),
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.checked_construct(@bridge.global("Response"), [
                @bridge.value(""),
                @bridge.object([("status", @bridge.value(404))]),
              ])
            })
          }),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "loadUnifiedAccount"),
                [],
              ),
            ),
            "authoritative",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
          @bridge.global("globalThis"),
          @bridge.value("fetch"),
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.checked_construct(@bridge.global("Response"), [
                @bridge.value(""),
                @bridge.object([("status", @bridge.value(503))]),
              ])
            })
          }),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
            @bridge.get(bindings, "loadUnifiedAccount"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
          @bridge.global("globalThis"),
          @bridge.value("fetch"),
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.checked_call(@bridge.global("Response"), "json", [
                @bridge.object([("state", @bridge.value("bound"))]),
              ])
            })
          }),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
            @bridge.get(bindings, "loadUnifiedAccount"),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "gateway rejection is authoritative even when its body is not JSON",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        for
          item_1731 in @bridge.entries(
            @bridge.list([@bridge.value(401), @bridge.value(403)]),
          ) {
          let v_status : @bridge.V = item_1731
          @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
            @bridge.global("globalThis"),
            @bridge.value("fetch"),
            @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.checked_construct(@bridge.global("Response"), [
                  @bridge.value("Reopen from portal"),
                  @bridge.object([("status", v_status)]),
                ])
              })
            }),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "loadUnifiedAccount"),
                [],
              ),
            ),
            @bridge.object([
              ("authoritative", @bridge.value(true)),
              ("account", @bridge.null_value),
            ]),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "login between scope script and account request reloads before using another storage namespace",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_prior : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "location",
        )
        let mut v_reloads : @bridge.V = @bridge.value(0)
        @bridge.put(
          @bridge.global("globalThis"),
          "location",
          @bridge.object([
            (
              "reload",
              @bridge.value(() => {
                let prior = v_reloads
                ({
                  v_reloads = @bridge.add(v_reloads, @bridge.value(1))
                  v_reloads
                })
                |> ignore
                prior
              }),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__MOONTOWN_PUBLIC_PLATFORM",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__MOONTOWN_ACCOUNT_SCOPE",
          @bridge.value("public"),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
          @bridge.global("globalThis"),
          @bridge.value("fetch"),
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.checked_call(@bridge.global("Response"), "json", [
                @bridge.object([
                  ("state", @bridge.value("bound")),
                  (
                    "storage_scope",
                    @bridge.value(
                      "account-" +
                      @bridge.text(
                        @bridge.checked_call(@bridge.value("a"), "repeat", [
                          @bridge.value(64),
                        ]),
                      ) +
                      "",
                    ),
                  ),
                  ("account", @bridge.object([("user_id", @bridge.value("a"))])),
                ]),
              ])
            })
          }),
        ])
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
                @bridge.get(bindings, "loadUnifiedAccount"),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("Account changed"),
                  @bridge.value(""),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_reloads,
              @bridge.value(1),
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "location", v_prior)
          |> ignore
          @bridge.remove(
            @bridge.global("globalThis"),
            "__MOONTOWN_PUBLIC_PLATFORM",
          )
          |> ignore
          @bridge.remove(
            @bridge.global("globalThis"),
            "__MOONTOWN_ACCOUNT_SCOPE",
          )
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
