///|
/// Compatibility profile for the existing operator CLI and town facade.
pub fn addons(optional~ : Bool = false) -> @town_host.Addons raise {
  @town_host.Addons::new(
    [
      ..if optional {
        [@discovery.addon(), @factory.addon()]
      } else {
        []
      },
      @gate.addon(),
      ..@services.jobs(),
      @planbook.addon(),
      Report("live", (path, tick) => {
        @live_autonomy_runtime.record_saved_tick(
          path,
          tick.sequence,
          tick.summary,
        )
        @runtime_status.render_saved_town_status(snapshot_path=path)
      }),
      @visual.addon(),
    ],
  )
}
