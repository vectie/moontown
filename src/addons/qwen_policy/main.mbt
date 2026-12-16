///|
async fn main {
  match @env.args() {
    [_, "pilot", file] => println(pilot(read_json(file)).stringify())
    [_, "plan", file, out] => {
      let study : Study = @json.from_json(read_json(file))
      let q = plan(study, sha(@fs.read_file(file).text()))
      println(save(out, ToJson::to_json(q)))
    }
    [_, "forward", inputs, actor, path] => forward(inputs, actor, path)
    [_, "fit", file, source, prefix] => {
      let study : Study = @json.from_json(read_json(file))
      let pass : Pass = @json.from_json(read_json(source))
      verify(study, sha(@fs.read_file(file).text()), pass)
      let batch = rollout(study, pass)
      let trace : Json = {
        "dataset": pass.dataset,
        "actor": pass.actor,
        "source": sha(@fs.read_file(source).text()),
        "draws_per_query": DRAWS,
        "temperature": TEMP,
        "receipts": batch.receipts,
      }
      let evidence = save(prefix + ".trace", trace)
      let training : Array[Forward] = []
      for i, r in pass.results {
        if !study.cases[i / 4].held {
          training.push(r)
        }
      }
      for mode in ["discover", "check", "joint"] {
        if mode != "joint" &&
          !batch.observations.iter().any(o => o.channel == mode) {
          println("no informative groups for " + mode)
          continue
        }
        let model = update(pass, batch, training, evidence, mode)
        println(mode + " " + save(prefix + "." + mode, ToJson::to_json(model)))
      }
    }
    [_, "install", source, adapter, parent, out] =>
      install(source, adapter, parent, out)
    [_, "compare", file, original, forward_file, adapter, out] => {
      let study : Study = @json.from_json(read_json(file))
      let dataset = sha(@fs.read_file(file).text())
      let base : Pass = @json.from_json(read_json(original))
      let after : Pass = @json.from_json(read_json(forward_file))
      verify(study, dataset, base)
      verify(study, dataset, after)
      let candidate = if adapter == "-" {
        guard base.actor == after.actor else { fail("Changed baseline") }
        None
      } else {
        let c : Adapter = @json.from_json(read_json(adapter))
        guard c.parent == base.actor &&
          after.actor != base.actor &&
          c.dataset == dataset &&
          c.b.length() == DIM * 4 else {
          fail("Invalid candidate")
        }
        Some(c)
      }
      println(save(out, compare(study, base, after, candidate)))
    }
    [_, "answer", file, out] => {
      let queries : TaskList = @json.from_json(read_json(file))
      let payload : Json = {
        "model": "moonfish-qwen4",
        "messages": [
          {
            "role": "user",
            "content": queries.rows[28].prompt +
            "\n现在改为开放回答。用两句中文说明你的选择依据与主要不确定性，不能据此声称实盘盈利。",
          },
        ],
        "temperature": 0.65,
        "top_p": 0.95,
        "max_tokens": 190,
        "logprobs": true,
        "return_token_ids": true,
        "chat_template_kwargs": { "enable_thinking": false },
        "seed": 431,
      }
      let response = complete(payload)
      println(save(out, response))
    }
    _ => fail("Use plan, forward, answer, fit, compare or install")
  }
}
