# Headless MoonTown

Headless core and Phase 6 discovery · 2026-12-14 · main

[Portfolio follow-up](moonsuite-lunanexus-inventory.md) · Luna Nexus is the full `luna*` family. References to LunaNexa below concern account and compute management only. Integrate the existing MoonFlow capability lifecycle before adding new scheduling mechanisms.

The companion [autonomous discovery proposal](moonsuite-autonomous-discovery.md) revises the coordination model. Books originate local goals and choose what to investigate within their grants. MoonTown handles cross-Book discovery and shared constraints. Do not make the Mayor a required author of every goal.

**Give MoonTown a lasting responsibility, close every screen, and come back to an outcome.** The operator should see what changed, the evidence, what happens next, and any decision that needs them. The town should also know when to do nothing.

## What runs today

The [Phase 8 pilot](phase8-study.md) replays the final decision with matched histories. [Paired experiments](phase8-experiments.md) now run through MoonProj when enabled with `discovery research start <member> <panel> <pairs> <rounds> --moonproj`. MoonTown recognizes new group findings and selects the next question. MoonProj measures the approved pairs and checks for regressions against prior correct work. Each Book receives its own review request. [Private retention](phase8-memory-trace.md) requires explicit opt-in.

The [Phase 7 experiment](phase7-trial.md) reconstructs slow behavior counts and fast feedback responses from each Book. `discovery question <book-id>` prepares a local question for review. The owner can share a reviewed proposal through a separate circle page. The experiment compares individual and group questions and replays decisions with fixed evidence and different feedback states.

The [individual memory trial](memory-trial.md) separates fresh variables, comparison with MoonBook history and a personal choice. Add `--memory` to a private `discovery learn` grant to carry experience across empty Town journals. MoonTown decides whether a direction deserves effort, what to pursue and how to approach it. MoonProj owns delivery quality and acceptance after an explicit commission.

The [Phase 6 experiment](research-trial.md) gives one existing group a bounded local set of paired cases. Books propose their own questions, request samples and predict a measurable difference. After MoonBook records the predictions, MoonTown evaluates them and lets participants regroup, branch or stop. `discovery research` reports both team changes and unique comparisons. All discovery participants share one explicitly selected MoonGate endpoint and model.

The [Phase 5 experiment](social-trial.md) lets Books choose who to invite, challenge a proposed test, decline, or stay quiet. `discovery socialize` enrolls a distinct shared page in conversations. `discovery groups` reconstructs candidate groups from repeated two-sided exchanges under active grants. Membership confers no authority or access. Existing circle members keep their original scope.

The [Phase 4 experiment](learning-trial.md) follows a Book's own line of inquiry. `discovery learn` authorizes a private observation log. `discovery interests` shows its current question, tentative explanation, test and counterevidence. No private material enters the shared board. The discovery phase numbers track experiments separately from the migration table below.

The [Phase 3 circle](discovery-circle.md) lets registered Books find partners without a pairing file. Each Book opts in with one shareable observation page. The operator limits the audience and run budget. The model chooses the relevant need, capability and conflicting evidence. The daemon verifies citations and can invite an independent reading.

The [Phase 2 discovery add-on](headless-discovery.md) listens to a pair of explicitly shared raw pages. It can open independent questions without a goal or commission, retain opposing explanations and revisit a prior question when fresh evidence appears. MoonProj owns commitments and acceptance. MoonTown keeps exploring after a delivery ends.

The first refactor ships one native worker and a linked add-on interface in this repository. The existing desktop, maps, 3D assets and account boundaries stay in place. The [core entry point](../../src/cmd/headless/main.mbt) links no Town UI, product facade, dashboard, visual projection or add-on package. It accepts existing Books and watches, records evidence and runs the existing supervisor cycle. The [full entry point](../../src/cmd/main/main.mbt) can run the same commands with selected extensions. Both use the same files. Run one writer per workspace.

```mermaid
flowchart LR
  B[Existing MoonBook] --> A[Shared request application]
  W[Standing watch] --> A
  A --> R[Catalog and goal registry]
  R --> T[Native Town tick]
  T --> L[Watch receipts and recovery checkpoints]
  J[Installed jobs and tick hooks] -->|events| T
  T --> S[Committed town.json]
  S -->|optional| V[Visual projection]
  S -->|optional| D[Live report and digest]
  S --> C[Local status]
  L --> C
  L -->|restart| T
```

### Run an isolated town

Use the current MoonBit workspace with the sibling dependencies in [moon.work](../../moon.work). Run these commands from the repository root. The temporary suite keeps the example away from the operator's files.

