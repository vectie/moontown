///|
const Tilemap = "../../src/ui/assets/tilemap"

///|
const Width = 256

///|
const Height = 144

///|
fn val(j : Json, k : String) -> Json {
  guard j is Object(fields) else { abort("Expected object for " + k) }
  fields[k]
}

///|
fn num(j : Json) -> Int32 {
  guard j is Number(n, ..) else { abort("Expected number") }
  n.to_int()
}

///|
fn str(j : Json) -> String {
  guard j is String(s) else { abort("Expected text") }
  s
}

///|
fn arr(j : Json) -> Array[Json] {
  guard j is Array(a) else { abort("Expected array") }
  a
}

///|
fn load(path : String) -> Json raise {
  @json.parse(
    @fs.read_file_to_string(path),
    reject_duplicate_keys=true,
    preserve_number_repr=true,
  )
}

///|
fn sha(raw : Bytes) -> String {
  @hex.encode(Bytes::from_array(@crypto.sha256(raw)[:])[:])
}

///|
fn mkdir(path : String) -> Unit raise {
  if path == "" || @fs.path_exists(path) {
    return
  }
  if path.rev_find("/") is Some(i) {
    mkdir(path[:i].to_owned())
  }
  @fs.create_dir(path)
}

///|
fn save(path : String, data : Bytes) -> Unit raise {
  if path.rev_find("/") is Some(i) {
    mkdir(path[:i].to_owned())
  }
  @fs.write_bytes_to_file(path, data)
}

///|
fn write(path : String, j : Json, pretty~ : Bool = true) -> Unit raise {
  let data = if pretty {
    j.stringify(indent=2, escape_slash=false)
  } else {
    j.stringify(escape_slash=false)
  }
  save(path, @utf8.encode(data + "\n"))
}

///|
fn labels(path : String) -> Array[String] raise {
  let rows = arr(val(load(path), "rows")).map(str)
  guard rows.length() == Height && rows.all(r => r.length() == Width) else {
    fail("Expected 256x144 reference grid")
  }
  rows
}

///|
fn main raise {
  let args = @env.args()
  let common = ["--source", "--semantic"]
  let options = match args.get(1) {
    Some("georef") => ["--controls", "--output", "--qa-image"]
    Some("transport") => ["--source-dir", "--output"]
    Some("roads") => common + ["--schematic", "--output"]
    Some("intersections") => common + ["--georef", "--preview", "--output"]
    Some("roofs") =>
      common +
      [
        "--roads", "--current", "--output-dir", "--neutral-spread", "--bright-min",
        "--mid-weight", "--tile-score-min", "--road-dilation", "--source-erosion",
        "--source-component-min-pixels", "--source-piece-min-pixels", "--min-anchor-evidence-pixels",
        "--min-anchor-evidence-ratio", "--max-legal-distance",
      ]
    _ => fail("Select roads, intersections, roofs, georef or transport")
  }
  if args.contains("--help") {
    println(args[1] + " options (each takes one value)\n" + options.join("\n"))
    return
  }
  let opts : Map[String, String] = Map([])
  for i = 2; i < args.length(); i = i + 2 {
    guard options.contains(args[i]) &&
      i + 1 < args.length() &&
      !opts.contains(args[i]) else {
      fail("Use --option value pairs")
    }
    opts[args[i]] = args[i + 1]
  }
  match args.get(1) {
    Some("intersections") => {
      let data = intersections(opts)
      let path = opts.get_or_default(
        "--output",
        Tilemap + "/wenyu_reference_intersections.json",
      )
      save(path, @utf8.encode(data.stringify(escape_slash=false)))
      println(val(data, "metrics").stringify(indent=2))
      println("Wrote " + path)
    }
    Some("roofs") => derive_roofs(opts)
    Some("georef") => generate_georef(opts)
    Some("transport") => generate_transport(opts)
    Some("roads") => {
      let data = build_roads(opts)
      let path = opts.get_or_default(
        "--output",
        Tilemap + "/wenyu_reference_roads.json",
      )
      write(path, data)
      println(val(data, "metrics").stringify(indent=2))
      println("Wrote " + path)
    }
    _ => fail("Select a Wenyu authoring tool")
  }
}
