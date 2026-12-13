///|
#borrow(zip)
extern "c" fn unzip(zip : Bytes, size : Int32) -> Bytes = "moon_site_unzip"

///|
struct Asset {
  path : String
  mime : String
  start : Int32
  end : Int32
}

///|
struct Bundle {
  data : Bytes
  assets : Array[Asset]
}

///|
fn read_u32(data : Bytes, at : Int32) -> Int32 {
  data[at].to_int() |
  (data[at + 1].to_int() << 8) |
  (data[at + 2].to_int() << 16) |
  (data[at + 3].to_int() << 24)
}

///|
fn asset_path(path : String) -> Bool {
  path.length() <= 512 &&
  path
  .split("/")
  .all(part => {
    !part.is_empty() &&
    !part.has_prefix(".") &&
    part.all(c => {
      c >= ' ' &&
      c != '\u007f' &&
      c != '\\' &&
      c != '%' &&
      c != ':' &&
      c != '?' &&
      c != '#'
    })
  })
}

///|
fn mime(path : String) -> String {
  match path.split(".").last().unwrap_or("").to_owned().to_lower() {
    "html" | "htm" => "text/html; charset=utf-8"
    "css" => "text/css; charset=utf-8"
    "js" | "mjs" => "text/javascript; charset=utf-8"
    "json" | "gltf" | "map" | "webmanifest" => "application/json; charset=utf-8"
    "txt" => "text/plain; charset=utf-8"
    "svg" => "image/svg+xml"
    "png" => "image/png"
    "jpg" | "jpeg" => "image/jpeg"
    "gif" => "image/gif"
    "webp" => "image/webp"
    "avif" => "image/avif"
    "ico" => "image/x-icon"
    "woff" => "font/woff"
    "woff2" => "font/woff2"
    "wasm" => "application/wasm"
    "glb" => "model/gltf-binary"
    "mp4" => "video/mp4"
    "mp3" => "audio/mpeg"
    "ogg" => "audio/ogg"
    _ => "application/octet-stream"
  }
}

///|
fn unpack(zip : Bytes) -> Bundle raise {
  let data = unzip(zip, zip.length())
  let assets : Array[Asset] = []
  let seen : Set[String] = Set([])
  for offset = 0; offset < data.length(); {
    let length = read_u32(data, offset)
    let size = read_u32(data, offset + 4)
    let start = offset + 8 + length
    let end = start + size
    let path = @utf8.decode(data[offset + 8:start].to_owned())
    if !path.has_prefix("__MACOSX/") &&
      !path.has_suffix("/.DS_Store") &&
      path != ".DS_Store" {
      guard asset_path(path) && !seen.contains(path) else {
        raise Failure("invalid_zip_path")
      }
      seen.insert(path)
      assets.push({ path, mime: mime(path), start, end, })
    }
    continue end
  }
  guard !data.is_empty() else { raise Failure("invalid_zip") }
  guard assets.any(asset => {
    asset.path == "index.html" && asset.start < asset.end
  }) else {
    raise Failure("missing_index")
  }
  { data, assets, }
}
