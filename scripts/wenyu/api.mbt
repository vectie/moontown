///|
fn[T : @json.ToJson] j(x : T) -> Json {
  @json.to_json(x)
}
