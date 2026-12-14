///|
/// Each row is one categorical decision. The model log probability is
/// over its full vocabulary. The actual sampling law is restricted to
/// the four valid tokens and temperature-scaled by the native sampler.
const TEMP : Double = 1.5

///|
fn softmax(z : Array[Double]) -> Array[Double] {
  let mut max = z[0]
  for p in z {
    if p > max {
      max = p
    }
  }
  let w = z.map(p => @math.exp(p - max))
  let sum = w.fold(init=0.0, (a, b) => a + b)
  w.map(v => v / sum)
}

///|
fn actions(row : Forward) -> Array[Double] {
  row.raw[FIRST:FIRST + 4].to_owned()
}

///|
fn sample(
  z : Array[Double],
  group : Int32,
  instance : Int32,
  temperature : Double,
) -> Int32 raise {
  let limits = @sampling.SamplingLimits::new(1, 4)
  let seed = @inference.SamplingSeed::new(78513UL + group.to_uint64())
  @sampling.stochastic_sample_at_scalars(
    z,
    temperature~,
    has_top_k=false,
    top_k=0,
    has_top_p=false,
    top_p=1.0,
    limits,
    seed,
    instance,
    @sampling.SamplerScratch::new(4, limits),
  ).token_id
}

///|
fn event(task : Task, row : Forward, i : Int32) -> Bool {
  task.options[(i + row.turn) % 4].event
}

///|
priv struct Observation {
  row : Forward
  channel : String
  coefficients : Array[Double]
}

///|
priv struct Batch {
  observations : Array[Observation]
  receipts : Array[Json]
}

///|
fn rollout(study : Study, pass : Pass) -> Batch raise {
  let policy = @identity.PolicyGeneration::initial(
    @identity.Sha256Digest::parse(pass.actor),
  )
  let algorithm = @experiment.AlgorithmIdentity::new(
    @identity.Sha256Digest::parse(sha("group-relative-v1/32/temperature=1.5")),
    Grpo,
  )
  let history : Map[String, Bool] = Map([])
  let receipts : Array[Json] = []
  let observations = []
  for i, row in pass.results {
    let task = study.cases[i / 4]
    if task.held {
      continue
    }
    let channel = task.kind
    let source = @reward.RewardSourceId::new(
      @identity.Sha256Digest::parse(
        sha("moonfish.policy.v1/" + channel + "/" + pass.dataset),
      ),
    )
    let logits = actions(row)
    let probabilities = softmax(logits.map(x => x / TEMP))
    let trajectories = []
    let scores = []
    let draws : Array[Json] = []
    let labels = []
    for k in 0..<DRAWS {
      let a = sample(logits, i, k, TEMP)
      let token = FIRST + a
      let success = event(task, row, a)
      let key = task.series + "/\{row.turn}/\{k}"
      let valid = channel == "discover" || history.get(key) == Some(true)
      if channel == "check" {
        history[key] = success
      }
      let behavior = @math.ln(probabilities[a])
      let ticket = 1 + i * DRAWS + k
      let value = if channel == "discover" {
        if success {
          1.0
        } else {
          0.0
        }
      } else if success {
        0.0
      } else {
        -1.0
      }
      let target : Json = if valid {
        ToJson::to_json(value)
      } else {
        Json::null()
      }
      draws.push({
        "rollout": ticket,
        "token": token,
        "model_logprob": row.raw[token],
        "sampling_logprob": behavior,
        "eligible": valid,
        "value": target,
      })
      if !valid {
        continue
      }
      let t = @trajectory.Trajectory::new(
        rollout_id=@identity.RolloutId::new(ticket.to_uint64()),
        group_id=@identity.GroupId::new((i + 1).to_uint64()),
        policy~,
        prompt_tokens=row.tokens,
        response_tokens=[
          @trajectory.RolloutToken::model(
            token_id=token,
            model_logprob=row.raw[token],
            sampling_logprob=behavior,
            maximum_token_id=248319,
          ),
        ],
        terminal=Completed,
        maximum_prompt_tokens=4096,
        maximum_response_tokens=1,
        maximum_token_id=248319,
      )
      trajectories.push(t)
      labels.push(a)
      scores.push(@reward.ScalarRewardEvidence::new(t, source~, value~))
    }
    let useful = scores.length() > 1 &&
      scores.iter().any(s => s.value() != scores[0].value())
    let coefficients = Array::make(4, 0.0)
    if useful {
      let adv = @advantage.grpo_group_normalize(
        trajectories,
        scores,
        minimum_variance=1.0e-10,
        algorithm~,
      )
      for k, label in labels {
        coefficients[label] += adv[k].value_at(0) / labels.length().to_double()
      }
      observations.push({ row, channel, coefficients, })
    }
    receipts.push({
      "case": row.id,
      "rotation": row.turn,
      "channel": channel,
      "eligible": labels.length(),
      "informative": useful,
      "coefficients": coefficients,
      "draws": draws,
    })
  }
  { observations, receipts, }
}
