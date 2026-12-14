# MoonFish Qwen4 policy experiment

This optional native module is independent of Town startup. It trains a constrained next-token decision policy on the original Qwen4-35B-A3B-FP8 output head. All decisions use a full language-model forward pass. The multimodal tower, transformer, experts and input embeddings stay frozen. Only output rows A through D can change.

## Inputs and isolation

Start from the reviewed archives in [Phase 9](../../../docs/project/phase9-moonfish.md). Keep traces, generated prompts, model weights and checkpoints private. Use a fresh, owner-only working directory. Use absolute paths for all inputs. In the MoonTown checkout after building the native CLI, prepare the frozen experiment.

```sh
"$TOWN" moonfish policy "$FISH" "$LOCK" "$LOCK_SHA" "$E1" "$E2" "$RUN/bench.json"
```

The CLI replays both MoonProj cohorts against the market data and requires the exact two evidence digests in the selection. The 24 discovery contexts each offer four disjoint, previously unmeasured contrast/metric combinations. The 21 method contexts use signed differences from actual earlier measurements. Training uses the earlier questions of each family. Evaluation uses later questions. Market evidence for discovery uses the 288 research sessions for training and 244 later sessions for evaluation. These dates were already seen in the financial study. They are held out from the policy update only. The program never submits a trade.

## Build on Spark

Tested with the native MoonBit 0.1.20261126 toolchain and a local workspace containing LunaFlux `5482ce93`, LunaRein `ccb39db5` and LunaGrad `bb601078`. Use local, matching sources on each Spark. For offline builds the workspace can include the unpacked packages moonbitlang/async 0.22.11 and moonbitlang/x 0.5.9. Keep the paths outside Git.

```sh
moon work init
moon work use . "$FLUX" "$REIN" "$GRAD" "$ASYNC" "$X"
moon test . --target native -j 1
moon build . --target native -j 1
P="$PWD/_build/native/debug/build/vectie/moontown_qwen_policy/moontown_qwen_policy.exe"
```

The inference host needs only the generated query list and the model. The program posts directly to the isolated loopback service at `127.0.0.1:18994`. No shared gateway or remote fallback is used. The alias must be `moonfish-qwen4`. Use a separate, approved service window. Record both prior GLM units and API health, arrange a time-limited stop and recovery for the two ranks before pausing them, then release the temporary container before restarting both ranks together. Check the original API including an actual completion before removing recovery timers.

## Frozen actor and rollouts

Use the LunaNexa-cached runtime image `sha256:fe5c4ec086fb328cecf5bef9204dbc1225e7c4ed182c2281268f4c3719104092` on the inference host. The external GPU forward engine was vLLM 0.35.0rc1.dev309+g0905896b6. Use an offline environment, a read-only model mount, no telemetry and a local cache. The reference engine arguments were

```sh
vllm serve /actor --served-model-name moonfish-qwen4 --host 127.0.0.1 --port 18994 \
  --trust-remote-code --language-model-only --max-model-len 4096 --max-num-seqs 4 \
  --max-num-batched-tokens 2048 --enforce-eager --gpu-memory-utilization 0.74 \
  --kv-cache-memory-bytes 2147483648 --logprobs-mode raw_logprobs \
  --max-logprobs 120 --generation-config vllm --disable-log-requests
```

Pin the reviewed local snapshot matching [the 4 December weights](https://huggingface.co/Qwen/Qwen4-35B-A3B-FP8/tree/4d35041fcd017a5608bd83bb65388757919d029c). The actor digest is the SHA-256 of a filename-sorted sha256sum manifest over all 33 shards, model.safetensors.index.json, config.json, generation_config.json, tokenizer_config.json, encoding_qwen4.py, tokenization_qwen4.py, tiktoken.model, processing_qwen4.py, processor_config.json and qwen4_detector.py. Verify actual local bytes including tokenizer files. Record the exact runtime separately. A model alias cannot establish identity.

```sh
"$P" plan bench.json queries.json
# Transfer only queries.json to the inference host.
"$P" forward queries.json "$BASE_SHA" original.json
"$P" answer queries.json original.answer
# Transfer the forward receipt to the trainer.
"$P" fit bench.json original.json original-fit
"$P" compare bench.json original.json original.json - before.eval
```

The endpoint returns actual prompt IDs, greedy token ID and 94 raw next-token log probabilities. LunaFlux draws 32 individual actions from the four-token distribution per rotation using counter-based seeds. LunaRein records both the model probability and the restricted sampling probability, binds trajectories to the parent and computes group-relative advantages. Each rotation estimates the same question's expectation. Multiple draws never count as multiple new findings. A method example with no previous correct answer on its matched trajectory has no training target. A correct result has zero penalty. Constant groups provide no gradient.

## Merge and compare

The frozen left projection consists of 94 centered rows of the original output head divided by 16. Subtracting the mean log probability cancels the common log partition function. LunaGrad computes the gradient of the selected log probabilities through a zero-initialized 94 by 4 second factor. It uses one on-policy SGD step with temperature 1.5, equal channel weighting for the joint run and backtracking until mean training KL at temperature 1 is at most 0.035. The effective rank is at most four. No holdout score selects the step. The resulting update is merged into actual BF16 output rows with round-to-nearest-even. The source shard stays read-only. Reloading matters because reduced-precision rounding changes probabilities.

Run each of `discover`, `check` and `joint` from the same base. Each uses the independent factor file from fit. Check the factor digest against the trainer receipt before copying.

```sh
"$P" install "$ORIGINAL_SHARD_32" "original-fit.$MODE" "$BASE_SHA" "$MODE.safetensors" > "$MODE.install"
```

Replace only the shard-32 digest in a copy of the manifest, recompute its SHA-256, and launch a fresh instance with the new file mounted read-only over `/actor/model-00032-of-00033.safetensors`. Verify its SHA-256 from inside the container. Never replace a managed shard. Record the new generation with identical query bytes.

```sh
"$P" forward queries.json "$CANDIDATE_SHA" "$MODE.json"
"$P" answer queries.json "$MODE.answer"
"$P" compare bench.json original.json "$MODE.json" "original-fit.$MODE" "$MODE.eval"
```

Compare uses actual post-reload logits. It checks identical input tokens, computes the KL-step projection error, measures log-odds drift on unaffected rows, and reuses the original actor's prior-success eligibility and fresh evaluation seeds across all arms. The separate open response is a qualitative check capped at 190 tokens. It is excluded from scored trials. Results apply to this small four-choice experiment only.
