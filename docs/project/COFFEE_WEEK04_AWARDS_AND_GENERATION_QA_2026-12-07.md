# Fourth-round display selections and fifth-round generation checks

## Confirmed scope

The owner authorized six AI display selections for fourth-round theme
「把冬天泡开」 after confirmation that its formal storage contains zero
generations, entries, votes and awards. Its archived state still exactly matches
the pre-fifth-release SHA-256. These display selections are not participant
records or vote results. Internal `ai:true`, `selection:organizer-display` and
the separate provenance file preserve their source.

| Display tier | Title | Display name | Art direction |
| --- | --- | --- | --- |
| 一等奖 | 冬天沿着热气醒来 | 云间 | Contemporary woodblock |
| 二等奖 | 窗上春信 | 南枝 | Ink and mineral pigment |
| 二等奖 | 融冰航线 | 岸芷 | Torn-paper collage |
| 三等奖 | 掌心有暖 | 晚禾 | Oil pastel |
| 三等奖 | 琥珀里的冬日 | 小岛 | Art Deco stained glass |
| 三等奖 | 海风回暖 | 汀白 | Etching and aquatint |

Original PNGs and 384px WebP previews are in
`src/ui/coffee-display/assets/week04-*`. The six thumbnails total about153KiB
of file content; all24 thumbnails together remain below1MiB. Originals load
when enlarged. Exact built-in image_gen prompts and source declarations are in
`COFFEE_WEEK04_DISPLAY_PROVENANCE.json`.

## Publication

Fourth-round groups lead the existing single bottom strip. Previous18 works,
the fifth-round Future Center cover, logos, QR images and cursor controls remain.
The native app's HTML polling can discover the new top-level JS URL; changing
only its nested award module would not trigger the existing fingerprint.

`scripts/publish-coffee-week04-awards.mbtx` stages immutable dependencies,
checks the previous HTML hash, saves the old HTML and publishes HTML last.
All15 released files were verified over public HTTPS against their staged hashes.
The publication receipt confirms no competition-state write.

- Live: `https://suanli.kechuangfuwu.com:8443/disp/`
- Data: `display-awards-round04-results-v1.js`
- Main: `display-round04-results-v1.js`
- Prior HTML: `b9722eb2673d05bab58300499233f1149b3d9eec445f8937ca93211156e29829`
- Release evidence: `output/coffee-quality-20261207/awards-release/`

## Real cluster generation

Fresh isolated event `banxing-coffee-week05-qa-quality-20261207` uses the
qualified fifth UI/runtime and the same cluster image provider, with its own
state path on the QA PVC. The formal event remained at revision0, zero entries
and generations, with its200-image budget intact.

Measured from clicking Generate to observing completion, including polling:

| Scenario | Phone width | Elapsed | Thumbnail |
| --- | --- | --- | --- |
| Signed-in, blank input uses fifth default | 390px | 9.667s | 17,990 bytes |
| Signed-in, custom print-style prompt | 320px | 11.014s | 16,988 bytes |
| Guest, blank input | 390px | 10.471s | 18,780 bytes |

All three retained the running/completed work after reload and retained edited
drafts through an offline/online/reload sequence. Guest submission opened login.
These sequential samples are not a20-user load test or a throughput guarantee.

Actual outputs are1024×1024. Winter, the red cup and architectural framing are
clear. The default still tends toward photography. Front-loading explicit
screen-print instructions produced a clear flat print in the measured sample;
an earlier sample rendered the graphic on the cup/table instead. This is a material
quality limit, not a generation failure. The marketing artwork generated with
the built-in image tool must not be presented as the cluster's output.

The inspected provider source passes the prompt unchanged to CLIPTextEncode,
with1024px latent,8 steps and CFG1; it adds no photography prefix. Text alone
also cannot guarantee the actual Future Center's exact geometry. No provider
or model settings were changed in this task.

## Verification

- Two phone users and scoped organizer: submit, private pending state, return
  with a reason, rejected work retained, resubmit, approve, public wall of2.
  Voting remains locked until the scheduled opening.
- Display:24 works, full original on enlargement, no horizontal overflow at
  320/390px, actual public3840px screenshot.
- Chromium and WebKit:17 playback checks including pause/resume, keyboard,
  native idle cursor, reduced-motion behavior and4K/phone layouts passed.
- Display unit tests11, coffee/theme tests26, creative_contest tests27 passed.
  Focused `moon info`, script formatting and whitespace checks completed;
  no public MoonBit interface changed.

Screenshots and sanitized receipts:
`output/coffee-quality-20261207/`. Test credentials and cookies stay outside the
repository. Existing organizer cookies had expired; the QA harness logged the
same scoped test account back in and checked its operator flag.

