# Factory 01 · Controller assembly

A Factory is a place for physical work with ordered workstations, a runtime
binding and a review history. MoonTown still models knowledge buildings and
their Books separately. The first factory occupies a local position in the
Future Center forecourt. Its address is `factory-01`, independent of office
floors and the semiconductor research map.

**Everything here is simulated.** Visiting a factory, importing records,
replaying the inbox and exporting feedback cannot move a robot, contact a
vendor, place an order, change a BOM or authorize a release.

## Open a trial

1. In the street location menu select **工厂 01 · 控制器装配**, visit its
   factory marker, or open the town URL with `?place=factory-01`.
2. Choose **打开试验目录** and select the local MoonLink study folder
   containing one or more `run.json` files. You can also select the native
   worker's `runs/` folder. **切换批次** switches between matching records.
   For the first pilot, open
   `~/moonsuite/outputs/moonlink/factory-01/pilot-01` when present. Compare
   `baseline`, `t2` and `console` with `populated` and `console-populated`.
   The directory picker only reads the selected trial's bytes. Use
   **导入试验记录** for one file in browsers without directory selection.
   **查看示例** uses a compact illustrative MoonLink v1 fixture.
3. Click a case ID to inspect that alternative. The upstream selection
   remains marked **入选**. Check first-pass count, accepted count, operator
   time, conversion cost per accepted unit and changeover time. A dash
   indicates zero accepted units. Open **验收目标** and **几何与载荷** when
   the producer supplied those fields.
4. Use the previous and next buttons or **下一件异常** to trace each serial.
   A second row shows a full retry. Expand **工序明细** for station reasons
   and timing. A held unit never advances to later stations.
5. Open **需求待核验** for sources, uncertainty, hypotheses and the proposed
   industry check. **导出反馈** downloads one `moonsuite.factory.feedback.v1`
   record with the current case as the retest focus. Keep the original input
   alongside this feedback in the MoonLink study. Record decisions and the
   next experiment in MoonProj. Use a fresh run ID for revised inputs.

The panel reads files locally and clears its trial state on **返回小镇**.
There is no new HTTP endpoint, automatic filesystem access, upload or
background polling. A rejected import keeps the previous verified result
and identifies the failure.

## Run or schedule reviews

Run these commands from the MoonTown repository. Use absolute paths for
the run file and state directory. The first command prints the active
town's factory root. An isolated directory also works for a standalone
study. The direct review prints one JSON object and saves the same
feedback in the outbox.

```sh
ROOT="$(moon run src/cmd/factory --target native -- root)"
moon run src/cmd/factory --target native -- /absolute/study/run.json "$ROOT"
moon run src/cmd/factory --target native -- watch "$ROOT" 8
moon run src/cmd/factory --target native -- status "$ROOT"
moon run src/cmd/factory --target native -- tick "$ROOT"
moon run src/cmd/factory --target native -- pause "$ROOT"
moon run src/cmd/factory --target native -- resume "$ROOT"
```

The optional `factory` add-on runs the same tick in an initialized town.
Use `moon run src/cmd/main --target native -- headless --with factory daemon run`
for recurring reviews. Normal profiles omit the add-on. Selecting it on an
unconfigured workspace consumes no files.

- `watch ROOT N` sets a fresh budget of 1–128 attempts, resumes the queue
  and creates `ROOT/inbox/`. Publish **copies** under unique names by
  renaming finished files into the inbox with a `.json` suffix. The worker
  consumes at most one per tick in filesystem library sort order. Empty ticks cost nothing.
- `schedule.json` reserves the next attempt before validation. A restart
  resumes the reservation even at zero remaining. Pause and resume preserve
  the budget. A pending replay must finish before a new budget can start.
  A lock prevents simultaneous writers to one state directory.
- Success archives the original bytes under `runs/` and writes feedback
  under `outbox/`, both named by SHA-256 of `factory_id/run_id`. Replaying
  identical bytes repairs missing feedback. A changed file under an
  existing identity fails. The digest inside feedback covers the exact
  input bytes, including whitespace.
- Invalid queued files consume one attempt and move to `.rejected` with
  a sibling `.error`. Correct the original and resubmit under a fresh
  filename. A missing pending file prompts an archive check. Direct reviews
  remain independent of the automatic budget and pause state.

## Replay contract

The pure MoonBit package accepts `moonsuite.factory.run.v1` simulation
records with unverified demand. It rejects duplicate JSON keys, positive
physical effects, measurements, releases, inconsistent selections and
invalid routes. Limits are 8 MiB per file, 128 alternatives, 4,096 units
per alternative, 65,536 events and 2–12 workstations. IDs start with an
ASCII letter or digit and can include dots, underscores and dashes.
The first factory uses the following process.

```text
identify → pick → align → fasten → inspect → route
    ↑               one rework from any station
    └────────────────────────────┘
hold at any station → quarantine that serial
```

Serial numbers start at 1 for each alternative. Acceptance requires the
last pass. Rework counts attempts, including retries that end on hold.
Replay verifies first-pass, accepted, reworked and held counts. It checks
supplied eligibility flags and conversion costs against the run's targets
and totals. A failed study may have no selection. Production time and
motion limits remain upstream estimates. Summing event times would lose
MoonFlow's parallel station and capacity assumptions.

The default focus is the highest held fraction, then highest rework
fraction, then input order. Feedback keeps the producer's selection and
contains two follow-ups. Industry review retains demand unknowns and a
source-backed question. The simulation retest links to the input trial and
a specific hold or retry when present. These suggestions require a new
study to establish improvement. MoonTown never asserts operational
capability or commercial demand from this simulation.

## Verification

```sh
moon test src/factory src/addons/factory src/addons/standard src/energy_valley_contract src/headless_cli --target native
moon test src/factory --target js
moon -C src/ui/rabbita-town test --target js --release main/factory_wbtest.mbt main/street_courtyard_wbtest.mbt
```
