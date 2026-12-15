///|
fn supervised_output(input : String, receipt : Json) -> Json raise {
  guard receipt
    is {
      "contract": "moonproj.receipt.v1",
      "worker": "moonfish",
      "input_sha256": String(key),
      "output_sha256": String(hash),
      "reviewed": true,
      "result": data,
      ..
    } &&
    key == sha(input) &&
    hash == sha(data.stringify()) else {
    fail("Missing or changed supervised result")
  }
  data
}

///|
async fn supervised_result(path : String) -> Json {
  let file = path + ".supervision"
  let raw = @fs.read_file(path).text()
  let receipt = if @fs.exists(file) {
    @json.parse(@fs.read_file(file).text(), reject_duplicate_keys=true)
  } else {
    guard @env.get_env_var("MOONTOWN_MOONPROJ_BIN") is Some(bin) &&
      bin.has_prefix("/") else {
      fail("Set MOONTOWN_MOONPROJ_BIN")
    }
    @integration.run_json(bin, ["supervise", "moonfish", path])
  }
  supervised_output(raw, receipt)
}
