///|
struct Image {
  w : Int32
  h : Int32
  rgb : FixedArray[Byte]
}

///|
let crc_table : FixedArray[UInt32] = FixedArray::makei(256, i => {
  let mut c = i.reinterpret_as_uint()
  for _ in 0..<8 {
    c = if (c & 1U) == 1U { (c >> 1) ^ 0xedb88320U } else { c >> 1 }
  }
  c
})

///|
fn crc(bytes : BytesView) -> UInt32 {
  let mut c = 0xffffffffU
  for b in bytes {
    c = crc_table[((c ^ b.to_uint()) & 255U).reinterpret_as_int()] ^ (c >> 8)
  }
  c ^ 0xffffffffU
}

///|
fn uint32be(b : Bytes, i : Int32) -> UInt32 {
  (b[i].to_uint() << 24) |
  (b[i + 1].to_uint() << 16) |
  (b[i + 2].to_uint() << 8) |
  b[i + 3].to_uint()
}

///|
fn paeth(a : Int32, b : Int32, c : Int32) -> Int32 {
  let da = (b - c).abs()
  let db = (a - c).abs()
  let dc = (a + b - c - c).abs()
  if da <= db && da <= dc {
    a
  } else if db <= dc {
    b
  } else {
    c
  }
}

///|
fn read_png(path : String) -> Image raise {
  let raw = @fs.read_file_to_bytes(path)
  guard raw.length() > 32 && raw[:8] == b"\x89PNG\r\n\x1a\n"[:] else {
    fail("Invalid PNG signature")
  }
  let mut w = 0
  let mut h = 0
  let mut n = 3
  let data = Buffer()
  let mut i = 8
  while i < raw.length() {
    guard i + 12 <= raw.length() else { fail("Truncated PNG chunk") }
    let length = uint32be(raw, i).reinterpret_as_int()
    guard length >= 0 && length <= raw.length() - i - 12 else {
      fail("Invalid PNG chunk length")
    }
    let stop = i + 8 + length
    guard crc(raw[i + 4:stop]) == uint32be(raw, stop) else {
      fail("PNG checksum mismatch")
    }
    let kind = raw[i + 4:i + 8]
    if kind == b"IHDR"[:] {
      guard length == 13 && raw[i + 16] == 8 && raw[i + 20] == 0 else {
        fail("Expected non-interlaced RGB8 PNG")
      }
      w = uint32be(raw, i + 8).reinterpret_as_int()
      h = uint32be(raw, i + 12).reinterpret_as_int()
      guard w > 0 && w <= 12000 && h > 0 && h <= 12000 else {
        fail("Unsupported raster size")
      }
      n = match raw[i + 17] {
        2 => 3
        6 => 4
        _ => fail("Expected RGB or RGBA")
      }
    } else if kind == b"IDAT"[:] {
      data.write_bytesview(raw[i + 8:stop])
    } else if kind == b"IEND"[:] {
      break
    }
    i = stop + 4
  }
  let stride = w * n
  let size = (stride + 1) * h
  let stream = @zlib.decompress(data.to_bytes()[:], max_output_bytes=size)
  guard size > 0 && stream.length() == size else {
    fail("Incomplete PNG raster")
  }
  let rgb : FixedArray[Byte] = FixedArray::make(w * h * 3, 0)
  let row = FixedArray::make(stride, 0)
  let prev = FixedArray::make(stride, 0)
  for y in 0..<h {
    let base = y * (stride + 1)
    for offset in 0..<stride {
      let left = if offset < n { 0 } else { row[offset - n] }
      let up = prev[offset]
      let ul = if offset < n { 0 } else { prev[offset - n] }
      let prediction = match stream[base] {
        0 => 0
        1 => left
        2 => up
        3 => (left + up) / 2
        4 => paeth(left, up, ul)
        _ => fail("Unknown PNG filter")
      }
      let value = (prediction + stream[base + offset + 1].to_int()) & 255
      row[offset] = value
      if offset % n < 3 {
        rgb[(y * w + offset / n) * 3 + offset % n] = value.to_byte()
      }
    }
    for x in 0..<stride {
      prev[x] = row[x]
    }
  }
  { w, h, rgb, }
}

///|
fn Image::save_png(self : Image, path : String) -> Unit raise {
  let output = Buffer()
  output.write_bytesview(b"\x89PNG\r\n\x1a\n"[:])
  fn chunk(kind : Bytes, raw : Bytes) {
    output.write_int_be(raw.length())
    let section = kind + raw
    output.write_bytesview(section[:])
    output.write_uint_be(crc(section[:]))
  }
  let header = Buffer()
  header.write_int_be(self.w)
  header.write_int_be(self.h)
  header.write_bytesview(b"\x08\x02\x00\x00\x00"[:])
  chunk(b"IHDR", header.to_bytes())
  let pixels = Buffer()
  for y in 0..<self.h {
    pixels.write_byte(0)
    for x in 0..<(self.w * 3) {
      pixels.write_byte(self.rgb[y * self.w * 3 + x])
    }
  }
  chunk(b"IDAT", @zlib.compress(pixels.to_bytes()[:]))
  chunk(b"IEND", b"")
  save(path, output.to_bytes())
}
