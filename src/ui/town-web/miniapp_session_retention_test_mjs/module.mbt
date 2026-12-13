///|
/// scripts/miniapp-session-retention.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("session retention removes expired and malformed entries"),
    @bridge.value(() => {
      let v_sessions : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.list([
          @bridge.list([
            @bridge.value("expired"),
            @bridge.object([("expiresAtMs", @bridge.value(99))]),
          ]),
          @bridge.list([
            @bridge.value("boundary"),
            @bridge.object([("expiresAtMs", @bridge.value(100))]),
          ]),
          @bridge.list([
            @bridge.value("malformed"),
            @bridge.object([("expiresAtMs", @bridge.value("never"))]),
          ]),
          @bridge.list([
            @bridge.value("live"),
            @bridge.object([("expiresAtMs", @bridge.value(101))]),
          ]),
        ]),
      ])
      @bridge.invoke(@bridge.get(bindings, "pruneMiniappSessions"), [
        v_sessions,
        @bridge.value(100),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_sessions, "keys", []),
            ]),
          ]),
        ),
        @bridge.list([@bridge.value("live")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "session retention deterministically evicts the oldest expiries",
    ),
    @bridge.value(() => {
      let v_sessions : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
      {
        let mut v_index : @bridge.V = @bridge.add(
          @bridge.get(bindings, "MAX_MINIAPP_SESSIONS"),
          @bridge.value(12),
        )
        let mut first_666 = true
        while true {
          if first_666 {
            first_666 = false
          } else {
            ({
              v_index = @bridge.value(
                @bridge.number(v_index) - @bridge.number(@bridge.value(1)),
              )
              v_index
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(1), ">=")),
            ) {
            break
          }
          let v_id : @bridge.V = @bridge.value(
            "session-" +
            @bridge.text(
              @bridge.call(
                @bridge.invoke(@bridge.global("String"), [v_index]),
                "padStart",
                [@bridge.value(3), @bridge.value("0")],
              ),
            ) +
            "",
          )
          @bridge.call(v_sessions, "set", [
            v_id,
            @bridge.object([
              ("expiresAtMs", @bridge.add(@bridge.value(10000), v_index)),
            ]),
          ])
          |> ignore
        }
      }
      @bridge.invoke(@bridge.get(bindings, "pruneMiniappSessions"), [
        v_sessions,
        @bridge.value(1000),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_sessions, "size"),
        @bridge.get(bindings, "MAX_MINIAPP_SESSIONS"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_sessions, "has", [@bridge.value("session-012")]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_sessions, "has", [@bridge.value("session-013")]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_sessions, "has", [
          @bridge.value(
            "session-" +
            @bridge.text(
              @bridge.add(
                @bridge.get(bindings, "MAX_MINIAPP_SESSIONS"),
                @bridge.value(12),
              ),
            ) +
            "",
          ),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "equal-expiry eviction uses session id as a stable tie-breaker",
    ),
    @bridge.value(() => {
      let v_sessions : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.list([
          @bridge.list([
            @bridge.value("session-c"),
            @bridge.object([("expiresAtMs", @bridge.value(5000))]),
          ]),
          @bridge.list([
            @bridge.value("session-a"),
            @bridge.object([("expiresAtMs", @bridge.value(5000))]),
          ]),
          @bridge.list([
            @bridge.value("session-b"),
            @bridge.object([("expiresAtMs", @bridge.value(5000))]),
          ]),
        ]),
      ])
      @bridge.invoke(@bridge.get(bindings, "pruneMiniappSessions"), [
        v_sessions,
        @bridge.value(1000),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_sessions, "keys", []),
              ]),
            ]),
          ),
          "sort",
          [],
        ),
        @bridge.list([@bridge.value("session-b"), @bridge.value("session-c")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "an expired explicit token is rejected instead of using the dev fallback",
    ),
    @bridge.value(() => {
      let v_sessions : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.list([
          @bridge.list([
            @bridge.value("expired-token"),
            @bridge.object([
              ("userId", @bridge.value("user-b")),
              ("expiresAtMs", @bridge.value(100)),
            ]),
          ]),
        ]),
      ])
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "authorizeMiniappRequest"),
        [
          @bridge.object([
            ("sessions", v_sessions),
            (
              "users",
              @bridge.list([
                @bridge.object([("id", @bridge.value("user-a"))]),
                @bridge.object([("id", @bridge.value("user-b"))]),
              ]),
            ),
            ("sessionId", @bridge.value("expired-token")),
            ("nowMs", @bridge.value(100)),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_result,
        @bridge.object([
          ("ok", @bridge.value(false)),
          ("status", @bridge.value(401)),
          ("reason", @bridge.value("session-invalid")),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_sessions, "has", [@bridge.value("expired-token")]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
