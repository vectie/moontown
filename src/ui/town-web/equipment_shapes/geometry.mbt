///|
/// A profile point gives distance from the vertical axis and height.
priv struct Profile {
  radius : Double
  height : Double
}

///|
priv struct Surface {
  positions : Array[Double]
  uv : Array[Double]
  indices : Array[Int32]
}

///|
fn Surface::new() -> Surface {
  { positions: [], uv: [], indices: [], }
}

///|
fn Surface::vertex(
  self : Surface,
  x : Double,
  y : Double,
  z : Double,
  u : Double,
  v : Double,
) -> Unit {
  self.positions.push(x)
  self.positions.push(y)
  self.positions.push(z)
  self.uv.push(u)
  self.uv.push(v)
}

///|
fn Surface::finish(self : Surface, renderer : @bridge.V) -> @bridge.V {
  let mesh = @bridge.construct(@bridge.get(renderer, "BufferGeometry"), [])
  fn attribute(key : String, data : Array[Double], width : Int32) -> Unit {
    let array = FixedArray::makei(data.length(), i => @bridge.value(data[i]))
    let field = @bridge.construct(
      @bridge.get(renderer, "Float32BufferAttribute"),
      [@bridge.list(array), @bridge.value(width)],
    )
    @bridge.call(mesh, "setAttribute", [@bridge.value(key), field]) |> ignore
  }
  attribute("position", self.positions, 3)
  attribute("uv", self.uv, 2)
  if !self.indices.is_empty() {
    @bridge.call(mesh, "setIndex", [
      @bridge.list(
        FixedArray::makei(self.indices.length(), i => {
          @bridge.value(self.indices[i])
        }),
      ),
    ])
    |> ignore
  }
  @bridge.call(mesh, "computeVertexNormals", []) |> ignore
  @bridge.call(mesh, "computeBoundingBox", []) |> ignore
  @bridge.call(mesh, "computeBoundingSphere", []) |> ignore
  mesh
}

///|
const TURN = 6.283185307179586

///|
/// Keep the last ring separate so full turns retain a texture seam.
fn revolve(
  profile : Array[Profile],
  segments : Int32,
  start : Double,
  arc : Double,
) -> Surface {
  let mesh = Surface::new()
  let count = profile.length()
  guard count > 1 && segments > 0 else { return mesh }
  for i in 0..<=segments {
    let u = i.to_double() / segments.to_double()
    let theta = start + u * arc
    let x = @math.sin(theta)
    let z = @math.cos(theta)
    for j, p in profile {
      mesh.vertex(
        p.radius * x,
        p.height,
        p.radius * z,
        u,
        j.to_double() / (count - 1).to_double(),
      )
      if i < segments && j + 1 < count {
        let a = i * count + j
        let b = a + count
        mesh.indices.push(a)
        mesh.indices.push(b)
        mesh.indices.push(a + 1)
        mesh.indices.push(b)
        mesh.indices.push(b + 1)
        mesh.indices.push(a + 1)
      }
    }
  }
  mesh
}

///|
pub fn lathe(
  renderer : @bridge.V,
  points : @bridge.V,
  divisions : @bridge.V,
  angle : @bridge.V,
  sweep : @bridge.V,
) -> @bridge.V {
  let profile = @bridge.entries(points).map(point => Profile::{
    radius: @bridge.number(@bridge.get(point, "x")),
    height: @bridge.number(@bridge.get(point, "y")),
  })
  let slices = if @bridge.present(divisions) {
    @bridge.number(divisions).to_int()
  } else {
    12
  }
  let start = if @bridge.present(angle) { @bridge.number(angle) } else { 0.0 }
  let arc = if @bridge.present(sweep) {
    @bridge.number(sweep).clamp(min=0.0, max=TURN)
  } else {
    TURN
  }
  let result = revolve(profile, slices, start, arc).finish(renderer)
  @bridge.put(result, "parameters", @bridge.object([("points", points)]))
  |> ignore
  result
}

///|
/// Each face has independent vertices for flat shading of the grit.
fn grit(radius : Double) -> Surface {
  let mesh = Surface::new()
  let ring = [(radius, 0.0), (0.0, -radius), (-radius, 0.0), (0.0, radius)]
  for i in 0..<4 {
    let (x, z) = ring[i]
    let (nx, nz) = ring[(i + 1) % 4]
    mesh.vertex(x, 0.0, z, 0.0, 0.0)
    mesh.vertex(nx, 0.0, nz, 1.0, 0.0)
    mesh.vertex(0.0, radius, 0.0, 0.5, 1.0)
    mesh.vertex(nx, 0.0, nz, 1.0, 0.0)
    mesh.vertex(x, 0.0, z, 0.0, 0.0)
    mesh.vertex(0.0, -radius, 0.0, 0.5, 1.0)
  }
  mesh
}

///|
pub fn octahedron(renderer : @bridge.V, size : @bridge.V) -> @bridge.V {
  grit(if @bridge.present(size) { @bridge.number(size) } else { 1.0 }).finish(
    renderer,
  )
}

///|
/// Close numerical seams from the sine of a half turn on circular holes.
/// Snap only the planar extrusion coordinates within machine noise of zero.
pub fn extrude(ctor : @bridge.V, args : FixedArray[@bridge.V]) -> @bridge.V {
  let mesh = @bridge.construct(ctor, args)
  let position = @bridge.call(mesh, "getAttribute", [@bridge.value("position")])
  let count = @bridge.number(@bridge.get(position, "count")).to_int()
  fn snap(v : Double) -> Double {
    if v.abs() < 1.0e-13 {
      0.0
    } else {
      v
    }
  }
  for i in 0..<count {
    let index = @bridge.value(i)
    let x = @bridge.number(@bridge.call(position, "getX", [index]))
    let y = @bridge.number(@bridge.call(position, "getY", [index]))
    if snap(x) != x || snap(y) != y {
      @bridge.call(position, "setXY", [
        index,
        @bridge.value(snap(x)),
        @bridge.value(snap(y)),
      ])
      |> ignore
    }
  }
  mesh
}

///|
/// A deforming diaphragm needs interior vertices as well as the four corners.
fn grid(
  width : Double,
  height : Double,
  columns : Int32,
  rows : Int32,
) -> Surface {
  let mesh = Surface::new()
  guard rows > 0 && columns > 0 else { return mesh }
  for i in 0..<=rows {
    let v = i.to_double() / rows.to_double()
    for j in 0..<=columns {
      let u = j.to_double() / columns.to_double()
      mesh.vertex((u - 0.5) * width, (0.5 - v) * height, 0.0, u, 1.0 - v)
      if i < rows && j < columns {
        let a = i * (columns + 1) + j
        let b = a + columns + 1
        mesh.indices.push(a)
        mesh.indices.push(b)
        mesh.indices.push(a + 1)
        mesh.indices.push(b)
        mesh.indices.push(b + 1)
        mesh.indices.push(a + 1)
      }
    }
  }
  mesh
}

///|
pub fn plane(
  renderer : @bridge.V,
  width : Double,
  height : Double,
  columns : Int32,
  rows : Int32,
) -> @bridge.V {
  grid(width, height, columns, rows).finish(renderer)
}
