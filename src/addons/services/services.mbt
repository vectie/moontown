///|
fn service(
  kind : String,
  run : async (@town_host.TickContext) -> String,
) -> @town_host.Addon {
  Job(kind, (ctx, job) => {
    daemon_scheduled_job_event_for_summary(job, ctx.sequence, run(ctx))
  })
}

///|
/// The scheduler owns cadence. Each installed handler owns its product calls.
pub fn jobs() -> Array[@town_host.Addon] {
  [
    service(@scheduler.civic_pattern_job_kind(), ctx => {
      @civic_runtime.run_due_civic_communication_patterns(
        snapshot_path=ctx.snapshot_path,
        book_catalog_path=ctx.book_catalog_path,
        tick=ctx.sequence,
        run_inline=false,
      )
    }),
    service(@scheduler.civic_service_job_kind(), ctx => {
      @civic_runtime.reconcile_wenyu_civic_service_results(
        book_catalog_path=ctx.book_catalog_path,
      )
    }),
    service(@scheduler.book_quality_job_kind(), ctx => {
      @book_quality_runtime.write_book_quality_audit(
        book_catalog_path=ctx.book_catalog_path,
        snapshot_path=ctx.snapshot_path,
      )
    }),
    service(@scheduler.book_quality_review_job_kind(), ctx => {
      run_book_quality_review_cycle(ctx.book_catalog_path, ctx.snapshot_path)
    }),
    service(@scheduler.book_template_request_job_kind(), ctx => {
      @book_templates_runtime.process_book_template_requests(
        request_path=@book_templates.request_path_for_snapshot(
          ctx.snapshot_path,
        ),
        book_catalog_path=ctx.book_catalog_path,
        tick=ctx.sequence,
      )
    }),
    service(@scheduler.code_schedule_job_kind(), ctx => {
      @code_schedules.run_due_code_schedules(
        (@env.now() / 1000UL).reinterpret_as_int64(),
        ctx.book_catalog_path,
      )
    }),
  ]
}
