///|
/// Preserve every PNG byte except the lossless compression and framing of
/// consecutive IDAT chunks. Keep smaller original streams verbatim. No pixel
/// conversion, resampling, palette changes or replacement of source assets.
fn pack_png(input : @bridge.V, zlib : @bridge.V) -> @bridge.V {
  let size = (b : @bridge.V) => {
    @bridge.number(@bridge.get(b, "length")).to_int()
  }
  let at = (b : @bridge.V, i : Int32) => {
    @bridge.call(b, "readUInt32BE", [@bridge.value(i)])
  }
  let slice = (start : Int32, stop : Int32) => {
    @bridge.call(input, "subarray", [@bridge.value(start), @bridge.value(stop)])
  }
  let concat = (parts : FixedArray[@bridge.V]) => {
    @bridge.call(@bridge.global("Buffer"), "concat", [@bridge.list(parts)])
  }
  guard size(input) > 32 &&
    @bridge.number(at(input, 0)) == 2303741511.0 &&
    @bridge.number(at(input, 4)) == 218765834.0 else {
    return input
  }
  let mut cursor = 8
  let mut first = -1
  let pieces = []
  while cursor + 12 <= size(input) {
    let length = @bridge.number(at(input, cursor)).to_int()
    guard length >= 0 && length <= size(input) - cursor - 12 else {
      return input
    }
    if @bridge.number(at(input, cursor + 4)) == 1229209940.0 {
      if first < 0 {
        first = cursor
      }
      let checksum = @bridge.call(zlib, "crc32", [
        slice(cursor + 4, cursor + 8 + length),
      ])
      guard @bridge.equal(checksum, at(input, cursor + 8 + length)) else {
        abort("Corrupt PNG image data")
      }
      pieces.push(slice(cursor + 8, cursor + 8 + length))
    } else if first >= 0 {
      break
    }
    cursor += length + 12
  }
  guard first >= 0 else { return input }
  let data = concat(FixedArray::from_array(pieces[:]))
  let raw = @bridge.call(zlib, "inflateSync", [data])
  let mut best = data
  for strategy in [0, 1] {
    let candidate = @bridge.call(zlib, "deflateSync", [
      raw,
      @bridge.object([
        ("level", @bridge.value(9)),
        ("strategy", @bridge.value(strategy)),
      ]),
    ])
    if size(candidate) < size(best) {
      best = candidate
    }
  }
  if size(best) + 12 >= cursor - first {
    return input
  }
  guard @bridge.truth(
    @bridge.call(raw, "equals", [@bridge.call(zlib, "inflateSync", [best])]),
  ) else {
    abort("PNG round trip mismatch")
  }
  let word = (n : @bridge.V) => {
    let buffer = @bridge.call(@bridge.global("Buffer"), "alloc", [
      @bridge.value(4),
    ])
    @bridge.call(buffer, "writeUInt32BE", [n]) |> ignore
    buffer
  }
  let chunk = concat([slice(first + 4, first + 8), best])
  concat([
    slice(0, first),
    word(@bridge.value(size(best))),
    chunk,
    word(@bridge.call(zlib, "crc32", [chunk])),
    slice(cursor, size(input)),
  ])
}
