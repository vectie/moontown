# Phase 37 · Local research through MoonGate

## What changed

The live station formerly required a strategic GPT role even when a dedicated local deployment was present. A MoonClaw research turn also rejected intermediate assistant tool requests as invalid answers. The station can now pin all three roles to a single local deployment, with no fallback and no debit to the cloud decision ledger. The existing split and cloud-only routes remain available.

MoonTown makes a directory from the owner's existing view. Full recent Book pages, shared board entries, library items and thread evidence remain in the frozen request. MoonClaw offers two read-only functions for these items. A resident may list keys or read records directly. The model chooses the question and which records to consult. The tools have no arbitrary filesystem, command or market execution capability. The existing MoonProj and MoonFish path remains responsible for experiments.

## Operating the route

For the updated station, install MoonBook's `cmd/main` as `daily/bin/book`
before updating Town. For a new local question, the harness passes the
owner's visible note titles and reasons to `wiki recall-notes` in a temporary
private file. It resolves up to three ranked references against their original
Book receipts. With no question it retains the recent-page view. Method
programs and watch results stay behind `read_evidence`. Large indexes are
available under `index/` keys. The 8K soft target estimates the new user
message including instructions. Tool responses, older history, and the
model's tool schema are separate. A retry uses the frozen packet.

The gateway and worker upgrades enable automatic prefix reuse. Preserve the
prior conversation and append each new message. A new session process can
reuse a live worker checkpoint. Changing the initial token sequence or
restarting the worker can require cold prefill.

1. Build the native MoonGate `cmd/local-gateway`, MoonClaw `cmd/research_session` and MoonTown `src/cmd/main` executables. Keep the live session executable at `daily/bin/session` and the town executable at `daily/bin/town`. Retain the previous binaries and launch configuration for rollback.
2. On the trusted user host, give the gateway its own loopback port, HTTPS origin, API prefix, deployment ID and the path to a private credential file. The credential stays outside launch arguments, repositories and research folders. Check that `/openclaw/v1/models` has the single intended model and tool support. The ordinary MoonGate listener must be on a different port.
3. For a fresh install, set `MOONTOWN_LOCAL_GATEWAY` to that loopback URL when running `scripts/daily-paper.mbtx`. An installed station reads `MOONTOWN_TASK_MODELS` from each of its three job environments. Keep the saved JSON and launch agent plists in sync. Pin thinking, emergence and coding to the same model. The local record names the gateway, model, LunaFlux engine, LunaCake cache and disabled fallback. The names describe routing intent. Use deployment logs to confirm actual inference.
4. An interrupted, unpublished wake from another model starts a separate serial and keeps its predecessor. A published wake must be settled first. Preserve the original request, session directory and Book on retry. The scheduled paper job, inbox and live station are independently managed. A pause must disable all three and drain or stop the dedicated listener. A restart needs the listener first.

## Acceptance on 2026-12-21

The dedicated route used DeepSeek V4.1 Flash 1214. A separate real inference check issued `list_evidence`, then `read_evidence` with the selected key, then returned the exact withheld value. The sealed MoonClaw receipt recorded two successful batches. Replaying a sealed request uses the stored answer.

The live run reopened eight interrupted wakes and one other resident joined. All nine started on DeepSeek. The gateway recorded follow-up requests carrying two calls and two results each. The operator paused before the nine live turns sealed. No completed research decision, new factor or Book write is claimed from these partial traces. The latest published market snapshot used in these packets was dated December 18.

Single-deployment requests queue at MoonGate. Eight initial upstream streams took roughly 25–28 seconds apiece and the larger ninth took 82 seconds, after 215 seconds in queue. Review queue time separately from generation. Count completed turns by terminal answer and sealed receipt. Count tool batches and matched results separately. The two live follow-ups with HTTP 200 prove transport, while a subsequent decision and Book readback still need observation after an authorized resume.
