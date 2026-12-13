///|
/// src/ui/rabbita-town/account_identity.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_load_unified_account : Ref[@bridge.V] = Ref(@bridge.missing)
  // Browser I/O only. Identity, membership and permissions are resolved in MoonBit.
  v_load_unified_account.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.value("/account/self.json"),
          @bridge.object([
            ("credentials", @bridge.value("same-origin")),
            ("cache", @bridge.value("no-store")),
            (
              "signal",
              @bridge.checked_call(@bridge.global("AbortSignal"), "timeout", [
                @bridge.value(4500),
              ]),
            ),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_response, "status"), @bridge.value(404)),
          ),
        ) {
        return @bridge.object([
          ("authoritative", @bridge.value(false)),
          ("account", @bridge.null_value),
        ])
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_response, "status"),
                @bridge.value(401),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_response, "status"),
                  @bridge.value(403),
                ),
              )
            },
          ),
        ) {
        return @bridge.object([
          ("authoritative", @bridge.value(true)),
          ("account", @bridge.null_value),
        ])
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("Unified identity unavailable"),
          ]),
        )
      }
      let v_result : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_response, "json", []),
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__MOONTOWN_PUBLIC_PLATFORM",
                ),
                @bridge.value(true),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_result, "storage_scope"),
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__MOONTOWN_ACCOUNT_SCOPE",
                  ),
                ),
              )
            },
          ),
        ) {
        @bridge.checked_method_if(
          @bridge.get(@bridge.global("globalThis"), "location"),
          "reload",
          [],
        )
        |> ignore
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("Account changed during bootstrap"),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_result, "state"),
              @bridge.value("disabled"),
            ),
          ),
        ) {
        return @bridge.object([
          ("authoritative", @bridge.value(false)),
          ("account", @bridge.null_value),
        ])
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(
                @bridge.list([
                  @bridge.value("bound"),
                  @bridge.value("sign-in-required"),
                  @bridge.value("unavailable"),
                ]),
                "includes",
                [@bridge.get(v_result, "state")],
              ),
            ),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("Invalid unified identity response"),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_result, "state"),
                @bridge.value("bound"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_result, "account"), "user_id"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("Incomplete unified identity"),
          ]),
        )
      }
      return @bridge.object([
        ("authoritative", @bridge.value(true)),
        (
          "account",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_result, "state"),
                  @bridge.value("bound"),
                ),
              ),
            ) {
            @bridge.get(v_result, "account")
          } else {
            @bridge.null_value
          },
        ),
      ])
    })
  })
  @bridge.object([("loadUnifiedAccount", v_load_unified_account.val)])
}
