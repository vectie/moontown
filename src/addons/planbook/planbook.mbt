///|
pub fn addon() -> @town_host.Addon {
  Tick("planbook", ctx => {
    let result = @planbook_runtime.run_planbook_daemon_phase(
      ctx.snapshot_path,
      ctx.book_catalog_path,
      dispatch_repair=!ctx.has_live_execution,
    )
    [
      @core.TownEvent::new(
        id="event-planbook-\{ctx.sequence}",
        kind="planbook",
        detail=result.planbook_summary,
      ),
      @core.TownEvent::new(
        id="event-planbook-repair-\{ctx.sequence}",
        kind="planbook-repair",
        detail=result.repair_summary,
      ),
    ]
  })
}
