///|
struct Corridor {
  a : String
  b : String
  path : Array[Int32]
  rank : Int32
}

///|
fn pair(a : Int32, b : Int32) -> (Int32, Int32) {
  (a.min(b), a.max(b))
}

///|
/// Exact source pixels seed one multi-source breadth-first search. Equal
/// distances resolve in point order. Adjacent labels meet on the least-cost
/// source step, with row-major tie breaking for both step and descent.
fn trace_routes(
  s : Mask,
  points : Array[Junction],
) -> Map[(Int32, Int32), Array[Int32]] raise {
  let distance = FixedArray::make(s.bits.length(), 0x7fffffff)
  let owner = FixedArray::make(s.bits.length(), -1)
  let queue = []
  for i, seed in points {
    guard s.bits[seed.p] == 1 && owner[seed.p] == -1 else {
      fail("Invalid skeleton seed")
    }
    distance[seed.p] = 0
    owner[seed.p] = i
    queue.push(seed.p)
  }
  for i = 0; i < queue.length(); i = i + 1 {
    let p = queue[i]
    let next = distance[p] + 1
    around(s, p, q => {
      if s.bits[q] == 1 &&
        (next < distance[q] || (next == distance[q] && owner[p] < owner[q])) {
        distance[q] = next
        owner[q] = owner[p]
        queue.push(q)
      }
    })
  }
  let meetings : Map[(Int32, Int32), (Int32, Int32, Int32)] = Map([])
  for p, bit in s.bits {
    if bit == 0 || owner[p] < 0 {
      continue
    }
    around(s, p, q => {
      if q > p && owner[q] >= 0 && owner[p] != owner[q] {
        let key = pair(owner[p], owner[q])
        let cost = (distance[p] + distance[q] + 1, p, q)
        if !meetings.contains(key) || cost < meetings[key] {
          meetings[key] = cost
        }
      }
    })
  }
  fn trace(start : Int32) -> Array[Int32] raise {
    let route = [start]
    let mut p = start
    while distance[p] > 0 {
      let mut candidate = s.bits.length()
      around(s, p, q => {
        if owner[q] == owner[start] && distance[q] == distance[p] - 1 {
          candidate = candidate.min(q)
        }
      })
      guard candidate < s.bits.length() else { fail("No skeleton descent") }
      p = candidate
      route.push(p)
    }
    guard p == points[owner[start]].p else {
      fail("Synthetic geodesic endpoint")
    }
    route
  }
  let routes = Map([])
  for key, step in meetings {
    let path = trace(step.1).rev()
    path.append(trace(step.2))
    if owner[path[0]] != key.0 {
      path.rev_in_place()
    }
    guard points[key.0].p == path[0] && points[key.1].p == path.last().unwrap() else {
      fail("Route endpoints changed")
    }
    routes[key] = path
  }
  routes
}

