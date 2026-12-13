///|
/// Independent fixture reader. Quoted newlines and doubled quotes remain data.
fn cells(data : Bytes, sep~ : Char = ',') -> Array[Array[String]] raise {
  let chars = decode(data).to_array()
  let rows = []
  let mut row = []
  let mut field = StringBuilder()
  let mut quoted = false
  let mut i = if chars.get(0) == Some('\u{feff}') { 1 } else { 0 }
  while i < chars.length() {
    let c = chars[i]
    i += 1
    if c == '"' {
      if quoted && chars.get(i) == Some('"') {
        field.write_char('"')
        i += 1
      } else {
        quoted = !quoted
      }
    } else if !quoted && (c == sep || c == '\r' || c == '\n') {
      row.push(field.to_string())
      field = StringBuilder()
      if c != sep {
        rows.push(row)
        row = []
        if c == '\r' && chars.get(i) == Some('\n') {
          i += 1
        }
      }
    } else {
      field.write_char(c)
    }
  }
  guard !quoted else { fail("Unterminated quoted field in fixture") }
  let last = field.to_string()
  if !row.is_empty() || !last.is_empty() {
    row.push(last)
    rows.push(row)
  }
  rows
}

///|
fn csv(
  rows : Array[Array[String]],
  sep~ : String = ",",
  bom~ : Bool = false,
) -> Bytes {
  fn escape(s : String) -> String {
    if s.contains(sep) ||
      s.contains("\n") ||
      s.contains("\r") ||
      s.contains("\"") {
      "\"" + s.replace_all(old="\"", new="\"\"") + "\""
    } else {
      s
    }
  }
  let b = StringBuilder()
  if bom {
    b.write_char('\u{feff}')
  }
  for row in rows {
    b.write_string(row.map(escape).join(sep))
    b.write_string("\r\n")
  }
  @utf8.encode(b.to_string())
}

///|
fn column(rows : Array[Array[String]], name : String) -> Int32 {
  for i, k in rows[0] {
    if k == name {
      return i
    }
  }
  abort("Missing column " + name)
}

///|
test "independent CSV and TSV fixture encoding preserves exact text" {
  let rows = [
    ["a", "b", "c"],
    ["001", "x\n制表\t", "\"q\",x"],
    ["", "a\r\nb", ""],
  ]
  assert_eq(cells(csv(rows)), rows)
  assert_eq(cells(csv(rows, sep="\t", bom=true), sep='\t'), rows)
  assert_true(
    try {
      ignore(cells(b"\"truncated"))
      false
    } catch {
      _ => true
    },
  )
}
