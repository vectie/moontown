///|
/// A small open conversation. Participation, ideas, questions and follow-ups
/// are optional. There are no seats reserved for domain reviewers. Each
/// participant sees the same prior history. Preserve caller order on return.
/// The caller owns data selection and any downstream project decisions.
async fn[T] converse(
  residents : Array[String],
  history : Array[T],
  speak : async (String, Array[T]) -> T?,
) -> Array[T] {
  guard residents.length() is (1..<=8) &&
    Set::from_array(residents).length() == residents.length() else {
    fail("Expected 1 to 8 distinct participants")
  }
  let slots : Array[T?] = Array::make(residents.length(), None)
  @async.with_task_group(group => {
    for i, name in residents {
      group.spawn_bg(no_wait=false, () => slots[i] = speak(name, history.copy()))
    }
  })
  let notes = []
  for slot in slots {
    if slot is Some(note) {
      notes.push(note)
    }
  }
  notes
}

///|
/// Stop at the absolute target, an operator pause or a silent wave. Publish
/// once per wave, before anything from it can influence a later reply.
pub async fn[T] explore(
  residents : Array[String],
  history : Array[T],
  completed~ : Int32,
  target~ : Int32,
  paused~ : async () -> Bool,
  speak~ : async (Int32, String, Array[T]) -> T?,
  publish~ : async (Int32, Array[T]) -> Unit,
) -> Unit {
  guard completed >= 0 && target > 0 && target - completed <= 32 else {
    fail("Invalid wave range")
  }
  if completed >= target {
    return
  }
  let memory = history.copy()
  for wave in (completed + 1)..<=target {
    if paused() {
      break
    }
    let visible = memory[(memory.length() - 14).max(0):].to_owned()
    let notes = converse(residents, visible, (name, prior) => {
      speak(wave, name, prior)
    })
    publish(wave, notes)
    if notes.is_empty() {
      break
    }
    memory.append(notes)
  }
}
