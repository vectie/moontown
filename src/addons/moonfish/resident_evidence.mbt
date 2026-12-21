///|
/// Reuse the station's visibility-filtered, digest-checked materials. Keep
/// the current question in view and allow the resident to pick full records.
/// No filesystem names or tools from other workspaces enter this manifest.
fn evidence_material(material : Json, pages : Map[String, Json]) -> Json {
  guard material
    is { "shared": Object(shared), "your_recent_pages": Array(notes), .. } else {
    return material
  }
  let brief = shared.copy()
  for i, note in notes {
    pages["book/\{i+1}"] = note
  }
  for section in ["board", "library"] {
    guard shared.get(section) is Some(Array(items)) else { continue }
    let index : Array[Json] = []
    for i, row in items {
      let key = section + "/\{i+1}"
      pages[key] = row
      let head : Map[String, Json] = { "key": Json(key) }
      if row is Object(obj) {
        for field in ["by", "author", "id", "topic", "status", "day", "version"] {
          if obj.get(field) is Some(value) {
            head[field] = value
          }
        }
      }
      index.push(Json::object(head))
    }
    brief[section] = Json::array(index)
  }
  if shared.get("thread") is Some(Object(thread)) {
    let view = thread.copy()
    for field in ["inputs", "record", "result", "execution", "review"] {
      guard thread.get(field) is Some(value) && !(value is Null) else {
        continue
      }
      let key = "thread/" + field
      pages[key] = value
      view[field] = { "key": key }
    }
    brief["thread"] = Json::object(view)
  }
  {
    "shared": Json::object(brief),
    "recent_book_count": notes.length(),
    "evidence_access": "这是本次可见资料的目录。list_evidence 列出全部键，book/1 是最近的个人笔记。需要核对原始记录、数据或同伴方法时用 read_evidence 按 key 取阅。只根据实际读到的内容做判断。",
  }
}
