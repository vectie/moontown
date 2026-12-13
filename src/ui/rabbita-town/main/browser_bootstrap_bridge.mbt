///|
fn load_bootstrap_town_snapshot_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(@bridge.global("globalThis"), "__moontownTownSnapshotJson"),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_account_context_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownAccountContextJson",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn town_snapshot_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownSnapshotVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_energy_valley_runtime_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyRuntimeJson",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn energy_valley_runtime_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyRuntimeVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_secret_compute_room_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSecretComputeRoomJson",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn browser_now_ms() -> Double {
  @bridge.invoke(
    @bridge.value(() => @bridge.call(@bridge.global("Date"), "now", [])),
    [],
  ).cast()
}

///|
fn browser_timestamp_ms(value : String) -> Double {
  @bridge.invoke(
    @bridge.value((v_value : @bridge.V) => {
      let v_parsed : @bridge.V = @bridge.call(@bridge.global("Date"), "parse", [
        v_value,
      ])
      return if @bridge.truth(
          @bridge.call(@bridge.global("Number"), "isFinite", [v_parsed]),
        ) {
        v_parsed
      } else {
        @bridge.value(-@bridge.number(@bridge.value(1)))
      }
    }),
    [@bridge.value(value)],
  ).cast()
}

///|
fn load_bootstrap_visual_projection_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownVisualProjectionJson",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn visual_projection_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownVisualProjectionVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_module_projections_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownModuleProjectionsJson",
        ),
        () => @bridge.value("{\"projections\":[]}"),
      )
    }),
    [],
  ).cast()
}

///|
fn module_projections_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownModuleProjectionsVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_civic_status_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(@bridge.global("globalThis"), "__moontownCivicStatusJson"),
        () => @bridge.value("{\"services\":[]}"),
      )
    }),
    [],
  ).cast()
}

///|
fn civic_status_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownCivicStatusVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_moondesk_handoff_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownMoondeskHandoffJson",
        ),
        () => @bridge.value("{\"artifacts\":[]}"),
      )
    }),
    [],
  ).cast()
}

///|
fn moondesk_handoff_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownMoondeskHandoffVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_moondesk_bridge_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownMoondeskBridgeJson",
        ),
        () => @bridge.value("{\"records\":[]}"),
      )
    }),
    [],
  ).cast()
}

///|
fn moondesk_bridge_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownMoondeskBridgeVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_daemon_snapshot_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownDaemonSnapshotJson",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn daemon_snapshot_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownDaemonSnapshotVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_live_autonomy_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(@bridge.global("globalThis"), "__moontownLiveAutonomyJson"),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn live_autonomy_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownLiveAutonomyVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_editor_pipeline_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEditorPipelineJson",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn editor_pipeline_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEditorPipelineVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_standing_goals_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(@bridge.global("globalThis"), "__moontownStandingGoalsJson"),
        () => @bridge.value("[]"),
      )
    }),
    [],
  ).cast()
}

///|
fn standing_goals_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownStandingGoalsVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_watcher_records_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownWatcherRecordsJson",
        ),
        () => @bridge.value("[]"),
      )
    }),
    [],
  ).cast()
}

///|
fn watcher_records_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownWatcherRecordsVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_operator_requests_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownOperatorRequestsJson",
        ),
        () => @bridge.value("[]"),
      )
    }),
    [],
  ).cast()
}

///|
fn operator_requests_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownOperatorRequestsVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_book_template_requests_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownBookTemplateRequestsJson",
        ),
        () => @bridge.value("{\"requests\":[]}"),
      )
    }),
    [],
  ).cast()
}

///|
fn book_template_requests_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownBookTemplateRequestsVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_wenyu_modules_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(@bridge.global("globalThis"), "__wenyuTownModulesJson"),
        () => @bridge.value("{\"modules\":[]}"),
      )
    }),
    [],
  ).cast()
}

///|
fn load_bootstrap_knowledge_domain_catalog_json() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownKnowledgeDomainCatalogJson",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn knowledge_domain_catalog_version() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownKnowledgeDomainCatalogVersion",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn knowledge_domain_catalog_digest() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownKnowledgeDomainCatalogDigest",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}
