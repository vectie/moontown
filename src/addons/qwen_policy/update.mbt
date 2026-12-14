///|
/// Let H be the final hidden state and W the unmodified BF16 output
/// matrix. Subtracting the mean of the selected log probabilities cancels
/// log Z. This is exactly ((W_j - mean(W)) H) / 16 up to inference rounding.
/// Train the second factor B. The candidate contains real rows
/// W'_a = W_a + sum_j B_ja (W_j - mean(W)) / 16.
fn features(row : Forward) -> Array[Double] {
  let mean = row.raw.fold(init=0.0, (a, b) => a + b) / DIM.to_double()
  row.raw.map(v => (v - mean) / PROJECTION_SCALE)
}

///|
fn project(row : Forward, b : Array[Double]) -> Array[Double] {
  let logits = actions(row)
  for j, x in features(row) {
    for a in 0..<4 {
      logits[a] += x * b[j * 4 + a]
    }
  }
  logits
}

///|
fn policy_kl(rows : Array[Forward], b : Array[Double]) -> Double {
  let mut total = 0.0
  for row in rows {
    let p = softmax(actions(row))
    let q = softmax(project(row, b))
    for a in 0..<4 {
      total += p[a] * @math.ln(p[a] / q[a])
    }
  }
  total / rows.length().to_double()
}

///|
#derive(ToJson, FromJson)
priv struct Adapter {
  parent : String
  dataset : String
  evidence : String
  mode : String
  groups : Int32
  step : Double
  kl : Double
  gradient : Double
  b : Array[Double]
}

///|
fn update(
  pass : Pass,
  samples : Batch,
  training : Array[Forward],
  evidence : String,
  mode : String,
) -> Adapter raise {
  guard mode is ("discover" | "check" | "joint") else { fail("Bad experiment") }
  let obs = samples.observations.filter(s => {
    mode == "joint" || s.channel == mode
  })
  let n = obs.length()
  guard n > 0 else { fail("No advantage variation for " + mode) }
  let xshape = @tensor.Shape::new([n, DIM])
  let yshape = @tensor.Shape::new([n, 4])
  let wshape = @tensor.Shape::new([DIM, 4])
  let graph = @ir.Builder::new()
  let w = graph.emit(Input(0, wshape))
  let x = graph.emit(Input(1, xshape))
  let residual = graph.emit(Input(2, yshape))
  let advantages = graph.emit(Input(3, yshape))
  let logits = graph.emit(Add(residual, graph.emit(Matmul(x, w))))
  let logprobs = graph.emit(LogSoftmax(logits, 1))
  let weighted = graph.emit(Mul(logprobs, advantages))
  let total = graph.emit(
    Reshape(
      graph.emit(Sum(graph.emit(Sum(weighted, 1)), 0)),
      @tensor.Shape::scalar(),
    ),
  )
  let loss = graph.emit(
    Neg(graph.emit(Div(total, graph.scalar(n.to_double())))),
  )
  let initial = @optim.State::new(Sgd(learning_rate=1.0, weight_decay=0.0), [
    @tensor.Tensor::new(wshape, Array::make(DIM * 4, 0.0)),
  ])
  let trainer = @training.Trainer::prepare(
    graph.freeze(),
    loss,
    [w],
    initial.recipe,
    67108864L,
  )
  let inputs = []
  let base = []
  let weights = []
  let reward_n = obs.filter(o => o.channel == "discover").length()
  for s in obs {
    inputs.append(features(s.row).map(v => v / TEMP))
    base.append(actions(s.row).map(v => v / TEMP))
    let scale = if reward_n == 0 || reward_n == n {
      1.0
    } else {
      n.to_double() /
      (
        2.0 *
        (if s.channel == "discover" { reward_n } else { n - reward_n }).to_double()
      )
    }
    weights.append(s.coefficients.map(v => v * scale))
  }
  let result = trainer.step(initial, [
    (1, @tensor.Tensor::new(xshape, inputs)),
    (2, @tensor.Tensor::new(yshape, base)),
    (3, @tensor.Tensor::new(yshape, weights)),
  ])
  let direction = result.state.parameters()[0].data()
  guard result.gradient_norm > 0.0 && !result.gradient_norm.is_inf() else {
    fail("Zero or invalid policy gradient")
  }
  // A single on-policy step with a KL bound chosen on training inputs
  // only. There is no actor reuse after the step.
  let mut step = 16.0
  for _ in 0..<30 {
    let b = direction.map(v => v * step)
    let kl = policy_kl(training, b)
    if kl >= 0.0 && kl <= 0.035 {
      return {
        parent: pass.actor,
        dataset: pass.dataset,
        evidence,
        mode,
        groups: n,
        step,
        kl,
        gradient: result.gradient_norm,
        b,
      }
    }
    step *= 0.5
  }
  fail("Unable to bound policy change")
}
