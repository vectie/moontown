///|
fn compact_single_line(summary : String, limit~ : Int32) -> String {
  let normalized = StringBuilder()
  for char in summary {
    if char == '\n' || char == '\r' || char == '\t' {
      normalized.write_char(' ')
    } else {
      normalized.write_char(char)
    }
  }
  let one_line = normalized.to_string().trim().to_owned()
  if one_line.length() <= limit {
    one_line
  } else {
    let builder = StringBuilder()
    let mut emitted = 0
    for char in one_line {
      if emitted >= limit {
        break
      }
      builder.write_char(char)
      emitted += 1
    }
    "\{builder.to_string()}..."
  }
}
