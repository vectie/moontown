///|
/// Keep the authored paths and tool profiles available to the inspection UI.
pub fn tube(ctor : @bridge.V, args : FixedArray[@bridge.V]) -> @bridge.V {
  let result = @bridge.construct(ctor, args)
  @bridge.put(result, "parameters", @bridge.object([("path", args[0])]))
  |> ignore
  result
}

///|
pub fn sphere(ctor : @bridge.V, args : FixedArray[@bridge.V]) -> @bridge.V {
  let result = @bridge.construct(ctor, args)
  @bridge.put(
    result,
    "parameters",
    @bridge.object([
      ("radius", if args.length() > 0 { args[0] } else { @bridge.value(1) }),
    ]),
  )
  |> ignore
  result
}

///|
fn coord(p : @bridge.V, key : String) -> Double {
  @bridge.number(@bridge.get(p, key))
}

///|
fn has(p : @bridge.V, key : String) -> Bool {
  @bridge.present(@bridge.get(p, key))
}

///|
fn norm(a : @bridge.V, b : @bridge.V) -> Double {
  let mut sum = coord(a, "x") * coord(b, "x") + coord(a, "y") * coord(b, "y")
  if has(a, "z") {
    sum += coord(a, "z") * coord(b, "z")
  }
  if has(a, "w") {
    sum += coord(a, "w") * coord(b, "w")
  }
  sum
}

///|
fn lookup(node : @bridge.V, key : String, target : @bridge.V) -> @bridge.V {
  let found = @bridge.list([])
  @bridge.call(node, "traverse", [
    @bridge.value((item : @bridge.V) => {
      if @bridge.equal(@bridge.get(item, key), target) {
        @bridge.call(found, "push", [item]) |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  found
}

///|
fn slerp(a : @bridge.V, b : @bridge.V, t : Double) -> @bridge.V {
  let dot = norm(a, b)
  let angle = @math.acos(dot.abs().clamp(min=0.0, max=1.0))
  let (wa, wb) = if angle < 1.0e-7 {
    (1.0 - t, t)
  } else {
    (
      @math.sin((1.0 - t) * angle) / @math.sin(angle),
      @math.sin(t * angle) / @math.sin(angle),
    )
  }
  let scale = if dot < 0.0 { -wb } else { wb }
  fn mix(k : String) -> @bridge.V {
    @bridge.value(wa * coord(a, k) + scale * coord(b, k))
  }
  @bridge.call(
    @bridge.call(a, "set", [mix("x"), mix("y"), mix("z"), mix("w")]),
    "normalize",
    [],
  )
}

///|
/// Convert fractional distance to a path parameter. Cache cumulative lengths
/// per immutable display path so the moving particles share a single table.
fn sample(curve : @bridge.V, u : Double) -> @bridge.V {
  let divisions = 200
  fn point(t : Double) -> @bridge.V {
    @bridge.call(curve, "getPoint", [@bridge.value(t)])
  }
  let lengths : FixedArray[Double] = if has(curve, "moonTownArcLengths") {
    @bridge.get(curve, "moonTownArcLengths").cast()
  } else {
    let table = FixedArray::make(divisions + 1, 0.0)
    let mut previous = point(0.0)
    for i in 1..<=divisions {
      let next = point(i.to_double() / divisions.to_double())
      table[i] = table[i - 1] +
        @bridge.number(@bridge.call(next, "distanceTo", [previous]))
      previous = next
    }
    @bridge.put(curve, "moonTownArcLengths", @bridge.value(table)) |> ignore
    table
  }
  let distance = u.clamp(min=0.0, max=1.0) * lengths[divisions]
  let mut lo = 0
  let mut hi = divisions
  while hi > lo + 1 {
    let mid = (hi + lo) / 2
    if lengths[mid] <= distance {
      lo = mid
    } else {
      hi = mid
    }
  }
  let gap = lengths[hi] - lengths[lo]
  let part = if gap > 0.0 { (distance - lengths[lo]) / gap } else { 0.0 }
  point((lo.to_double() + part) / divisions.to_double())
}

///|
/// Adapter calls are confined to the equipment modules. No global prototype
/// changes are necessary when an equipment viewer is embedded in another app.
pub fn call(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  match key {
    "getObjectById" => dispatch_get_object_by_id(item, key, args)
    "getObjectsByProperty" => dispatch_get_objects_by_property(item, key, args)
    "getStyle" => dispatch_get_style(item, key, args)
    "getPointAt" => dispatch_get_point_at(item, key, args)
    "getTangentAt" => dispatch_get_tangent_at(item, key, args)
    "length" => dispatch_length(item, key, args)
    "add" | "sub" | "lerp" | "lerpVectors" | "addScaledVector" =>
      dispatch_add(item, key, args)
    "normalize" | "multiplyScalar" => dispatch_normalize(item, key, args)
    "equals" => dispatch_equals(item, key, args)
    "reflect" => dispatch_reflect(item, key, args)
    "slerp" => dispatch_slerp(item, key, args)
    "angleTo" => dispatch_angle_to(item, key, args)
    "setZ" => dispatch_set_z(item, key, args)
    "intersectsBox" => dispatch_intersects_box(item, key, args)
    "getWorldQuaternion" => dispatch_get_world_quaternion(item, key, args)
    "attach" => dispatch_attach(item, key, args)
    _ => @bridge.call(item, key, args)
  }
}

///|
pub fn checked_call(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V raise {
  @bridge.checked(() => call(item, key, args))
}

///|
pub fn dispatch_get_object_by_id(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }
  @bridge.get(lookup(item, "id", args[0]), "0")
}

///|
pub fn dispatch_get_objects_by_property(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }
  lookup(item, @bridge.text(args[0]), args[1])
}

///|
pub fn dispatch_get_style(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }
  @bridge.value(
    "#" +
    @bridge.text(
      @bridge.call(
        @bridge.call(@bridge.call(item, "getHex", []), "toString", [
          @bridge.value(16),
        ]),
        "padStart",
        [@bridge.value(6), @bridge.value("0")],
      ),
    ),
  )
}

///|
pub fn dispatch_get_point_at(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }

  let p = sample(item, @bridge.number(args[0]))
  if args.length() > 1 {
    @bridge.call(args[1], "copy", [p])
  } else {
    p
  }
}

///|
pub fn dispatch_get_tangent_at(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }

  let t = @bridge.number(args[0])
  let a = sample(item, t - 0.0001)
  let b = sample(item, t + 0.0001)
  @bridge.call(@bridge.call(b, "sub", [a]), "normalize", [])
}

///|
pub fn dispatch_length(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }
  @bridge.value(norm(item, item).sqrt())
}

