///|
fn plan_example() -> Proposal {
  {
    a: "hot",
    x: 1,
    b: "wide",
    y: 1,
    exit: "1330",
    metric: "win",
    direction: 1,
    reason: "价量交互",
    answer: "-",
  }
}

///|
fn quad_sample(hits : Array[Int32], n : Int32) -> Array[QuoteDay] {
  let rows = []
  for i in 0..<n {
    for j in 0..<4 {
      let flags : Map[String, Bool] = Map([])
      for f in signals {
        flags[f] = false
      }
      flags["hot"] = j >= 2
      flags["wide"] = j % 2 == 1
      rows.push({
        date: "sample",
        flags,
        early: if i < hits[j] {
          25.0
        } else {
          -10.0
        },
        late: 15.0,
      })
    }
  }
  rows
}

///|
test "a filter that merely drops trades earns no discovery even with many switches" {
  let p = plan_example()
  let same = measure(p, quad_sample([16, 16, 16, 16], 16))
  assert_true(same.legacy())
  assert_eq(same.gate(3, 1.0), "simple")
  assert_eq(same.tail, 1.0)
  let one = measure(p, quad_sample([0, 0, 16, 16], 16))
  assert_true(one.legacy())
  assert_eq(one.gate(3, 1.0), "simple")
  let empty = measure(p, quad_sample([0, 0, 0, 0], 0))
  assert_eq(empty.gate(3, 1.0), "sparse")
}

///|
test "conditioning on both single-signal margins gives an exact directional tail" {
  let n = [2, 2, 2, 2]
  // Feasible tables have weights 1,16,1.
  assert_eq(conditional_tail(n, [2, 0, 0, 2], 1), 1.0 / 18.0)
  assert_eq(conditional_tail(n, [2, 0, 0, 2], -1), 1.0)
  assert_eq(conditional_tail(n, [0, 2, 2, 0], -1), 1.0 / 18.0)
}

///|
test "confirmed interaction needs fresh family, validation, replication and transfer" {
  let p = plan_example()
  let r = measure(p, quad_sample([15, 1, 1, 15], 16))
  let good = measure(p, quad_sample([30, 1, 1, 31], 32))
  let weak = measure(p, quad_sample([16, 16, 16, 16], 32))
  assert_eq(verdict(p, false, r, good, good, good), "new")
  assert_eq(verdict(p, true, r, good, good, good), "repeat")
  assert_eq(verdict(p, false, r, weak, good, good), "validation")
  assert_eq(verdict(p, false, r, good, weak, good), "replication")
  assert_eq(verdict(p, false, r, good, good, weak), "transfer")
  let swap = { ..p, a: p.b, b: p.a, x: 0, metric: "stress", direction: -1, }
  assert_eq(p.family(), swap.family())
  let prior = { ..p, a: "big", b: "body", }
  assert_eq(verdict(prior, false, r, good, good, good), "prior")
  assert_false({ ..p, a: "wide", }.valid())
}

///|
test "selected dates explained by a third morning signal do not earn credit" {
  let rows = quad_sample([32, 0, 0, 32], 32)
  for day in rows {
    day.flags["up"] = day.early > 10.0
  }
  let r = measure(plan_example(), rows)
  assert_true(r.tail < 0.0001 && r.interaction > 0.5)
  assert_eq(r.gate(8, 0.05), "simple")
}

///|
test "the same verified family cannot pay both arms or pay for a repeat" {
  let p = plan_example()
  let screen = measure(p, quad_sample([15, 1, 1, 15], 16))
  let block = quad_sample([30, 1, 1, 31], 32)
  let tape = Array::makei(615, i => block[i % 128])
  let first : Trial = {
    arm: 0,
    id: "r1-0-1",
    proposal: p,
    screen,
    repeated: false,
  }
  let other = { ..first, id: "r1-1-1", arm: 1, }
  let repeat = { ..other, id: "r2-1-2", repeated: true, }
  assert_true(
    assessment([first, other, repeat], tape, tape)
    is {
      "reward": 1,
      "entries": [
        { "credit": true, .. },
        { "credit": false, .. },
        { "verdict": "repeat", .. },
      ],
      ..
    },
  )
}

///|
test "proposal and readback use separate prompts without private explanations" {
  let p = plan_example()
  let w = measure(p, quad_sample([3, 0, 7, 4], 16))
  let prompt = check_request(w)
  assert_true(prompt.contains("对照组命中11天，实验组命中4天"))
  assert_false(prompt.contains(p.reason))
  let a = ask(0, 1, 2, "[]", Some(w), "")
  let b = ask(1, 1, 2, "[]", Some(w), "")
  assert_true(a is { "seed": 93031, "model": "moonfish-qwen4", .. })
  assert_true(b is { "seed": 93031, "model": "moonfish-qwen4", .. })
  assert_false(a == b)
}