The extra quality QA event is intentionally outside the exact invitation-ID
allowlist, so it does not open a claim QR dialog. The canonical fifth event's
community QR is covered by the existing fifth-round unit and prior end-to-end
acceptance; this diagnostic run does not claim to revalidate that popup live.

## Repeating safely

Use `prepare-coffee-quality-qa.mbtx` only for a fresh isolated state. Cloned
Services must omit clusterIP/clusterIPs/IP-family allocation fields. Guest
polling uses `/guest`; `/mine` correctly returns401 for a guest. Do not reset a
closed/settled QA event or use formal participants for diagnostic images.
When repeating submission checks, withdraw the existing active test entry
first. Reposting the same active generation intentionally returns its existing
entry even when the supplied title differs. Screenshot image waits must exclude
closed details: layout rectangles alone do not establish visibility.

The dedicated quality QA route and deployment are stopped after acceptance,
while state, manifests and evidence are retained for inspection.

## Late infrastructure incident

After the initial successful generation and two-user workflow run, fresh-login
rechecks returned503 `identity-provider-unavailable`; formal authenticated
reads also returned503 `identity_unavailable`. This is not an invalid-password
result. Node `ubuntu` entered DiskPressure at10:48:32 UTC (18:48:32 Beijing).
Kubernetes events show eviction of both Keycloak replicas, its PostgreSQL and
the internal/public identity edges because of ephemeral-storage shortage.
Replacement pods were Pending under the disk-pressure taint.

Root filesystem availability was18GiB/457GiB during inspection, later rising
to63GiB while inspecting reproducible build caches. The guarded cleanup helper
aborted before any deletion; do not attribute that space recovery to this task.
OIDC CA and the observed internal-edge leaf were within their validity periods.
Do not change authentication deadlines, grant privileges or bypass TLS to hide
this operational failure. Fresh-login acceptance must be repeated after the
identity workloads recover, rather than relying on the earlier valid sessions.

The node's imageFs shared the root filesystem and still had less than its15%
free-space threshold even after root availability rose to63GiB. A bounded
maintenance Job then mounted only ten verified historical MoonBit `_build`
directories. Module metadata remained outside its writable mounts; the prior
preflight checked active executable paths and workload hostPath references.
It ran as UID0 with privileged:false, allowPrivilegeEscalation:false, no
service-account token, a read-only root filesystem and all Linux capabilities
dropped. Its command made no network calls. It removed reproducible build
outputs; two owner-protected directories were skipped with permission errors.
Availability subsequently reached96GiB; checked caches in r54/r57 became4KiB
directories while their source modules remained present.

Retain the failed maintenance iterations: an ordinary Job was immediately
evicted under DiskPressure; a critical retry could not pull its image while
the registry was unavailable. The final bounded Job used the node-observed,
already-cached BusyBox digest with imagePullPolicy Never and temporary node
critical priority. Its overall status was Error because two directories were
protected, despite reclaiming space from the remaining caches. No broad host
mount, authentication-policy change or database/model cleanup was used.
Manifests and observations are under the remote diagnostic evidence directory.

DiskPressure subsequently became False and the private registry rolled out
successfully. Only failed/not-started identity pods were recycled to reset
image-pull backoff; the pinned images, TLS checks and authentication policy were
preserved. Account acceptance is repeated with fresh sessions after startup.

Two original dependency images were no longer pullable after cache loss.
The existing LunaNexa `recover-registry-cache.mbtx` workflow was reused with
fresh evidence/output paths to import the original Keycloak index ff4257d…
from the retained Nov9 OCI archive. The retained PostgreSQL image layout was
republished as the same4fae780… digest; its publisher verifies original16.15
layers and executable config, allowing only the existing recovery metadata
label. Both identity DB and main DB keep their existing PVCs and image pins.
Original archives/layouts remain; task-created duplicate image exports were
removed after keeping their index/hash receipts. Maintenance pods/jobs were
removed after retaining their observations.

Final fresh-login protocol checks returned200 throughout: password login
1,038ms, browser session34ms, profile100ms, formal authenticated read72ms.
The session probe supplies normal same-origin Sec-Fetch-Site and empty
Sec-Fetch-Dest headers; omitting them correctly returns401 and must not be
misdiagnosed as an outage. Another actual guest image completed in9.674s after
recovery, with reload/offline retention and the login gate rechecked. The final
two-user/organizer submission/return/resubmit/approve flow and live24-work
4K/phone checks passed again. Formal event remained revision0, zero test
entries/generations and budget200. The quality QA route/provider access and
deployment were stopped afterward; raw fourth-state hash still matched.