///|
pub fn dispatch_add(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }

  let a = if key == "lerpVectors" { args[0] } else { item }
  let b = if key == "lerpVectors" { args[1] } else { args[0] }
  let factor = match key {
    "add" => 1.0
    "sub" => -1.0
    "lerpVectors" => @bridge.number(args[2])
    _ => @bridge.number(args[1])
  }
  fn combine(k : String) -> @bridge.V {
    let base = coord(a, k)
    let delta = if key == "lerp" || key == "lerpVectors" {
      coord(b, k) - base
    } else {
      coord(b, k)
    }
    @bridge.value(base + delta * factor)
  }
  @bridge.call(item, "set", [combine("x"), combine("y")])
}

///|
pub fn dispatch_normalize(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }

  let scale = if key == "normalize" {
    let length = norm(item, item).sqrt()
    if length > 0.0 {
      1.0 / length
    } else {
      1.0
    }
  } else {
    @bridge.number(args[0])
  }
  @bridge.call(item, "set", [
    @bridge.value(coord(item, "x") * scale),
    @bridge.value(coord(item, "y") * scale),
  ])
}

///|
pub fn dispatch_equals(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }
  @bridge.value(
    ["x", "y", "z", "w"].all(k => {
      @bridge.equal(@bridge.get(item, k), @bridge.get(args[0], k))
    }),
  )
}

///|
pub fn dispatch_reflect(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }
  @bridge.call(item, "addScaledVector", [
    args[0],
    @bridge.value(-2.0 * norm(item, args[0])),
  ])
}

///|
pub fn dispatch_slerp(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }
  slerp(item, args[0], @bridge.number(args[1]))
}

///|
pub fn dispatch_angle_to(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }

  let b = args[0]
  let dot = norm(item, b)
  let length = (norm(item, item) * norm(b, b)).sqrt()
  let unit = if length == 0.0 {
    0.0
  } else {
    (dot / length).clamp(min=-1.0, max=1.0)
  }
  @bridge.value(
    if has(item, "w") {
      2.0 * @math.acos(unit.abs())
    } else {
      @math.acos(unit)
    },
  )
}

///|
pub fn dispatch_set_z(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }
  @bridge.call(item, "setXYZ", [
    args[0],
    @bridge.call(item, "getX", [args[0]]),
    @bridge.call(item, "getY", [args[0]]),
    args[1],
  ])
}

///|
pub fn dispatch_intersects_box(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }
  @bridge.value(
    ["x", "y", "z"].all(k => {
      coord(@bridge.get(item, "min"), k) <=
      coord(@bridge.get(args[0], "max"), k) &&
      coord(@bridge.get(item, "max"), k) >=
      coord(@bridge.get(args[0], "min"), k)
    }),
  )
}

///|
pub fn dispatch_get_world_quaternion(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }

  @bridge.call(item, "updateWorldMatrix", [
    @bridge.value(true),
    @bridge.value(false),
  ])
  |> ignore
  let pos = @bridge.call(@bridge.get(item, "position"), "clone", [])
  let scale = @bridge.call(@bridge.get(item, "scale"), "clone", [])
  @bridge.call(@bridge.get(item, "matrixWorld"), "decompose", [
    pos,
    args[0],
    scale,
  ])
  |> ignore
  args[0]
}

///|
pub fn dispatch_attach(
  item : @bridge.V,
  key : String,
  args : FixedArray[@bridge.V],
) -> @bridge.V {
  if has(item, key) {
    return @bridge.call(item, key, args)
  }

  let child = args[0]
  let flags : FixedArray[@bridge.V] = [
    @bridge.value(true),
    @bridge.value(false),
  ]
  @bridge.call(item, "updateWorldMatrix", flags) |> ignore
  @bridge.call(child, "updateWorldMatrix", flags) |> ignore
  let matrix = @bridge.call(
    @bridge.call(@bridge.get(item, "matrixWorld"), "clone", []),
    "invert",
    [],
  )
  @bridge.call(matrix, "multiply", [@bridge.get(child, "matrixWorld")])
  |> ignore
  @bridge.call(matrix, "decompose", [
    @bridge.get(child, "position"),
    @bridge.get(child, "quaternion"),
    @bridge.get(child, "scale"),
  ])
  |> ignore
  @bridge.call(item, "add", [child]) |> ignore
  @bridge.call(child, "updateWorldMatrix", [
    @bridge.value(false),
    @bridge.value(true),
  ])
  |> ignore
  item
}
