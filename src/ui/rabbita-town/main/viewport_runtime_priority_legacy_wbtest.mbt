// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn find_priority_book_task_by_ids(
  tasks : Array[@core.TownTask],
  book_ids : Array[String],
) -> @core.TownTask? {
  let mut best : @core.TownTask? = None
  let mut best_priority = no_runtime_candidate_priority()
  for task in tasks {
    if !task_matches_any_book_id(task, book_ids) {
      continue
    }
    let priority = @ui.runtime_task_priority_for_id(task.id)
    if priority_beats(priority, best_priority) {
      best_priority = priority
      best = Some(task)
    }
  }
  best
}

///|
fn no_runtime_candidate_priority() -> Int32 {
  999
}

///|
fn priority_beats(candidate : Int32, current : Int32) -> Bool {
  candidate < current
}

///|
fn task_matches_any_book_id(
  task : @core.TownTask,
  book_ids : Array[String],
) -> Bool {
  matches_any_book_id(task.book_id, book_ids)
}

///|
fn matches_any_book_id(book_id : String, candidates : Array[String]) -> Bool {
  for candidate in candidates {
    if book_id == candidate {
      return true
    }
  }
  false
}
