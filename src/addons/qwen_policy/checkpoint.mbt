///|
const SOURCE_SHA : String = "7ad456cde15e2595153a58985c5fc7adc7173f0d848b1b80d83d8cb65d4c82b7"

///|
const WIDTH : Int32 = 2048

///|
fn bf16(b : Bytes, at : Int32) -> Double {
  Float::reinterpret_from_int(
    (b[at].to_int() << 16) | (b[at + 1].to_int() << 24),
  ).to_double()
}

///|
fn round_bf16(v : Double) -> Int32 {
  let bits = Float::from_double(v).reinterpret_as_int()
  ((bits + 0x7fff + ((bits >> 16) & 1)) >> 16) & 0xffff
}

///|
fn merge(head : Bytes, b : Array[Double]) -> Bytes raise {
  guard head.length() == DIM * WIDTH * 2 &&
    b.length() == DIM * 4 &&
    b.iter().all(v => v.abs() < 100.0) else {
    fail("Invalid low rank factors")
  }
  let mean = Array::make(WIDTH, 0.0)
  for j in 0..<DIM {
    for d in 0..<WIDTH {
      mean[d] += bf16(head, 2 * (j * WIDTH + d)) / DIM.to_double()
    }
  }
  let patch = Array::make(WIDTH * 2 * 4, b'\x00')
  for action in 0..<4 {
    for d in 0..<WIDTH {
      let mut value = bf16(head, 2 * ((FIRST + action) * WIDTH + d))
      for j in 0..<DIM {
        let component = bf16(head, 2 * (j * WIDTH + d)) - mean[d]
        value += component * b[j * 4 + action] / PROJECTION_SCALE
      }
      guard value.abs() < 4.0 else { fail("Invalid candidate") }
      let word = round_bf16(value)
      let at = (action * WIDTH + d) * 2
      patch[at] = (word & 255).to_byte()
      patch[at + 1] = (word >> 8).to_byte()
    }
  }
  Bytes::from_array(patch)
}

///|
async fn hash_file(path : String) -> String {
  let r = @shell.Cmd("sha256sum", ["--", path]).output()
  r.check()
  r.stdout()[:64].to_owned()
}

///|
/// Copy only the one affected shard, exclusively. No path inside the
/// source checkpoint is opened for writing. Check the header and offsets.
async fn install(
  source : String,
  adapter : String,
  parent : String,
  out : String,
) -> Unit {
  let model : Adapter = @json.from_json(read_json(adapter))
  guard model.parent == parent && hash_file(source) == SOURCE_SHA else {
    fail("Unexpected parent generation")
  }
  let f = @fs.open(source, mode=ReadOnly)
  defer f.close()
  let header = f.read_exactly(8)
  let mut length = 0
  for i in 0..<4 {
    length = length | (header[i].to_int() << (8 * i))
  }
  guard length == 60944 &&
    @json.parse(@utf8.decode(f.read_exactly(length)))
    is {
      "lm_head.weight": {
        "dtype": "BF16",
        "shape": [248320, 2048],
        "data_offsets": [0, 1017118720],
        ..
      },
      ..
    } else {
    fail("Unsupported lm_head layout")
  }
  let start = (length + 8).to_int64()
  let original = f.read_exactly_at(DIM * WIDTH * 2, position=start)
  let patch = merge(original, model.b)
  let offset = FIRST * WIDTH * 2
  let mut changed = 0
  for i in 0..<(4 * WIDTH) {
    let p = 2 * i
    if patch[p] != original[p + offset] ||
      patch[p + 1] != original[p + offset + 1] {
      changed += 1
    }
  }
  guard changed > 0 else { fail("No BF16 changes") }
  let target = @fs.open(
    out,
    mode=ReadWrite,
    create_mode=CreateNew,
    permission=0o600,
  )
  defer target.close()
  let size = f.size()
  let mut pos = 0L
  while pos < size {
    let count = if size - pos > 4194304L {
      4194304
    } else {
      (size - pos).to_int()
    }
    target.write_at(f.read_exactly_at(count, position=pos), position=pos)
    pos += count.to_int64()
  }
  let address = start + offset.to_int64()
  target.write_at(patch, position=address)
  target.sync()
  guard target.size() == size &&
    target.read_exactly_at(patch.length(), position=address) == patch else {
    fail("Failed shard readback")
  }
  let result : Json = {
    "parent": parent,
    "adapter": hash_file(adapter),
    "source": SOURCE_SHA,
    "shard": hash_file(out),
    "changed_bf16": changed,
    "offset": address.to_int(),
    "length": patch.length(),
    "patch": digest(patch),
  }
  println(result.stringify())
}