///|
/// Physical pixel segments form a union. Split only at a verified seed or a
/// change in degree. Every component contains its endpoint seeds because the
/// union consists exclusively of complete seed-to-seed paths.
fn compress_routes(
  s : Mask,
  points : Array[Junction],
  rank : Array[Int32],
) -> (Array[Json], Array[Corridor], Int32, Int32) raise {
  let routes = trace_routes(s, points)
  let segments : Map[(Int32, Int32), Int32] = Map([])
  let graph : Map[Int32, Array[Int32]] = Map([])
  let names : Map[Int32, String] = Map([])
  for i, point in points {
    names[point.p] = label_id("junction", i)
  }
  for nodes, path in routes {
    let level = rank[nodes.0].max(rank[nodes.1])
    for i in 1..<path.length() {
      let a = path[i - 1]
      let b = path[i]
      let key = pair(a, b)
      if !segments.contains(key) {
        if !graph.contains(a) {
          graph[a] = []
        }
        if !graph.contains(b) {
          graph[b] = []
        }
        graph[a].push(b)
        graph[b].push(a)
      }
      segments[key] = level.max(segments.get_or_default(key, 0))
    }
  }
  let sources = graph.keys().to_array()
  sources.sort()
  let nodes : Array[Json] = []
  for p in sources {
    if !names.contains(p) && graph[p].length() != 2 {
      let id = label_id("routing", nodes.length())
      names[p] = id
      let (x, y) = project_millis(s, p)
      nodes.push({
        "id": id,
        "xMillis": x,
        "yMillis": y,
        "reason": "source-branch",
      })
    }
  }
  let visited : Map[(Int32, Int32), Bool] = Map([])
  let edges : Array[Corridor] = []
  let undirected : Map[(String, String), Bool] = Map([])
  for start in sources {
    if !names.contains(start) {
      continue
    }
    for next in graph[start] {
      if visited.contains(pair(start, next)) {
        continue
      }
      let path = [start]
      let mut p = start
      let mut q = next
      let mut level = 0
      while true {
        let segment = pair(p, q)
        guard !visited.contains(segment) else {
          fail("Repeated physical segment")
        }
        visited[segment] = true
        level = level.max(segments[segment])
        path.push(q)
        if names.contains(q) {
          break
        }
        let candidates = graph[q]
        guard candidates.length() == 2 else {
          fail("Unexpected corridor branch")
        }
        let successor = if candidates[0] == p {
          candidates[1]
        } else {
          candidates[0]
        }
        p = q
        q = successor
      }
      if names[start].lexical_compare(names[q]) > 0 {
        path.rev_in_place()
      }
      let a = names[path[0]]
      let b = names[path.last().unwrap()]
      guard a.lexical_compare(b) < 0 && !undirected.contains((a, b)) else {
        fail("Self-loop or parallel corridor")
      }
      undirected[(a, b)] = true
      edges.push({ a, b, path, rank: level, })
    }
  }
  guard visited.length() == segments.length() else {
    fail("Incomplete geodesic partition")
  }
  edges.sort_by((left, right) => {
    if left.a == right.a {
      left.b.lexical_compare(right.b)
    } else {
      left.a.lexical_compare(right.a)
    }
  })
  let mut missing = 0
  for point in points {
    guard graph.contains(point.p) && graph[point.p].length() <= point.arms else {
      fail("Invalid junction degree")
    }
    missing += point.arms - graph[point.p].length()
  }
  let mut count = 0
  let seen = Set([])
  for seed in sources {
    if seen.contains(seed) {
      continue
    }
    count += 1
    let stack = [seed]
    seen.insert(seed)
    while stack.pop() is Some(p) {
      for q in graph[p] {
        if !seen.contains(q) {
          seen.insert(q)
          stack.push(q)
        }
      }
    }
  }
  (nodes, edges, missing, count)
}

///|
fn Mask::enclosed(self : Mask) -> Array[Array[Int32]] {
  let land = Mask::make(self.w, self.h)
  for i, bit in self.bits {
    if bit == 0 {
      land.bits[i] = 1
    }
  }
  land
  .components(dirs=cardinal)
  .filter(group => !group.any(p => self.border(p)))
}

///|
fn Mask::join_diagonals(self : Mask, major? : Mask) -> Unit {
  let mut changed = true
  while changed {
    changed = false
    for y in 0..<(self.h - 1) {
      for x in 0..<(self.w - 1) {
        let i = y * self.w + x
        let nw = self.bits[i]
        let ne = self.bits[i + 1]
        let sw = self.bits[i + self.w]
        let se = self.bits[i + self.w + 1]
        if nw == 1 && se == 1 && ne == 0 && sw == 0 {
          self.bits[i + 1] = 1
          if major is Some(m) {
            m.bits[i + 1] = m.bits[i] * m.bits[i + self.w + 1]
          }
          changed = true
        }
        if nw == 0 && se == 0 && ne == 1 && sw == 1 {
          self.bits[i] = 1
          if major is Some(m) {
            m.bits[i] = m.bits[i + self.w] * m.bits[i + 1]
          }
          changed = true
        }
      }
    }
  }
}