```sh
export MOONTOWN_SUITE_ROOT="$(mktemp -d)"
export MOONSUITE_ROOT="$MOONTOWN_SUITE_ROOT"
moon run src/cmd/headless -- init
moon run src/cmd/headless -- addons list
moon run src/cmd/headless -- status
moon run src/cmd/headless -- daemon run --once
```

`init` creates empty registries, three core schedules and an empty town. It refuses to replace existing state. Skip it for an initialized suite. Missing or unreadable town, Book or goal files block headless ticks. The traditional `main` entry retains its original catalog bootstrap. `status` reads the saved tick, registered Books, work counts and latest receipt per watch. `daemon tick` advances one cycle. `daemon run` stays in the foreground, with the existing poll settings and runtime markers. A service manager can launch the native executable built by `moon build --target native src/cmd/headless`.

### Follow a real source

For a local dry run, create an isolated Book directory with its own `book.json` marker and a text source. The local headless CLI also recognizes a matching native MoonBook directory with `book.toml`, `wiki.toml` and `wiki/index.md`. The Book owner remains responsible for its contents.

```sh
book="$MOONTOWN_SUITE_ROOT/workshop"
mkdir -p "$book"
printf '{}\n' > "$book/book.json"
printf 'Tuesday\n' > "$book/date.txt"
printf '{"book_id":"workshop","title":"Workshop","purpose":"Check dates","workspace_root":"%s"}\n' "$book" > "$MOONTOWN_SUITE_ROOT/book.json"
cat > "$MOONTOWN_SUITE_ROOT/watch.json" <<'WATCH'
{
  "watch_mode": "local-material",
  "goal_id": "watch-date",
  "target_book_id": "workshop",
  "title": "Workshop date",
  "prompt": "Check for date changes",
  "material_sources": ["date.txt"],
  "material_acceptance": "Cite the changed line",
  "material_next_action": "Host checks the date",
  "cadence_ticks": "1"
}
WATCH
moon run src/cmd/headless -- book register "$MOONTOWN_SUITE_ROOT/book.json"
moon run src/cmd/headless -- watch add "$MOONTOWN_SUITE_ROOT/watch.json"
moon run src/cmd/headless -- daemon tick
moon run src/cmd/headless -- daemon tick
moon run src/cmd/headless -- status
```

The first due check saves a baseline. The second records `NoChange` with zero executions. A subsequent **change** can dispatch the configured worker. Use authorized sources and configure MoonBook, MoonClaw and the provider before exercising delivery. Cadence watches use the existing operator policy, configurable through `MOONTOWN_OPERATOR_POLICY_PATH`. The local-material example needs no policy file or model. The native CLI is a trusted local operator surface and must stay behind existing identity and grant checks if exposed by a service.

### Attach only what you need

```sh
moon run src/cmd/main -- addons list
moon run src/cmd/main -- addons refresh visual
moon run src/cmd/main -- headless --with live,visual daemon tick
moon run src/cmd/headless -- daemon tick
```

The second command rebuilds the view without advancing work. The third activates two extensions for one invocation. The fourth leaves both detached. Selection never deletes prior artifacts. Their contents remain at the last rendered revision. A detached projection path in legacy metadata is a location, not a freshness signal.

| Boundary | Available IDs | Behavior |
| --- | --- | --- |
| Startup | `moongate` | Probe the configured bridge at worker startup. Selecting this alone grants no model access. |
| Scheduled job | `civic-pattern`, `civic-service`, `book-quality`, `book-quality-review`, `book-template-request`, `code-schedule` | Run only matching due handlers. Persisted intervals survive removal. The scheduler retains the existing 30-second tick conversion. |
| Tick | `planbook` | Run the existing PlanBook phase and return its events. |
| Tick, explicit selection only | `discovery` | Observe a circle or a legacy pair and open reviewable questions. Detached in both default profiles. |
| Report | `live` | Generate the journal, live summary and digest after a successful tick. |
| View | `visual` | Rebuild the scene from a saved snapshot. Run once after the final checkpoint or on explicit refresh. |

The [dashboard](../../src/addons/dashboard/dashboard.mbt) is a presentation library used by the compatibility facade. It has no background lifecycle. The root MoonTown API remains stable. Direct package callers should use the facade for rendered dashboards, `@town_runtime.supervise_saved_state` for data and [the standard composition](../../src/addons/standard/standard.mbt) when they need the original product jobs.

