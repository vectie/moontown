///|
test "lathe keeps the angular opening and winding at each station" {
  let profile : Array[Profile] = [
    { radius: 2.0, height: 0.0, },
    { radius: 2.0, height: 1.0, },
  ]
  let shape = revolve(profile, 4, 0.0, TURN / 4.0)
  assert_eq(shape.positions.length(), 30)
  assert_eq(shape.indices.length(), 24)
  assert_eq(shape.uv.length(), 20)
  assert_eq(shape.indices[0], 0)
  assert_eq(shape.indices[1], 2)
  assert_eq(shape.indices[2], 1)
  assert_true((shape.positions[2] - 2.0).abs() < 1.0e-12)
  assert_true((shape.positions[24] - 2.0).abs() < 1.0e-12)
  assert_true(shape.positions[26].abs() < 1.0e-12)
  assert_true(shape.indices.all(i => i >= 0 && i < 10))
}

///|
test "inspection grit has eight independent nondegenerate faces" {
  let mesh = grit(0.07)
  assert_eq(mesh.positions.length(), 8 * 3 * 3)
  assert_eq(mesh.uv.length(), 8 * 3 * 2)
  for triangle in 0..<8 {
    let i = triangle * 9
    let p = mesh.positions
    let outward = (p[i + 2] * p[i + 3] - p[i] * p[i + 5]) * p[i + 7]
    assert_true(outward > 0.0)
  }
}

///|
test "the deformable diaphragm has an interior vertex at the seat" {
  let mesh = grid(0.45, 0.34, 24, 16)
  assert_eq(mesh.positions.length(), 25 * 17 * 3)
  assert_eq(mesh.indices.length(), 24 * 16 * 6)
  let center = (8 * 25 + 12) * 3
  assert_eq(mesh.positions[center], 0.0)
  assert_eq(mesh.positions[center + 1], 0.0)
  assert_true(mesh.indices.all(i => i >= 0 && i < 25 * 17))
}

///|
test "batching keys distinguish geometries even without host numeric ids" {
  let a = @bridge.object([])
  let b = @bridge.object([])
  let paint = @bridge.object([])
  let mesh = (shape : @bridge.V) => {
    @bridge.object([("geometry", shape), ("material", paint)])
  }
  let first = batch_key(mesh(a))
  assert_true(@bridge.equal(first, batch_key(mesh(a))))
  assert_false(@bridge.equal(first, batch_key(mesh(b))))
}
