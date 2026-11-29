// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn analytics_wrap_index(day_index : Int32, length : Int32) -> Int32 {
  let raw = day_index % length
  if raw < 0 {
    raw + length
  } else {
    raw
  }
}