To add a linked extension, export a typed [Addon](../../src/town_host/host.mbt) from its own package. Register it in a composition and pass the resulting `Addons` to `@headless_cli.run` or the daemon. Keep product imports out of the host. Job IDs match scheduler kinds. A new kind also needs a schedule. Registration rejects duplicate IDs and selection rejects unknown IDs before work. A view receives a snapshot path, never the in-flight state. Output errors are reported on stderr and do not replay committed work. Explicit refresh propagates errors. Hooks run in-process and must be trusted. They do not provide process isolation, automatic grants or exactly-once delivery across external systems.

### Verification on 14 December 2026

- `moon run scripts/check-headless.mbtx` stages the reachable local sources and unmodified package manifests, including test dependency resolution. It excludes the Town UI, all add-ons, the facade and the assets. It builds the executable and runs an isolated bounded worker. The workspace still uses MoonLib, MoonChat and the installed dependencies.
- The process test registered a Book, started a local watch, rejected a concurrent worker, killed the first worker after tick 1 and restarted it for tick 2. The second receipt was `NoChange`. There were no tasks, executions, UI files or live digests. Attaching the visual view left the hashes of all 12 existing files unchanged. One tick with both output extensions wrote one journal row. A detached tick left both outputs unchanged.
- On this Mac the clean native debug build took 4.25 s. The isolated executable was 8.15 MiB and the full CLI was 15.64 MiB. Ten local subprocess calls per case gave medians of 3.37 ms for status, 17.92 ms for a detached tick and 24.92 ms with live and visual enabled. These are small-workspace smoke measurements with warm caches and a growing ledger. They do not predict provider latency, production capacity or board performance.
- The first cut retains existing task execution, civic routing and research/build adapters inside the runtime graph. The long-term installation choices and scenarios below are targets. The [two-Book trial](headless-discovery.md) covers changed-source dispatch, real pending Book receipts and restart during execution. A pending question is a discovery result. Project delivery and acceptance require separate evidence.

## Target demonstration

Give the Future Center host one standing instruction.

> After each public workshop, prepare a factual recap, flag unanswered requests for the host, and propose one change for next time. Keep participant details private. Spend at most the budget I set.

1. Shut down the desktop, browser, display and 3D studio. The neighborhood service remains available. The existing host ends an event. An adapter observes the committed event revision. If a notification goes missing, the next check discovers the same revision.
2. MoonTown matches the change to that host's goal. The neighborhood service supplies permitted public material, aggregate attendance and a private count of outstanding requests. Personal questions and contact details stay with the service. Missing attendance stays unknown.
3. A Keeper gathers the permitted source references. A MoonClaw worker drafts a recap, using MoonGate for the model. A cheap deterministic check compares every count and source revision with the original. Ask another worker to resolve a discrepancy only when justified. When there's no usable evidence, record the gap and skip generation.
4. Kill the town process just after dispatch. Restart it. Recover the same work by its receipt or attempt ID. If the result is uncertain, reconcile with its owner before any retry. The host receives one private draft, one reference to their existing follow-up queue and one suggestion.
5. Inspect and approve the exact draft through a local command, still without a UI. The original service checks the current actor, source revision and consent at publication. A withdrawal or changed draft invalidates the old decision. A private follow-up remains a separate authorized action.
6. At the next workshop, compare the agreed measure with the prior event. Report missing data honestly. Save the observation with its evidence and let the owner decide whether to keep the change. Reopening the map or display reads the same published result.

This exercise proves unsupervised work between decisions. A second exercise must finish unattended, including delivery. A research watch on changed material produces a verified private digest for the owner under an existing grant. An unchanged second pass makes zero model calls. Acceptance into a Book remains a separate Book decision.

## Future operator experience

Proposed command surface, shown as an example only. The same actions should be available to a script, a trusted local operator and a future UI with equivalent grants.

```sh
moontown start --profile autonomous
moontown goals add --from workshop-recap.json
moontown inbox --json
moontown results show recap-018 --evidence
moontown decisions approve publish-018 --revision 3
moontown goals pause workshop-recap
```

Each standing goal specifies an owner, intended result, allowed sources and actions, wake conditions, a cost limit and a stop condition. A new observation can cause the agent to revise its proposed steps within that boundary. For example, if a speaker withdraws their material, discard the affected draft, rebuild from remaining permitted sources and ask for a fresh decision only if publication is still possible. No agent can grant itself more scope or budget.

## What to reuse and what to cut

