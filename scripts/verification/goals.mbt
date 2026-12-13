///|
fn update(
  goal : Json,
  changes : Map[String, Json],
  omit~ : String = "",
) -> Json {
  guard goal is Object(o) else { abort("Goal must be an object") }
  let m = o.copy()
  for k, v in changes {
    m[k] = v
  }
  if omit != "" {
    m.remove(omit)
  }
  j(m)
}

///|
fn Probe::baseline(self : Probe) -> Array[Json] raise {
  array(
    parse(read(self.source + "/assets/samples/goal-table/standing-goals.json")),
  )
}
