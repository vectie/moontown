///|
pub using @spatial_assets {
  type SpatialAssetIssue,
  type TownPresentationAsset,
  ingest_moonmold_presentation,
}

///|
pub fn modeled_state_from_catalog(
  catalog : Array[@moonbook.BookCatalogEntry],
) -> @core.TownState {
  @town_runtime.modeled_state_from_catalog(catalog)
}

///|
pub fn[Provider : @core.BookProvider] modeled_state_with_provider(
  provider : Provider,
) -> @core.TownState {
  @town_runtime.modeled_state_with_provider(provider)
}

///|
pub fn default_mayor() -> @roles.Mayor {
  @town_runtime.default_mayor()
}

///|
pub fn modeled_state() -> @core.TownState {
  @town_runtime.modeled_state()
}

///|
pub fn modeled_dashboard() -> String {
  render_state_dashboard(modeled_state())
}

///|
pub async fn load_or_create_saved_state(
  path~ : String = @storage.default_snapshot_path(),
  book_catalog_path~ : String = @moonbook.default_catalog_path(),
) -> @core.TownState {
  @town_runtime.load_or_create_saved_state(path~, book_catalog_path~)
}

///|
pub async fn load_or_create_modeled_state(
  path~ : String = @storage.default_snapshot_path(),
  book_catalog_path~ : String = @moonbook.default_catalog_path(),
) -> @core.TownState {
  @town_runtime.load_or_create_modeled_state(path~, book_catalog_path~)
}

///|
pub async fn[Provider : @core.BookProvider] load_or_create_modeled_state_with_provider(
  provider : Provider,
  path~ : String = @storage.default_snapshot_path(),
) -> @core.TownState {
  @town_runtime.load_or_create_modeled_state_with_provider(provider, path~)
}

///|
pub async fn load_or_create_saved_dashboard(
  path~ : String = @storage.default_snapshot_path(),
  book_catalog_path~ : String = @moonbook.default_catalog_path(),
) -> String {
  render_state_dashboard(load_or_create_saved_state(path~, book_catalog_path~))
}

///|
pub fn render_state_dashboard(state : @core.TownState) -> String {
  @dashboard.render_state_dashboard(state)
}

///|
pub async fn run_goal(
  goal : String,
  book_id~ : String? = None,
  task_limit_per_book~ : Int32 = 3,
  snapshot_path~ : String = @storage.default_snapshot_path(),
  book_catalog_path~ : String = @moonbook.default_catalog_path(),
  wenyu_execution~ : String = "native",
  wenyu_model~ : String = "",
  wenyu_allow_no_change~ : Bool = false,
) -> @core.TownState {
  let state = @town_runtime.run_goal(
    goal,
    book_id~,
    task_limit_per_book~,
    snapshot_path~,
    book_catalog_path~,
    wenyu_execution~,
    wenyu_model~,
    wenyu_allow_no_change~,
  )
  @standard.addons().publish(snapshot_path)
  state
}

///|
pub async fn render_goal_run(
  goal : String,
  book_id~ : String? = None,
  task_limit_per_book~ : Int32 = 3,
  snapshot_path~ : String = @storage.default_snapshot_path(),
  book_catalog_path~ : String = @moonbook.default_catalog_path(),
  wenyu_execution~ : String = "native",
  wenyu_model~ : String = "",
  wenyu_allow_no_change~ : Bool = false,
) -> String {
  let state = run_goal(
    goal,
    book_id~,
    task_limit_per_book~,
    snapshot_path~,
    book_catalog_path~,
    wenyu_execution~,
    wenyu_model~,
    wenyu_allow_no_change~,
  )
  render_state_dashboard(state)
}

///|
pub async fn supervise_saved_town(
  snapshot_path~ : String = @storage.default_snapshot_path(),
  book_catalog_path~ : String = @moonbook.default_catalog_path(),
) -> String {
  match
    @town_runtime.supervise_saved_state(snapshot_path~, book_catalog_path~) {
    Some(state) => {
      @standard.addons().publish(snapshot_path)
      render_state_dashboard(state)
    }
    None => "No saved town snapshot exists at \{snapshot_path}."
  }
}

///|
pub async fn daemon_tick_saved_town(
  snapshot_path~ : String = @storage.default_snapshot_path(),
  book_catalog_path~ : String = @moonbook.default_catalog_path(),
  respect_runtime_lock~ : Bool = true,
) -> String {
  @town_runtime.daemon_tick_saved_town(
    addons=@standard.addons(),
    allow_bootstrap=true,
    snapshot_path~,
    book_catalog_path~,
    respect_runtime_lock~,
  )
}

///|
pub async fn daemon_supervise_saved_town(
  snapshot_path~ : String = @storage.default_snapshot_path(),
  command~ : String = "",
  max_checks~ : Int32 = 0,
  sleep_ms~ : Int32 = 30000,
  stale_after_ms~ : UInt64 = 120000,
) -> String {
  @town_runtime.daemon_supervise_saved_town(
    addons=@standard.addons(),
    allow_bootstrap=true,
    snapshot_path~,
    command~,
    max_checks~,
    sleep_ms~,
    stale_after_ms~,
  )
}

///|
pub async fn daemon_run_saved_town(
  snapshot_path~ : String = @storage.default_snapshot_path(),
  book_catalog_path~ : String = @moonbook.default_catalog_path(),
  max_ticks~ : Int32 = 0,
  sleep_ms~ : Int32 = 1800000,
  preserve_supervisor~ : Bool = false,
  inline_under_supervisor~ : Bool = false,
) -> String {
  @town_runtime.daemon_run_saved_town(
    addons=@standard.addons(),
    allow_bootstrap=true,
    snapshot_path~,
    book_catalog_path~,
    max_ticks~,
    sleep_ms~,
    preserve_supervisor~,
    inline_under_supervisor~,
  )
}

///|
/// Describe MoonTown's manifest-owned civic synthesis capability to MoonFlow.
///
/// Static discovery never claims runtime health. The host publishes a
/// short-lived, evidence-bound health attestation before selection.
pub fn moonflow_adapter_capability_json() -> Json {
  @flow_adapter.capability_json()
}
