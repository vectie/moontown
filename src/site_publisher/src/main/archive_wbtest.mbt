///|
test "ZIP preserves the original entry bytes and content type" {
  let zip = @base64.decode(
    "UEsDBAoAAAAAAB1XjF1H3dx5AgAAAAIAAAAKAAAAaW5kZXguaHRtbG9rUEsBAh4DCgAAAAAAHVeMXUfd3HkCAAAAAgAAAAoAAAAAAAAAAQAAAKSBAAAAAGluZGV4Lmh0bWxQSwUGAAAAAAEAAQA4AAAAKgAAAAAA",
  )
  let bundle = unpack(zip)
  assert_eq(bundle.assets.length(), 1)
  let asset = bundle.assets[0]
  assert_eq(asset.path, "index.html")
  assert_eq(asset.mime, "text/html; charset=utf-8")
  assert_eq(@utf8.decode(bundle.data[asset.start:asset.end].to_owned()), "ok")
}

///|
test "non-ZIP input fails validation" {
  assert_true(
    (Ok(unpack(@utf8.encode("wrong"))) catch { e => Err(e) })
    is Err(Failure("invalid_zip")),
  )
}

///|
test "asset paths are canonical and distinguish nested assets" {
  assert_true(asset_path("场景/画面 01.glb"))
  assert_eq(
    decode_route("%E5%9C%BA%E6%99%AF/fire%20light.js"),
    "场景/fire light.js",
  )
  for
    path in [
      "../index.html", "a//b.js", ".publisher/preview", "a/../b.css", "a\\b.js",
      "a/%2e/b",
    ] {
    assert_false(asset_path(path))
  }
  assert_true(
    (Ok(decode_route("a%2Fb")) catch { e => Err(e) })
    is Err(Failure("not_found")),
  )
}