| Current evidence | Change |
| --- | --- |
| [Daemon loop](../../src/town_runtime/daemon_run_loop.mbt), [standing goals](../../src/town_runtime/daemon_tick_standing_goals.mbt), [supervision](../../src/town_runtime/daemon_tick_saved_town.mbt) and watcher receipts already run natively. | Keep the supervisor, state and recovery. Use one wake-up path for a new signal, due time, execution result or operator decision. |
| [Commit phase](../../src/town_runtime/daemon_tick_commit.mbt) and [checkpoints](../../src/town_runtime/goal_run_checkpoint.mbt) are separate. The prior tick invoked the visual writer four times. | Keep the single optional publication. Add bounded coalescing only if measurements justify asynchronous delivery. |
| [Installed jobs](../../src/daemon_runtime/daemon_scheduled_jobs.mbt) dispatch through linked handlers. [Intervals](../../src/daemon_runtime/daemon_scheduled_job_schedule.mbt) assume 30-second ticks while daemon sleep follows work and can vary. | Separate elapsed schedules from simulation ticks. Retain simulation semantics where required. |
| [The shared CLI](../../src/headless_cli/command.mbt) uses the existing [application](../../src/town_application/pkg.generated.mbti). [Research execution](../../src/cmd/desktop_server/moonflow_research_execution.mbt) still contains decisions in the desktop adapter. | Move those decisions behind shared requests. Preserve URLs, aliases and trust checks. |
| [Pack activation](PACK_TOWN_BRIDGE.md), [MoonFlow civic synthesis](../MOONFLOW_CIVIC_ADAPTER.md) and [neighborhood operations](../../src/neighborhood/README.mbt.md) exist with different powers. | Reuse each contract. A projected capability, a proposed candidate, a completed run and an accepted outcome remain separate facts. |

These are code findings. The local saved heartbeat inspected for this proposal was dated July 2026. It cannot establish current uptime, live provider availability or production readiness.

## Target installation choices

| Install | Contents | Useful without |
| --- | --- | --- |
| **Core** | Native MoonBit process, local command interface, town membership, roles, goals, wake-ups, budgets, routing, decision and outcome references, recovery and health | Browser, graphics, model, public network. Runs deterministic watches, receives work and reconciles results. Reports missing capabilities explicitly. |
| **Autonomous** · recommended default | Core plus working bindings to MoonClaw, MoonFlow, MoonGate and MoonBook, with a configured provider and an enabled work pack | Every UI and public server. Installation verifies a real run, a persisted outcome and a restart. |
| **Town** | Autonomous plus selected domain services, gateway and presentation add-ons | Any unselected surface. A café display can be installed without the map, fab or editor. |

All three use the same workspace and commands. The binaries and resources installed differ. The minimal target must build in a clean checkout without UI assets or UI build steps. Use a small native module boundary if the current [workspace](../../moon.work) still forces unrelated sibling checkouts. Keep existing launch commands as compatibility entry points during migration.

```mermaid
flowchart LR
  S[Owner services and clocks] -->|scoped changes| T
  C[Local CLI or authorized client] -->|goals and decisions| T
  T[MoonTown · goals and coordination] -->|declared work| F[MoonFlow · attempts and recovery]
  F -->|selected operation| A[Domain adapter]
  A -->|agent job when needed| M[MoonClaw]
  M --> G[MoonGate · models and usage]
  A -->|permitted action| D[Owning service or MoonBook]
  A -->|receipt| F
  F -->|result reference| T
  D -->|accepted outcome or changed facts| S
  T -->|scoped snapshots and changes| V[Optional clients and displays]
```

**One owner per decision.** MoonTown decides what deserves attention, whose goal it serves, who can do it, when to stop, and when to check again. Mayor and Keeper are roles with scoped responsibilities. MoonClaw owns reasoning, sessions, tools and remote agents. MoonFlow owns declared-work attempts, dependencies, retries and recovery. MoonGate owns provider routing and metering. MoonBook owns accepted knowledge. Each service owns its own facts. A simple local read or deterministic check can finish without starting a workflow.

For a new multi-step task, bind one goal occurrence to one MoonFlow work reference. A MoonClaw job launched inside that work carries the same correlation. Existing direct jobs finish through their original owner. Never dispatch an occurrence through both paths. The existing [product contract](../PRODUCT_CONTRACT.md) remains the authority boundary.

## Longer-term service integration

Reuse the existing manifest, host activation and adapter contracts. A pack declares only what it uses. The following are responsibilities, not new protocol identifiers.

| Extension | What it supplies | Example |
| --- | --- | --- |
| Signal | Scoped source reference, stable revision and optional next check | Event ended, deadline reached, new material |
| Operation | Typed input, named owner, required grant, result and reconciliation method | Prepare a private recap, compare sources |
| View | Audience-scoped snapshot and updates since a revision | Desk inbox, street scene, display |

