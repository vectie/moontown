// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn golden_valley_assign_authored_building_id(
  existing : Array[GoldenValleyBuilding],
  next_sequence : Int32,
  building : GoldenValleyBuilding,
) -> (GoldenValleyBuilding, Int32) {
  match golden_valley_nonempty_authored_id(building) {
    Some(authored_id) if !golden_valley_authored_id_in_use(
        existing, authored_id,
      ) => {
      let following = match golden_valley_authored_id_sequence(authored_id) {
        Some(sequence) => next_sequence.max(sequence + 1)
        None => next_sequence.max(1)
      }
      ({ ..building, authored_id: Some(authored_id), }, following)
    }
    _ => {
      let sequence = golden_valley_next_free_authored_sequence(
        existing, next_sequence,
      )
      (
        {
          ..building,
          authored_id: Some(golden_valley_authored_id_for_sequence(sequence)),
        },
        sequence + 1,
      )
    }
  }
}
