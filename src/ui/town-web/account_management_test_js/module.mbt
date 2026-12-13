///|
/// src/ui/rabbita-town/account_management.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "system settings snapshot accepts management and public projections",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "systemSettingsShape"), [
          @bridge.object([
            ("revision", @bridge.value(4)),
            (
              "values",
              @bridge.object([("max_concurrent_tasks", @bridge.value(12))]),
            ),
            (
              "settings",
              @bridge.list([
                @bridge.object([("key", @bridge.value("max_concurrent_tasks"))]),
              ]),
            ),
            (
              "audit_events",
              @bridge.list([@bridge.object([("revision", @bridge.value(4))])]),
            ),
          ]),
        ]),
        @bridge.object([
          ("revision", @bridge.value(4)),
          (
            "values",
            @bridge.object([("max_concurrent_tasks", @bridge.value(12))]),
          ),
          (
            "descriptors",
            @bridge.list([
              @bridge.object([("key", @bridge.value("max_concurrent_tasks"))]),
            ]),
          ),
          (
            "auditEvents",
            @bridge.list([@bridge.object([("revision", @bridge.value(4))])]),
          ),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "systemSettingsShape"), [
          @bridge.object([
            ("revision", @bridge.value(2)),
            (
              "settings",
              @bridge.object([("max_concurrent_tasks", @bridge.value(8))]),
            ),
            (
              "catalog",
              @bridge.list([
                @bridge.object([("key", @bridge.value("max_concurrent_tasks"))]),
              ]),
            ),
          ]),
        ]),
        @bridge.object([
          ("revision", @bridge.value(2)),
          (
            "values",
            @bridge.object([("max_concurrent_tasks", @bridge.value(8))]),
          ),
          (
            "descriptors",
            @bridge.list([
              @bridge.object([("key", @bridge.value("max_concurrent_tasks"))]),
            ]),
          ),
          ("auditEvents", @bridge.list([])),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "system settings relationship validation mirrors backend safeguards",
    ),
    @bridge.value(() => {
      let v_errors : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "validateSystemSettingRelationships"),
        [
          @bridge.object([
            ("max_live_external_executions", @bridge.value(9)),
            ("max_concurrent_tasks", @bridge.value(8)),
            ("daemon_stale_after_ms", @bridge.value(9999)),
            ("daemon_poll_interval_ms", @bridge.value(5000)),
            ("frontend_runtime_stale_after_ms", @bridge.value(7999)),
            ("frontend_snapshot_refresh_interval_ms", @bridge.value(4000)),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_errors, "keys", []),
            ]),
          ]),
        ),
        @bridge.list([
          @bridge.value("max_live_external_executions"),
          @bridge.value("daemon_stale_after_ms"),
          @bridge.value("frontend_runtime_stale_after_ms"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("valid system settings relationships produce no errors"),
    @bridge.value(() => {
      let v_errors : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "validateSystemSettingRelationships"),
        [
          @bridge.object([
            ("max_live_external_executions", @bridge.value(8)),
            ("max_concurrent_tasks", @bridge.value(8)),
            ("daemon_stale_after_ms", @bridge.value(10000)),
            ("daemon_poll_interval_ms", @bridge.value(5000)),
            ("frontend_runtime_stale_after_ms", @bridge.value(8000)),
            ("frontend_snapshot_refresh_interval_ms", @bridge.value(4000)),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_errors, "size"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
