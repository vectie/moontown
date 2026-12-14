# Headless discovery with two MoonBooks

Local Phase 2 trial · 2026-12-14 · main

For new work use the [Phase 3 circle](discovery-circle.md) to let each Book select partners. This page documents the original paired mode. Its grants never become shared circle membership automatically.

MoonTown should find questions nobody assigned. A useful result can be a tempting explanation that another observer manages to rule out. MoonProj owns delivery after someone commits to a goal. MoonFlow handles declared workflows. This experiment uses MoonClaw for one-off analysis and MoonBook for the record of each unresolved question. It creates no project, publishes nothing and makes no commitment on a person's behalf.

## What happened in the live trial

Two isolated Books held synthetic neighborhood notes. One recorded three empty café tables. The other recorded five unfinished lab projects, families reluctant to take tools home and a prohibition on drinks. We provided no goal, question, judging criteria or winning answer.

| Fresh observation in the café Book | Café question | Lab question from both sources |
| --- | --- | --- |
| Some parents drew circuits. The café stopped soldering. The following week parents exchanged circuit postcards without tools. | Was the switch prompted by the venue rules or did parents prefer exchanging work? What would they choose if both options were available? | Could the cards continue the five unfinished projects? Compare the circuit diagrams. The identity of the participants is unknown. |
| None of the diagrams matched. The card maker described devices they hoped neighbors might look after during outages. | Are the cards a way to start a conversation or to agree who will help? | Could another neighbor tell what needs attention from the card alone? The new evidence undermines the link with the five projects. |

The table paraphrases the four Chinese model responses. The second observation was supplied to test revision. The system did not conduct field research. Two independent prompts used the same model. A new question in a pending review demonstrates branching, not verified originality, demand or real-world benefit.

| Check | Recorded result |
| --- | --- |
| Initial baseline and idle daemon | Zero work packets |
| Two changes to one Book | Two local and two peer runs through MoonClaw, MoonGate and the configured `gpt-6.2-sol` model |
| Town worker stopped during the first run and restarted | Four distinct run IDs, one launch each. Four MoonClaw assistant responses and four pending MoonBook events. None accepted or sent back to Town as a new task |
| Lost acknowledgement simulated by restoring one item to its writing stage | Recovered the original evidence ID and the byte-identical journal |
| 20 more ticks with four unused slots | Zero new runs. Hashes of all 14 checked files stayed identical, covering worker output, event files, pending pages and observation pages |
| Local cost | Four MoonClaw run durations ranged from 10.53 to 14.39 seconds. The 20 idle ticks took 1–4 ms each from tick start to checkpoint completion, median 2 ms. This excludes process startup and sleep |

The test used a one-second poll and a temporary suite. It left no live worker or production subscription. Model counts refer to observed MoonClaw conversations in the measured trial. They exclude setup probes and do not measure transport retries inside a provider.

## Try it

The core and compatibility profile leave discovery off by default. The full executable can select the [discovery add-on](../../src/addons/discovery/daemon.mbt) without launching a UI. Use an operator account authorized to share both selected pages with each other and with the configured provider.

From the MoonTown repository, build the native commands and run the repeatable offline check. It uses the real MoonBook and MoonClaw CLIs with a local HTTP server that simulates the MoonGate catalog and streaming response. The script creates and removes its own Books. It covers route selection, pause, queued cancellation, budget exhaustion, process restarts and a provider failure.

```sh
moon build --target native src/cmd/main
moon -C ../moonbook build --target native cmd/main
moon -C ../moonclaw build --target native cmd/main
moon run scripts/check-discovery.mbtx
moon run scripts/check-headless.mbtx
```

For a live run with the local MoonGate configuration, use a new suite and a running, configured gateway. The commands below can use up to four analysis jobs. Keep the environment in the same terminal for each invocation. For an existing town skip initialization and use existing registered roots instead of creating new Books.

Under `MOONTOWN_DISCOVERY_HOME`, discovery reads `.moonsuite/suite-status.json` for MoonGate's `manifest.baseUrl` and `.moonsuite/products/moonclaw/moonclaw.json` for `agents.defaults.model.primary`. Use an exact `moongate/<catalog-id>`. The first launch pins both values across all discovery modes. An absent selector, a direct provider or a changed route leaves new work queued. Inspect `discovery status` and restore the original settings to resume. Use a separate discovery workspace to compare a different model. See the [Phase 6 run](research-trial.md) for the verification procedure.

