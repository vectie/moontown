# MoonTown autonomous field research

For open-ended business discovery use the [two-project exploration workspace](venture-exploration.md). The commands below describe the optional structured review path.

The [Changping industry station](industry-research.md) uses a separate, pinned catalog for one-person semiconductor or compute-power work. It supports nationwide notices with a verified local supplier address.

The [field station](../../src/addons/discovery/field) runs a bounded research clock. It accepts a domain host with an evidence catalog, a read capability, a typed assessment function and an isolated MoonClaw session callback. Domain dependencies stay in the host. The operator command is part of `discovery`. It does not install a background service or enroll private Books.

## Changping operator commands

Build MoonBird's native opportunity worker from the sibling workspace. Only use a trusted binary. Set ROOT to a new absolute private directory. HOME and SESSION below follow the local MoonSuite installation.

```sh
moon -C ../moonbird/opportunity build .
HOST="$PWD/../moonbird/opportunity/_build/native/debug/build/vectie/moonbird_opportunity/moonbird_opportunity.exe"
ROOT="$PWD/../moonbird/.moonbird-data/field-run"
SESSION="$HOME/.moonsuite/products/moontown/daily/bin/session"
moon run src/cmd/main --target native -- discovery field run "$ROOT" "$HOST" 2 "$HOME/moonsuite" "$SESSION"
moon run src/cmd/main --target native -- discovery field status "$ROOT"
moon run src/cmd/main --target native -- discovery field verify "$ROOT" "$HOST" 2
```

The total target ranges from 1 to 32 rounds. Increase it to continue. A final optional interval of 0–86,400 seconds spaces new rounds in the foreground. Each new Beijing day gets its own source capture. `discovery field pause "$ROOT"` prevents the next round starting. `resume` clears a Town-owned pause marker. Launch the same target again if the worker has exited. No installation, schedule or automatic renewal persists beyond this command. The status command checks the local chain and counts peer references. Verify replays the domain host, requests, answers, checks and snapshots offline.

## What counts as research

The resident chooses a question, source, interface, search terms, falsifier and action. A second isolated request receives the retrieved evidence. Each request permits one validation repair. With four residents the hard maximum is 16 model requests per round. Requests can cost money. Public titles, excerpts and hypotheses enter the configured model route. No private Book or public posting is needed.

At most twelve previous entries are visible. Publication order follows the roster. Each resident can start, pass, branch, challenge a peer, follow an earlier finding or stop its own question. Closed entries disappear from the next window. A peer may have independently branched during the same blind round. The commons observer can suppress one redundant turn. A probe means a read and domain assessment. A peer reference establishes ancestry only. Neither is a measured customer outcome or proof of collective improvement.

The journal commits one round after all members have completed. A restart reuses sealed requests. Do not edit the roster, templates or day within a run. A retained public record, a resolved claim, and an accepted MoonBook memory have separate lifecycles. These studies do not publish to Books, authorize a purchase, or start a trading station.
