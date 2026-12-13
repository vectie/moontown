///|
/// Rebuild a public world from its postorder table. The browser and the
/// packer's round-trip assertion use the same implementation. The linker
/// supplies prototypes from this exact compiled model, including singleton
/// enum constructors. Never look up constructors from downloaded bytes.
pub fn unpack_world(rows : V, types : V) -> V {
  let objects : Array[V] = []
  let is_array = (item : V) => truth(call(global("Array"), "isArray", [item]))
  let decode = (item : V) => {
    if !is_array(item) {
      item
    } else if number(get(item, "length")) == 0 {
      missing
    } else {
      objects[number(get(item, "0")).to_int()]
    }
  }
  for row in entries(rows) {
    let tag = number(get(row, "0")).to_int()
    let count = number(get(row, "length")).to_int() - 1
    if tag == -1 {
      let array = construct(global("Array"), [value(count)])
      for i in 0..<count {
        let part = get(row, (i + 1).to_string())
        // [null] is an array hole. [] represents a present undefined value.
        if is_array(part) && equal(get(part, "0"), null_value) {
          continue
        }
        put(array, i.to_string(), decode(part)) |> ignore
      }
      objects.push(array)
    } else {
      let descriptor = get(types, tag.to_string())
      let keys = get(descriptor, "1")
      let canonical = get(descriptor, "2")
      let obj = if present(canonical) {
        canonical
      } else {
        call(global("Object"), "create", [get(descriptor, "0")])
      }
      for i in 0..<count {
        let key = text(get(keys, i.to_string()))
        put(obj, key, decode(get(row, (i + 1).to_string()))) |> ignore
      }
      objects.push(obj)
    }
  }
  objects.last().unwrap()
}