```sh
moon -C ../moonclaw build --target native cmd/main
export MOONTOWN_MOONCLAW_BIN="$PWD/../moonclaw/_build/native/debug/build/cmd/main/main.exe"
export MOONTOWN_MOONBOOK_BIN="$PWD/../moonbook/_build/native/debug/build/vectie/moonbook/cmd/main/main.exe"
export MOONTOWN_DISCOVERY_HOME="$HOME/moonsuite"
export MOONTOWN_SUITE_ROOT="$(mktemp -d)"
town="$PWD/_build/native/debug/build/vectie/moontown/cmd/main/main.exe"
"$town" headless init
mkdir -p "$MOONTOWN_SUITE_ROOT/books"
for id in cafe lab
do
  root="$MOONTOWN_SUITE_ROOT/books/$id"
  "$MOONTOWN_MOONBOOK_BIN" wiki init "$root"
  root="$(cd "$root" && pwd -P)"
  jq -n --arg id "$id" --arg root "$root" \
    '{book_id:$id,title:$id,purpose:"Neighborhood observations",workspace_root:$root}' \
    > "$MOONTOWN_SUITE_ROOT/$id.json"
  "$town" headless book register "$MOONTOWN_SUITE_ROOT/$id.json"
done
cafe="$MOONTOWN_SUITE_ROOT/books/cafe/raw/notes.md"
lab="$MOONTOWN_SUITE_ROOT/books/lab/raw/notes.md"
printf '%s\n' '咖啡馆周三有三张空长桌。' > "$cafe"
printf '%s\n' '实验室有五件未焊好的作品，三位家长不想带工具回家。' > "$lab"
jq -s 'map({book_id,workspace_root,source:"raw/notes.md",share_with:(if .book_id=="lab" then "cafe" else "lab" end)})' \
  "$MOONTOWN_SUITE_ROOT/cafe.json" "$MOONTOWN_SUITE_ROOT/lab.json" > "$MOONTOWN_SUITE_ROOT/pair.json"
"$town" discovery enable "$MOONTOWN_SUITE_ROOT/pair.json" 4
printf '%s\n' '咖啡馆制止焊接后，家长开始在长桌交换电路明信片。' >> "$cafe"
"$town" headless --with discovery daemon run
```

Stop the foreground worker with Ctrl-C. Restart with the same last command and environment. Use `daemon tick` in place of `daemon run` to advance once. A launched worker can continue after that tick exits. Read the discovery journal for pending and finished work. The standard tick summary counts Town actions separately.

```sh
"$town" discovery status
"$town" discovery show <key>
"$town" discovery pause
"$town" discovery cancel <queued-key>
"$town" discovery resume
"$town" discovery budget 8
```

Use an actual key from status in place of each angle-bracket placeholder. Pause prevents further starts. Work already in flight can finish and reach its Book. Cancel applies only to queued work. Budget is the cumulative number of reserved slots, including cancelled or failed inquiries. A budget increase grants up to 128 additional slots at once. It does not reset the existing journal.

## Operating boundaries

- **Signal.** One pair per suite, one explicitly shared regular UTF-8 file under `raw/` per registered Book, up to 16 KiB each. Both grants must name one another and match the canonical registered roots. A native wiki remains required for writeback. Registration itself grants no sharing. This is an operator-configured local experiment, with no multi-tenant consent service.
- **Discovery.** Enabling takes a silent baseline. Each changed nonempty page opens an independent local reading. Distinct, nonempty sources also invite the other Keeper to contrast both pages. Identical copies cannot corroborate one another. Only later fresh evidence can bring the same Keeper's previous question into the same kind of reading. Current answers never seed one another. A literal `PASS` ends that reading without filing a question.
- **Recovery.** Each branch has a content key, frozen packet, run store and worker files under `discovery/<key>/` beside the Town snapshot. One new worker can launch per tick. After an interrupted launch, Town can rejoin the same pending one-off once. A failed or interrupted running attempt stays visible. It cannot silently consume another model run. Model tools and web search are disabled.
- **Writeback.** MoonBook receives the question, the run ID and source hashes with review required. Stage `review` records that submission, not the current human decision. If acknowledgement is lost, Town checks the matching event and payload. An unresolved `uncertain` write requires inspection of the original Book event and pending page. Never delete the journal to force a retry.
- **Scope.** This is polling. Multiple edits between checks can collapse into one observation, including during pause or budget exhaustion. Raw notes, questions and provider logs remain local artifacts in the selected workspaces and should be treated as private. The configured model sees the selected observations. The pilot does not discover arbitrary partners, validate claims, run physical experiments or hand proposals to MoonProj automatically.