Start with linked MoonBit packages for trusted local logic and existing process or HTTP adapters for independent services. No dynamic code loader, marketplace, new message broker or second workflow database in the first release. Removing a view stops its work immediately. Disabling an operation stops new dispatch and preserves the ability to reconcile work already sent. Uninstalling a pack never erases owner data.

| Integration group | How it fits |
| --- | --- |
| LunaNexa, account gateway and compute | Keep existing account and machine entitlements. Use delegated identity per action. A headless service must never silently become the administrator. |
| MoonFind, MoonBook, MoonPoly, civic and research | Route source-bound requests through existing intake and verified operations. Return evidence and a candidate to the owning pack. |
| Neighborhood, creative contest, activity planning, café and QR | Keep the current stores and server clocks. Emit committed changes and read scoped results. Reuse the current consent and withdrawal rules. |
| MoonCode, schedules, editor, publications and site hosting | Bind existing work and deployment receipts. Keep preview, publication and rollback distinct. |
| MoonDesk, MoonChat, mini-app, web, map, WLXK, display, compute room, fab and equipment | Optional clients, communication adapters and asset bundles. Stable IDs connect real activity to a scene. Simulated residents never generate operational receipts. |

Maintain a checked inventory of every existing command, route, job and surface with owner, replacement, enabled profile and test. Track *discovered*, *usable* and *verified end to end* separately. An integration counts as complete after a real authorized result and recovery test, including the case where its dependency is absent.

## Delivery order

| Phase | Deliverable | Exit test |
| --- | --- | --- |
| 0 · Baseline | Inventory and isolated copy of a representative workspace. Capture the current goal, packet, approval, outcome and performance traces. | A read-only comparison can identify missing, changed and duplicate results. No live dispatch during replay. |
| 1 · Sever rendering | Extract the native executable, checkpoint boundary, optional projection subscriber and shared status commands. | Build and run with the UI tree excluded. Complete a standing watch, kill and restart, then attach a viewer. Identical outcome IDs and no visual writes while detached. |
| 2 · Autonomy | Start with independent questions, fresh evidence and peer challenges. Keep execution of committed goals in MoonProj. Extend the initial pair with broader capability discovery and elapsed deadlines. | The [first crossing](headless-discovery.md) covers two Keepers, real pending results, idle checks and restart. Verify generalized deadlines, grants, expiry and later uptake separately. |
| 3 · Real operations | Build the workshop example above. Expose review, revision, pause and resume through the same shared commands. | Run across two event cycles. Verify separate accounts, withdrawal, missing evidence and no duplicate publication. |
| 4 · Extract remaining add-ons | Migrate job families one at a time. Move UI assets, release steps and special routes to their owners. | Every inventory row has a tested destination. Remove each optional pack, run unrelated work and reattach it without losing history. |
| 5 · Cut over | Run a 72-hour unattended trial with authorized workloads, restart, backup restore and rollback. | Reconcile every issued operation. Compare cost and latency with phase 0. Switch a single writer per workspace after verification. |

Run old and new planning in parallel only in read-only comparison. The current writer stays authoritative until cutover. On rollback pause intake, reconcile outstanding attempts, preserve newer receipts and resume one compatible writer. Never restore an old snapshot over external work that already happened.

## Acceptance and cost

Proposed targets for the **core process**, to calibrate against phase 0 on the same host and workspace. Report external worker and model costs separately, plus total system usage. No headless measurements have been taken yet.

- Cold start to ready under 1 second. Local status and pause acknowledgement p95 under 100 ms. Measure clean build, incremental build and link time as well.
- Idle below 1% of one CPU core and 128 MiB resident memory. Zero idle model calls, zero visual asset reads and zero visual projection writes. Count wake-ups and bytes written per idle hour.
- Test a large backlog and a slow provider. Bound concurrent work by account and budget. Prefer deterministic checks, deduplicate unchanged revisions and stop generating when evidence is missing.
- Record outcome latency, cost per completed goal, outstanding decisions, duplicate effects and recovery time. Compare a detached UI with an attached viewer. Repeat on the target low-memory board before claiming hardware performance.
- The normal operator view is **results, decisions and blocked work**. Keep timelines, role traces, resource details and retry diagnostics available on demand. A decision must show the exact action, destination and affected revision.

**Next milestone** — follow one changed source through a real authorized worker and back to its owning Book. Retain the original receipt across a restart. Extract each remaining package when its replacement passes the corresponding end-to-end test.
