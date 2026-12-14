///|
test "BF16 projection merge equals head recomputation for an exactly representable update" {
  let weights = Array::make(DIM * WIDTH * 2, b'\x00')
  weights[1] = b'\x3f'
  let b = Array::make(DIM * 4, 0.0)
  b[0] = 1.0
  b[4] = -1.0
  let patch = merge(Bytes::from_array(weights), b)
  assert_eq(bf16(patch, 0), 0.03125)
  assert_eq(bf16(patch, 2), 0.0)
  assert_eq(round_bf16(-1.0), 0xbf80)
  let p = Array::make(DIM, -10.0)
  p[0] = -9.5
  let row : Forward = {
    id: "q",
    turn: 0,
    prompt_sha: "",
    tokens: [1],
    generated: 32,
    raw: p,
  }
  assert_eq(project(row, b)[0], -9.96875)
}

///|
test "joint gradient uses sampled groups and only previously correct checks" {
  let tasks : Array[Task] = []
  let results : Array[Forward] = []
  for n in 0..<3 {
    tasks.push({
      kind: if n == 0 {
        "discover"
      } else {
        "check"
      },
      id: n.to_string(),
      held: false,
      series: "agent",
      options: Array::makei(4, i => OptionRow::{
        id: i.to_string(),
        event: i == 0,
      }),
      prompt: "",
    })
    for turn in 0..<4 {
      let raw = Array::make(DIM, -10.0)
      raw[turn] = -3.0
      results.push({
        id: n.to_string(),
        turn,
        prompt_sha: "",
        tokens: [1, 4],
        generated: 32,
        raw,
      })
    }
  }
  let study : Study = { schema: "fixture", selection: "", cases: tasks, }
  let pass : Pass = { dataset: sha("d"), actor: sha("a"), inputs: "", results, }
  let batch = rollout(study, pass)
  assert_true(batch.receipts[4] is { "eligible": 0, .. })
  assert_true(batch.receipts[8] is { "eligible": Number(n, ..), .. } && n > 0)
  let step = update(pass, batch, results, "example", "joint")
  assert_true(step.kl > 0.0 && step.kl <= 0.035)
  assert_true(softmax(project(results[0], step.b))[0] > 0.25)
}

///|
test "token probabilities must be complete and attached to prompt tokens" {
  let q : Query = { id: "x", turn: 1, prompt: "question", }
  let top : Array[Json] = Array::makei(DIM, i => {
    "token": "token_id:" + i.to_string(),
    "logprob": -12.0,
  })
  fn example(rows : Array[Json]) -> Json {
    {
      "model": "moonfish-qwen4",
      "prompt_token_ids": [1, 2],
      "choices": [
        {
          "token_ids": [33],
          "logprobs": { "content": [{ "top_logprobs": rows }] },
        },
      ],
    }
  }
  let r = parse_output(q, example(top))
  assert_true(r.generated == 33 && r.tokens == [1, 2] && r.raw[0] == -12.0)
  ignore(top.pop())
  assert_true((Some(parse_output(q, example(top))) catch { _ => None }) is None)
}
