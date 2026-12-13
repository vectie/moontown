# Offline native CLI checks

Build the actual MoonTown commands from the repository root and use their
reported executable paths. Set `MOONTOWN_VERIFY_TARGET` to an absolute path
for a separate verifier build. Use a new external directory for each run.

```sh
moon build --target native --frozen --release --strip -j 1 \
  src/cmd/claim_compare src/cmd/goal_effort src/cmd/goal_merge \
  src/cmd/goal_outlook src/cmd/goal_table src/cmd/table_zones
moon -C scripts/verification check --target native --deny-warn
moon -C scripts/verification test --target native --release
moon run scripts/verify-claim-comparison.mbtx -- "$CLAIM" "$OUT/claims"
moon run scripts/verify-table-zones.mbtx -- "$ZONES" "$PWD" "$OUT/zones"
moon run scripts/verify-goal-effort.mbtx -- "$EFFORT" "$PWD" "$OUT/effort"
moon run scripts/verify-goal-table.mbtx -- "$TABLE" "$FIXTURES" "$OUT/table" "$PWD"
moon run scripts/verify-goal-merge.mbtx -- "$MERGE" "$TABLE" "$OUT/merge"
moon run scripts/verify-goal-outlook.mbtx -- "$OUTLOOK" "$TABLE" "$OUT/outlook"
moon run scripts/verify-goal-stagger.mbtx -- "$OUTLOOK" "$OUT/stagger"
```

The goal table fixture directory contains `standing-goals.json`,
`edited-goals.csv` and `expected-edited.json`. The shipped examples in
`assets/samples/goal-table` can be copied into a disposable fixture directory
with `candidate-standing-goals.json` copied as `expected-edited.json`.
The optional final source argument also verifies the shipped example bytes.
Use an absolute output path for staggering. Merge, outlook and stagger reject
existing output directories. FIFO checks require the local POSIX `mkfifo`
utility. Symlink checks use MoonBit filesystem bindings.

Each case invokes an executable directly with an argument array. The checks
retain stdout, stderr, SHA-256 witnesses and synthetic input files, including
malformed inputs. The CSV reader and writer are independent of the product
parser. The checks never start a daemon or dispatch a goal.
