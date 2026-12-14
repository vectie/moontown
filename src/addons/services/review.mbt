///|
async fn run_book_quality_review_cycle(
  book_catalog_path : String,
  snapshot_path : String,
) -> String {
  let bridge = @book_quality_runtime.reconcile_book_quality_repair_bridge(
    book_catalog_path~,
    snapshot_path~,
  )
  let dispatch = @book_quality_runtime.dispatch_next_book_quality_ai_review(
    book_catalog_path~,
    snapshot_path~,
    run_inline=false,
  )
  "\{bridge} \{dispatch}"
}
