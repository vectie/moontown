# MoonTown communication hall

A building hosts sessions. A session has a roster, topic tables, an ordered message journal, and links to its resulting MoonBooks. People and agents can appear at more than one table. Each message records its sender and any number of recipients at that table. A reply refers to a previous message in the same conversation. A message with no recipients is a table announcement.

## Workspace contract

The native `communication_hall_writer` accepts `moontown.communication-hall.v1` JSON. `HallSession`, `HallActor`, `HallTable`, and `HallEvent` in `src/communication_hall/session.mbt` define the contract. IDs are workspace slugs. A Book-backed actor supplies its separate `book_id`. A producer can include bounded facts and a receipt link for a message. Links resolve to published outputs in the same MoonTown workspace.

Create an empty live session, add events directly, or publish a snapshot of a protocol's own journal.

```sh
moon run src/cmd/communication_hall_writer -- session.json
moon run src/cmd/communication_hall_writer -- append valley-market session-id 0 events.json
```

The workspace defaults to the desktop service's active suite and can be selected with `MOONTOWN_SUITE_ROOT`. Appending requires an expected cursor. Exact retries return the current cursor. A conflicting batch can read the current cursor before reassigning its event sequences. Publishing an extended snapshot uses the same lock and validates the existing prefix. Participants, memberships and artifacts can be added during a live session. Archiving ends writes to that session.

## Desktop access

Under `/api/communication-hall/<building>/sessions`, the list endpoint returns session summaries. Append `/<session>` for the roster, tables and MoonBook links. Append `/events/<cursor>` to that path for the next 100 journal rows, or `/inbox/<actor>/<cursor>` for rows addressed to that actor. Advance to the returned `next` cursor even when an inbox window is empty. The read scope is the current desktop workspace and its existing access gate. The local writer is the producer entry point.

The browser loads the hall on demand inside Valley Market. The standalone entry is `/communication-hall.html?building=valley-market`. The map stays available on exit, and the building header opens its original workbench. Archived sessions offer playback, seeking, table and participant filters and receipt links. Live sessions can follow the newest message or stay paused at a previously selected one. The scene depicts journal activity and the table roster. It uses the existing MoonTown resident assets and honors reduced motion.

The independent `investor-research` workspace is the financing producer. Its MoonClaw dispatch publishes the verified opening, counter, confirmation and standby batches when a hall writer and session ID are configured. Its publisher creates a session-specific MoonBook with the underlying receipts and the financing outcome. The MoonTown package also accepts journals from other protocols.
