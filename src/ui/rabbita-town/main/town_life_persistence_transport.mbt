///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_value")
#derive(Debug, Eq, ToJson, FromJson)
priv struct TownLifeTransportEnvelope {
  /// Browser-only metadata around one serialized `TownLifeSave`. Domain merge
  /// semantics stay in `town_life_persistence.mbt`; V3 transport shards are
  /// immutable facts identified by `(writer_id, sequence)`.
  transport_version : Int32
  writer_id : String
  sequence : Int32
  written_at_ms : Double
  payload : String
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_value")
#derive(Debug, Eq, ToJson, FromJson)
priv struct TownLifeTransportEntry {
  /// `localStorage` enumeration order is unspecified, so the JS boundary emits
  /// encoded key/value entries and MoonBit sorts them before reconciliation.
  key : String
  raw : String
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_value")
#derive(Debug, Eq, FromJson)
priv struct TownLifeTransportWriterStamp {
  writer_id : String
  sequence : Int32
}

///|
/// One domain-valid payload selected for reconciliation. V3 envelopes with
/// the same writer are cumulative, so only the greatest valid sequence is
/// needed; checkpoints and legacy direct saves use an empty writer identity
/// and remain independent inputs.
priv struct TownLifeTransportSelectedSave {
  key : String
  writer_id : String
  sequence : Int32
  payload : String
}

///|
priv struct TownLifeTransportReadableSaves {
  texts : Array[String]
  accepted_shard_keys : Array[String]
}

///|
let town_life_transport_version = 3

///|
let town_life_v3_shard_prefix = "moontown-town-life-v3-shard:"

///|
fn town_life_transport_decode_entry(text : String) -> TownLifeTransportEntry? {
  let parsed = @json.parse(text) catch { _ => return None }
  Some(@json.from_json(parsed) catch { _ => return None })
}

///|
fn town_life_transport_decode_envelope(
  raw : String,
) -> TownLifeTransportEnvelope? {
  let parsed = @json.parse(raw) catch { _ => return None }
  let envelope : TownLifeTransportEnvelope = @json.from_json(parsed) catch {
    _ => return None
  }
  if envelope.transport_version != town_life_transport_version ||
    envelope.writer_id.is_empty() ||
    envelope.sequence < 1 ||
    envelope.payload.is_empty() {
    None
  } else {
    Some(envelope)
  }
}

///|
/// Migration checkpoints contain a save directly. V3 writer shards wrap the
/// save in a transport envelope. Unknown/legacy values remain raw so the
/// normal TownLife decoder can accept or reject them.
fn town_life_transport_payload(raw : String) -> String {
  match town_life_transport_decode_envelope(raw) {
    Some(envelope) => envelope.payload
    None => raw
  }
}

///|
fn town_life_transport_save_texts(
  encoded_entries : ArrayView[String],
) -> Array[String] {
  let entries : Array[TownLifeTransportEntry] = []
  for encoded in encoded_entries {
    match town_life_transport_decode_entry(encoded) {
      Some(entry) if !entry.raw.is_empty() => entries.push(entry)
      _ => ()
    }
  }
  entries.sort_by((left, right) => left.key.compare(right.key))
  entries.map(entry => town_life_transport_payload(entry.raw))
}

///|
/// Select the bounded V3 read authority while retaining every domain-valid
/// shard in the exact-observation manifest. `persist_town_life_model_result`
/// reads and reconciles all durable authority immediately before every V3
/// write, making a greater sequence from one writer a cumulative superset of
/// its lower sequences. We still decode every candidate: an invalid newest
/// payload is retained on disk and the greatest older valid payload wins.
fn town_life_transport_latest_valid_v3_saves(
  entries : ArrayView[TownLifeTransportEntry],
) -> TownLifeTransportReadableSaves {
  let selected : Array[TownLifeTransportSelectedSave] = []
  let accepted_shard_keys : Array[String] = []
  for entry in entries {
    let payload = town_life_transport_payload(entry.raw)
    if town_life_decode_save(payload) is None {
      continue
    }
    match town_life_transport_decode_envelope(entry.raw) {
      Some(envelope) if entry.key.has_prefix(town_life_v3_shard_prefix) &&
        entry.key ==
        town_life_v3_shard_key(envelope.writer_id, envelope.sequence) => {
        accepted_shard_keys.push(entry.key)
        let next : TownLifeTransportSelectedSave = {
          key: entry.key,
          writer_id: envelope.writer_id,
          sequence: envelope.sequence,
          payload,
        }
        let mut found = -1
        for index, current in selected {
          if current.writer_id == envelope.writer_id {
            found = index
            break
          }
        }
        if found < 0 {
          selected.push(next)
        } else {
          let current = selected[found]
          if envelope.sequence > current.sequence ||
            (
              envelope.sequence == current.sequence &&
              entry.key.compare(current.key) > 0
            ) {
            selected[found] = next
          }
        }
      }
      _ =>
        selected.push({ key: entry.key, writer_id: "", sequence: 0, payload, })
    }
  }
  selected.sort_by((left, right) => left.key.compare(right.key))
  accepted_shard_keys.sort_by((left, right) => left.compare(right))
  { texts: selected.map(candidate => candidate.payload), accepted_shard_keys, }
}

///|
/// Pure key derivation mirrors the browser transport and is kept testable.
fn town_life_v3_shard_key(writer_id : String, sequence : Int32) -> String {
  let sequence_text = sequence.max(1).to_string()
  let padding = String::make(16 - sequence_text.length().min(16), '0')
  "\{town_life_v3_shard_prefix}\{writer_id}:\{padding}\{sequence_text}"
}

///|
/// V1 is migration input only. V3's permanent fence prevents this source from
/// being consulted again after the one-time import.
fn browser_town_life_v1_migration_save_text() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      match
        @bridge.attempt(() => {
          return Some(
            @bridge.or_else(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "localStorage"),
                "getItem",
                [@bridge.value("moontown-town-life-v1")],
              ),
              () => @bridge.value(""),
            ),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("")
      }
      @bridge.missing
    }),
    [],
  ).cast()
}

///|
/// V2 is also migration input only. This reader deliberately has no runtime
/// subscription: old deployed V2 writers are ignored once the V3 fence lands.
fn browser_town_life_v2_migration_raw_entries_ffi() -> FixedArray[String] {
  @bridge.invoke(
    @bridge.value(() => {
      let v_checkpoint_key : @bridge.V = @bridge.value("moontown-town-life-v2")
      let v_writer_prefix : @bridge.V = @bridge.value(
        "moontown-town-life-v2-writer:",
      )
      let v_entries : @bridge.V = @bridge.list([])
      match
        @bridge.attempt(() => {
          let v_storage : @bridge.V = @bridge.get(
            @bridge.global("globalThis"),
            "localStorage",
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_storage))) {
            return Some(v_entries)
          }
          let v_checkpoint : @bridge.V = @bridge.or_else(
            @bridge.call(v_storage, "getItem", [v_checkpoint_key]),
            () => @bridge.value(""),
          )
          if @bridge.truth(v_checkpoint) {
            @bridge.call(v_entries, "push", [
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("key", v_checkpoint_key),
                  ("raw", v_checkpoint),
                ]),
              ]),
            ])
            |> ignore
          }
          let v_writers : @bridge.V = @bridge.list([])
          {
            let mut v_index : @bridge.V = @bridge.value(0)
            let mut first_416 = true
            while true {
              if first_416 {
                first_416 = false
              } else {
                ({
                  v_index = @bridge.add(v_index, @bridge.value(1))
                  v_index
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_index,
                      @bridge.get(v_storage, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
              v_key.val = @bridge.or_else(
                @bridge.call(v_storage, "key", [v_index]),
                () => @bridge.value(""),
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_key.val, "startsWith", [v_writer_prefix]),
                    ),
                  ),
                ) {
                continue
              }
              let v_raw : @bridge.V = @bridge.or_else(
                @bridge.call(v_storage, "getItem", [v_key.val]),
                () => @bridge.value(""),
              )
              if @bridge.truth(v_raw) {
                @bridge.call(v_writers, "push", [
                  @bridge.object([("key", v_key.val), ("raw", v_raw)]),
                ])
                |> ignore
              }
            }
          }
          @bridge.call(v_writers, "sort", [
            @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
              @bridge.call(@bridge.get(v_left, "key"), "localeCompare", [
                @bridge.get(v_right, "key"),
              ])
            }),
          ])
          |> ignore
          for item_738 in @bridge.entries(v_writers) {
            let v_entry : @bridge.V = item_738
            @bridge.call(v_entries, "push", [
              @bridge.call(@bridge.global("JSON"), "stringify", [v_entry]),
            ])
            |> ignore
          }
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      return v_entries
    }),
    [],
  ).cast()
}

///|
// Keep the MoonBit array API while the JavaScript boundary receives native JS arrays.
#cfg(target="js")
fn browser_town_life_v2_migration_raw_entries() -> Array[String] {
  Array::from_fixed_array(browser_town_life_v2_migration_raw_entries_ffi())
}

///|
fn browser_town_life_v2_migration_save_texts() -> Array[String] {
  town_life_transport_save_texts(browser_town_life_v2_migration_raw_entries())
}

///|
fn browser_town_life_v3_migration_fenced() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      match
        @bridge.attempt(() => {
          return Some(
            @bridge.value(
              @bridge.equal(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "localStorage"),
                  "getItem",
                  [@bridge.value("moontown-town-life-v3-migrated")],
                ),
                @bridge.value("1"),
              ),
            ),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value(false)
      }
      @bridge.missing
    }),
    [],
  ).cast()
}

///|
/// A migration checkpoint is itself immutable. Concurrent first-open tabs use
/// distinct checkpoint keys, so neither can overwrite the other's cutoff
/// state; normal reconciliation safely joins both.
fn browser_install_town_life_v3_migration_checkpoint(text : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_text : @bridge.V) => {
        match
          @bridge.attempt(() => {
            let v_random : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_storage : @bridge.V = @bridge.get(
              @bridge.global("globalThis"),
              "localStorage",
            )
            if @bridge.truth(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_storage)), () => {
                  @bridge.value(!@bridge.truth(v_text))
                }),
              ) {
              return Some(@bridge.missing)
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(v_storage, "getItem", [
                      @bridge.value("moontown-town-life-v3-migrated"),
                    ]),
                    @bridge.value("1"),
                  ),
                ),
              ) {
              return Some(@bridge.missing)
            }
            v_random.val = @bridge.or_else(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "crypto"),
                "randomUUID",
                [],
              ),
              () => {
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.call(
                      @bridge.call(@bridge.global("Date"), "now", []),
                      "toString",
                      [@bridge.value(36)],
                    ),
                  ) +
                  "-" +
                  @bridge.text(
                    @bridge.call(
                      @bridge.call(
                        @bridge.call(@bridge.global("Math"), "random", []),
                        "toString",
                        [@bridge.value(36)],
                      ),
                      "slice",
                      [@bridge.value(2)],
                    ),
                  ) +
                  "",
                )
              },
            )
            let v_key : @bridge.V = @bridge.value(
              "moontown-town-life-v3-checkpoint:" +
              @bridge.text(v_random.val) +
              "",
            )
            @bridge.call(v_storage, "setItem", [v_key, v_text]) |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(v_storage, "getItem", [v_key]),
                    v_text,
                  ),
                ),
              ) {
              @bridge.call(v_storage, "setItem", [
                @bridge.value("moontown-town-life-v3-migrated"),
                @bridge.value("1"),
              ])
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
      [@bridge.value(text)],
    ),
  )
}

///|
fn browser_fence_town_life_v3_migration() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        match
          @bridge.attempt(() => {
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "setItem",
              [
                @bridge.value("moontown-town-life-v3-migrated"),
                @bridge.value("1"),
              ],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
/// List V3 checkpoints and immutable shards. The exact raw shard set is kept
/// as a short-lived observed manifest for the next cumulative write. A
/// compactor can delete only byte-identical keys from that captured set.
fn browser_town_life_v3_raw_entries_ffi() -> FixedArray[String] {
  @bridge.invoke(
    @bridge.value(() => {
      let v_checkpoint_prefix : @bridge.V = @bridge.value(
        "moontown-town-life-v3-checkpoint:",
      )
      let v_shard_prefix : @bridge.V = @bridge.value(
        "moontown-town-life-v3-shard:",
      )
      let v_entries : @bridge.V = @bridge.list([])
      let v_observed_shards : @bridge.V = @bridge.list([])
      match
        @bridge.attempt(() => {
          let v_storage : @bridge.V = @bridge.get(
            @bridge.global("globalThis"),
            "localStorage",
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_storage))) {
            return Some(v_entries)
          }
          let v_found : @bridge.V = @bridge.list([])
          {
            let mut v_index : @bridge.V = @bridge.value(0)
            let mut first_290 = true
            while true {
              if first_290 {
                first_290 = false
              } else {
                ({
                  v_index = @bridge.add(v_index, @bridge.value(1))
                  v_index
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_index,
                      @bridge.get(v_storage, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
              v_key.val = @bridge.or_else(
                @bridge.call(v_storage, "key", [v_index]),
                () => @bridge.value(""),
              )
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(v_key.val, "startsWith", [
                          v_checkpoint_prefix,
                        ]),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(v_key.val, "startsWith", [v_shard_prefix]),
                        ),
                      )
                    },
                  ),
                ) {
                continue
              }
              let v_raw : @bridge.V = @bridge.or_else(
                @bridge.call(v_storage, "getItem", [v_key.val]),
                () => @bridge.value(""),
              )
              if @bridge.truth(v_raw) {
                @bridge.call(v_found, "push", [
                  @bridge.object([("key", v_key.val), ("raw", v_raw)]),
                ])
                |> ignore
              }
            }
          }
          @bridge.call(v_found, "sort", [
            @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
              @bridge.call(@bridge.get(v_left, "key"), "localeCompare", [
                @bridge.get(v_right, "key"),
              ])
            }),
          ])
          |> ignore
          for item_654 in @bridge.entries(v_found) {
            let v_entry : @bridge.V = item_654
            @bridge.call(v_entries, "push", [
              @bridge.call(@bridge.global("JSON"), "stringify", [v_entry]),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.call(@bridge.get(v_entry, "key"), "startsWith", [
                  v_shard_prefix,
                ]),
              ) {
              @bridge.call(v_observed_shards, "push", [v_entry]) |> ignore
            }
          }
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownTownLifeV3Observed",
            @bridge.object([
              ("capturedAtMs", @bridge.call(@bridge.global("Date"), "now", [])),
              ("entries", v_observed_shards),
            ]),
          )
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      return v_entries
    }),
    [],
  ).cast()
}

///|
// Keep the MoonBit array API while the JavaScript boundary receives native JS arrays.
#cfg(target="js")
fn browser_town_life_v3_raw_entries() -> Array[String] {
  Array::from_fixed_array(browser_town_life_v3_raw_entries_ffi())
}

///|
fn browser_restrict_town_life_v3_observed_shards_ffi(
  accepted_keys : FixedArray[String],
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_accepted_keys : @bridge.V) => {
        let v_observed : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3Observed",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_observed))) {
          return @bridge.missing
        }
        let v_accepted : @bridge.V = @bridge.construct(@bridge.global("Set"), [
          v_accepted_keys,
        ])
        @bridge.put(
          v_observed,
          "entries",
          @bridge.call(@bridge.get(v_observed, "entries"), "filter", [
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.call(v_accepted, "has", [@bridge.get(v_entry, "key")])
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(accepted_keys)],
    ),
  )
}

///|
// Keep the MoonBit array API while the JavaScript boundary receives native JS arrays.
#cfg(target="js")
fn browser_restrict_town_life_v3_observed_shards(
  accepted_keys : Array[String],
) -> Unit {
  browser_restrict_town_life_v3_observed_shards_ffi(
    FixedArray::from_array(accepted_keys[:]),
  )
}

///|
/// A syntactically valid transport envelope is not automatically safe to
/// compact: its domain payload must decode too. Only successfully decoded V3
/// shards remain in the exact-observation deletion manifest; corrupt or future
/// payloads stay on disk for recovery.
fn browser_town_life_v3_save_texts() -> Array[String] {
  let entries : Array[TownLifeTransportEntry] = []
  for encoded in browser_town_life_v3_raw_entries() {
    match town_life_transport_decode_entry(encoded) {
      Some(entry) if !entry.raw.is_empty() => entries.push(entry)
      _ => ()
    }
  }
  entries.sort_by((left, right) => left.key.compare(right.key))
  let readable = town_life_transport_latest_valid_v3_saves(entries)
  browser_restrict_town_life_v3_observed_shards(readable.accepted_shard_keys)
  readable.texts
}

///|
/// Returns one sessionStorage-stable writer identity and an independently
/// monotonic shard sequence. The sequence is recovered from immutable V3 keys
/// as well as sessionStorage, so a reload never reuses an existing dot.
fn browser_town_life_v3_writer_stamp_json(reserve_sequence : Bool) -> String {
  @bridge.invoke(
    @bridge.value((v_reserve_sequence : @bridge.V) => {
      let v_shard_prefix : @bridge.V = @bridge.value(
        "moontown-town-life-v3-shard:",
      )
      let v_lease_prefix : @bridge.V = @bridge.value(
        "moontown-town-life-v3-lease:",
      )
      let v_id_key : @bridge.V = @bridge.value(
        "moontown-town-life-v3-writer-id",
      )
      let v_sequence_key : @bridge.V = @bridge.value(
        "moontown-town-life-v3-writer-sequence",
      )
      let v_random_id : @bridge.V = @bridge.value(() => {
        @bridge.or_else(
          @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "crypto"),
            "randomUUID",
            [],
          ),
          () => {
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.call(
                  @bridge.call(@bridge.global("Date"), "now", []),
                  "toString",
                  [@bridge.value(36)],
                ),
              ) +
              "-" +
              @bridge.text(
                @bridge.call(
                  @bridge.call(
                    @bridge.call(@bridge.global("Math"), "random", []),
                    "toString",
                    [@bridge.value(36)],
                  ),
                  "slice",
                  [@bridge.value(2)],
                ),
              ) +
              "",
            )
          },
        )
      })
      let v_session : @bridge.V = @bridge.invoke(
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              return Some(
                @bridge.get(@bridge.global("globalThis"), "sessionStorage"),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => return @bridge.null_value
          }
          @bridge.missing
        }),
        [],
      )
      let v_storage : @bridge.V = @bridge.invoke(
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              return Some(
                @bridge.get(@bridge.global("globalThis"), "localStorage"),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => return @bridge.null_value
          }
          @bridge.missing
        }),
        [],
      )
      let mut v_state : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownTownLifeV3WriterState",
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_state))) {
        let mut v_writer_id : @bridge.V = @bridge.value("")
        match
          @bridge.attempt(() => {
            ({
              v_writer_id = @bridge.or_else(
                @bridge.method_if(v_session, "getItem", [v_id_key]),
                () => @bridge.value(""),
              )
              v_writer_id
            })
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^[A-Za-z0-9._-]{8,160}$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [v_writer_id],
                ),
              ),
            ),
          ) {
          ({
            v_writer_id = @bridge.invoke(v_random_id, [])
            v_writer_id
          })
          |> ignore
        }
        let v_owner_token : @bridge.V = @bridge.invoke(v_random_id, [])
        let v_read_lease : @bridge.V = @bridge.value((v_id : @bridge.V) => {
          match
            @bridge.attempt(() => {
              return Some(
                @bridge.call(@bridge.global("JSON"), "parse", [
                  @bridge.alternative(
                    @bridge.method_if(v_storage, "getItem", [
                      @bridge.value(
                        "" +
                        @bridge.text(v_lease_prefix) +
                        "" +
                        @bridge.text(v_id) +
                        "",
                      ),
                    ]),
                    () => @bridge.value("null"),
                  ),
                ]),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => return @bridge.null_value
          }
          @bridge.missing
        })
        let v_existing_lease : @bridge.V = @bridge.invoke(v_read_lease, [
          v_writer_id,
        ])
        let mut v_lease_sequence : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "max",
          [
            @bridge.value(0),
            @bridge.alternative(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(v_existing_lease, "last_sequence"),
              ]),
              () => @bridge.value(0),
            ),
          ],
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(v_existing_lease, () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_existing_lease, "released"),
                    @bridge.value(true),
                  ),
                )
              }),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_existing_lease, "owner_token"),
                    v_owner_token,
                  ),
                )
              },
            ),
          ) {
          ({
            v_writer_id = @bridge.value(
              "" +
              @bridge.text(v_writer_id) +
              "-" +
              @bridge.text(
                @bridge.call(@bridge.invoke(v_random_id, []), "slice", [
                  @bridge.value(0),
                  @bridge.value(12),
                ]),
              ) +
              "",
            )
            v_writer_id
          })
          |> ignore
          ({
            v_lease_sequence = @bridge.value(0)
            v_lease_sequence
          })
          |> ignore
        }
        let mut v_sequence : @bridge.V = @bridge.value(0)
        match
          @bridge.attempt(() => {
            ({
              v_sequence = @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0),
                @bridge.alternative(
                  @bridge.call(@bridge.global("Number"), "parseInt", [
                    @bridge.or_else(
                      @bridge.method_if(v_session, "getItem", [v_sequence_key]),
                      () => @bridge.value("0"),
                    ),
                    @bridge.value(10),
                  ]),
                  () => @bridge.value(0),
                ),
                v_lease_sequence,
              ])
              v_sequence
            })
            |> ignore
            let v_own_prefix : @bridge.V = @bridge.value(
              "" +
              @bridge.text(v_shard_prefix) +
              "" +
              @bridge.text(v_writer_id) +
              ":",
            )
            {
              let mut v_index : @bridge.V = @bridge.value(0)
              let mut first_1590 = true
              while true {
                if first_1590 {
                  first_1590 = false
                } else {
                  ({
                    v_index = @bridge.add(v_index, @bridge.value(1))
                    v_index
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        v_index,
                        @bridge.or_else(@bridge.get(v_storage, "length"), () => {
                          @bridge.value(0)
                        }),
                        "<",
                      ),
                    ),
                  ) {
                  break
                }
                let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
                v_key.val = @bridge.or_else(
                  @bridge.call(v_storage, "key", [v_index]),
                  () => @bridge.value(""),
                )
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(v_key.val, "startsWith", [v_own_prefix]),
                      ),
                    ),
                  ) {
                  continue
                }
                let v_candidate : @bridge.V = @bridge.call(
                  @bridge.global("Number"),
                  "parseInt",
                  [
                    @bridge.call(v_key.val, "slice", [
                      @bridge.get(v_own_prefix, "length"),
                    ]),
                    @bridge.value(10),
                  ],
                )
                if @bridge.truth(
                    @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                      v_candidate,
                    ]),
                  ) {
                  ({
                    v_sequence = @bridge.call(@bridge.global("Math"), "max", [
                      v_sequence, v_candidate,
                    ])
                    v_sequence
                  })
                  |> ignore
                }
              }
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        ({
          v_state = @bridge.object([
            ("writerId", v_writer_id),
            ("ownerToken", v_owner_token),
            ("sequence", v_sequence),
          ])
          v_state
        })
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3WriterState",
          v_state,
        )
        |> ignore
        match
          @bridge.attempt(() => {
            @bridge.method_if(v_session, "setItem", [v_id_key, v_writer_id])
            |> ignore
            @bridge.method_if(v_session, "setItem", [
              v_sequence_key,
              @bridge.invoke(@bridge.global("String"), [v_sequence]),
            ])
            |> ignore
            @bridge.method_if(v_storage, "setItem", [
              @bridge.value(
                "" +
                @bridge.text(v_lease_prefix) +
                "" +
                @bridge.text(v_writer_id) +
                "",
              ),
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("owner_token", v_owner_token),
                  ("released", @bridge.value(false)),
                  (
                    "updated_at_ms",
                    @bridge.call(@bridge.global("Date"), "now", []),
                  ),
                  ("last_sequence", v_sequence),
                ]),
              ]),
            ])
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.value(
                  @bridge.kind(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "addEventListener",
                    ),
                  ),
                ),
                @bridge.value("function"),
              ),
            ),
          ) {
          @bridge.put(
            v_state,
            "heartbeat",
            @bridge.call(@bridge.global("globalThis"), "setInterval", [
              @bridge.value(() => {
                match
                  @bridge.attempt(() => {
                    let v_key : @bridge.V = @bridge.value(
                      "" +
                      @bridge.text(v_lease_prefix) +
                      "" +
                      @bridge.text(@bridge.get(v_state, "writerId")) +
                      "",
                    )
                    let v_lease : @bridge.V = @bridge.call(
                      @bridge.global("JSON"),
                      "parse",
                      [
                        @bridge.alternative(
                          @bridge.method_if(v_storage, "getItem", [v_key]),
                          () => @bridge.value("null"),
                        ),
                      ],
                    )
                    if @bridge.truth(
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_lease, "owner_token"),
                            @bridge.get(v_state, "ownerToken"),
                          ),
                        ),
                      ) {
                      return Some(@bridge.missing)
                    }
                    @bridge.call(v_storage, "setItem", [
                      v_key,
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.object([
                          ("owner_token", @bridge.get(v_state, "ownerToken")),
                          ("released", @bridge.value(false)),
                          (
                            "updated_at_ms",
                            @bridge.call(@bridge.global("Date"), "now", []),
                          ),
                          ("last_sequence", @bridge.get(v_state, "sequence")),
                        ]),
                      ]),
                    ])
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(_) => ()
                }
                @bridge.missing
              }),
              @bridge.value(30000),
            ]),
          )
          |> ignore
          let v_release_lease : @bridge.V = @bridge.value((v_event : @bridge.V) => {
            if @bridge.truth(@bridge.get(v_event, "persisted")) {
              return @bridge.missing
            }
            @bridge.call(@bridge.global("globalThis"), "clearInterval", [
              @bridge.get(v_state, "heartbeat"),
            ])
            |> ignore
            match
              @bridge.attempt(() => {
                let v_key : @bridge.V = @bridge.value(
                  "" +
                  @bridge.text(v_lease_prefix) +
                  "" +
                  @bridge.text(@bridge.get(v_state, "writerId")) +
                  "",
                )
                let v_lease : @bridge.V = @bridge.call(
                  @bridge.global("JSON"),
                  "parse",
                  [
                    @bridge.alternative(
                      @bridge.method_if(v_storage, "getItem", [v_key]),
                      () => @bridge.value("null"),
                    ),
                  ],
                )
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_lease, "owner_token"),
                        @bridge.get(v_state, "ownerToken"),
                      ),
                    ),
                  ) {
                  return Some(@bridge.missing)
                }
                @bridge.call(v_storage, "removeItem", [v_key]) |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) => ()
            }
            @bridge.missing
          })
          @bridge.call(@bridge.global("globalThis"), "addEventListener", [
            @bridge.value("pagehide"),
            v_release_lease,
          ])
          |> ignore
          @bridge.call(@bridge.global("globalThis"), "addEventListener", [
            @bridge.value("unload"),
            v_release_lease,
          ])
          |> ignore
        }
      }
      if @bridge.truth(v_reserve_sequence) {
        @bridge.put(
          v_state,
          "sequence",
          @bridge.add(@bridge.get(v_state, "sequence"), @bridge.value(1)),
        )
        |> ignore
        match
          @bridge.attempt(() => {
            @bridge.method_if(v_session, "setItem", [
              v_sequence_key,
              @bridge.invoke(@bridge.global("String"), [
                @bridge.get(v_state, "sequence"),
              ]),
            ])
            |> ignore
            let v_key : @bridge.V = @bridge.value(
              "" +
              @bridge.text(v_lease_prefix) +
              "" +
              @bridge.text(@bridge.get(v_state, "writerId")) +
              "",
            )
            let v_lease : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.method_if(v_storage, "getItem", [v_key]),
                  () => @bridge.value("null"),
                ),
              ],
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_lease, "owner_token"),
                    @bridge.get(v_state, "ownerToken"),
                  ),
                ),
              ) {
              @bridge.call(v_storage, "setItem", [
                v_key,
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("owner_token", @bridge.get(v_state, "ownerToken")),
                    ("released", @bridge.value(false)),
                    (
                      "updated_at_ms",
                      @bridge.call(@bridge.global("Date"), "now", []),
                    ),
                    ("last_sequence", @bridge.get(v_state, "sequence")),
                  ]),
                ]),
              ])
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      return @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("writer_id", @bridge.get(v_state, "writerId")),
          ("sequence", @bridge.get(v_state, "sequence")),
        ]),
      ])
    }),
    [@bridge.value(reserve_sequence)],
  ).cast()
}

///|
fn town_life_transport_writer_stamp(
  reserve_sequence : Bool,
) -> TownLifeTransportWriterStamp {
  let text = browser_town_life_v3_writer_stamp_json(reserve_sequence)
  let parsed = @json.parse(text) catch {
    _ => return { writer_id: "writer-unavailable", sequence: 0, }
  }
  @json.from_json(parsed) catch {
    _ => { writer_id: "writer-unavailable", sequence: 0, }
  }
}

///|
fn browser_town_life_v3_writer_id() -> String {
  town_life_transport_writer_stamp(false).writer_id
}

///|
fn browser_town_life_v3_next_writer_sequence() -> Int32 {
  town_life_transport_writer_stamp(true).sequence
}

///|
/// Installs and byte-for-byte verifies a new immutable cumulative shard
/// synchronously, before any broadcast or asynchronous Web-Lock work is
/// scheduled. Navigation may then cancel compaction without losing the new
/// state. Under Web Locks, exact captured older shard keys are removed. A
/// concurrent writer creates an unobserved key and is therefore retained.
/// Without Web Locks, the same byte-exact captured deletion runs synchronously
/// after verification; mutable lease cleanup remains lock-only. On quota/write
/// failure or with a stale observation manifest, deletion is disabled.
fn browser_write_town_life_v3_writer_shard(
  text : String,
  sequence : Int32,
) -> Bool {
  @bridge.invoke(
    @bridge.value((v_text : @bridge.V, v_sequence : @bridge.V) => {
      let mut v_text = v_text
      let v_locks : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_ticket : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_shard_prefix : @bridge.V = @bridge.value(
        "moontown-town-life-v3-shard:",
      )
      let v_lease_prefix : @bridge.V = @bridge.value(
        "moontown-town-life-v3-lease:",
      )
      let v_lock_name : @bridge.V = @bridge.value(
        "moontown-town-life-v3-compaction",
      )
      let v_abandoned_lease_ms : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(7)) *
                    @bridge.number(@bridge.value(24)),
                  ),
                ) *
                @bridge.number(@bridge.value(60)),
              ),
            ) *
            @bridge.number(@bridge.value(60)),
          ),
        ) *
        @bridge.number(@bridge.value(1000)),
      )
      let v_state : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownTownLifeV3WriterState",
      )
      let v_storage : @bridge.V = @bridge.invoke(
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              return Some(
                @bridge.get(@bridge.global("globalThis"), "localStorage"),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => return @bridge.null_value
          }
          @bridge.missing
        }),
        [],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_state)), () => {
              @bridge.value(!@bridge.truth(v_storage))
            }),
            () => @bridge.value(!@bridge.truth(v_text)),
          ),
        ) {
        return @bridge.value(false)
      }
      let v_target_sequence : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "max",
        [
          @bridge.value(1),
          @bridge.alternative(
            @bridge.invoke(@bridge.global("Number"), [v_sequence]),
            () => @bridge.value(0),
          ),
        ],
      )
      let v_sequence_text : @bridge.V = @bridge.call(
        @bridge.invoke(@bridge.global("String"), [v_target_sequence]),
        "padStart",
        [@bridge.value(16), @bridge.value("0")],
      )
      let v_key : @bridge.V = @bridge.value(
        "" +
        @bridge.text(v_shard_prefix) +
        "" +
        @bridge.text(@bridge.get(v_state, "writerId")) +
        ":" +
        @bridge.text(v_sequence_text) +
        "",
      )
      let mut v_raw : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [
          @bridge.object([
            ("transport_version", @bridge.value(3)),
            ("writer_id", @bridge.get(v_state, "writerId")),
            ("sequence", v_target_sequence),
            ("written_at_ms", @bridge.call(@bridge.global("Date"), "now", [])),
            ("payload", v_text),
          ]),
        ],
      )
      let mut v_observed_state : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownTownLifeV3Observed",
      )
      let v_observation_fresh : @bridge.V = @bridge.and_then(v_observed_state, () => {
        @bridge.value(
          @bridge.compare(
            @bridge.value(
              @bridge.number(@bridge.call(@bridge.global("Date"), "now", [])) -
              @bridge.number(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_observed_state, "capturedAtMs"),
                ]),
              ),
            ),
            @bridge.value(5000),
            "<=",
          ),
        )
      })
      let mut v_captured_entries : @bridge.V = if @bridge.truth(
          v_observation_fresh,
        ) {
        @bridge.call(@bridge.get(v_observed_state, "entries"), "map", [
          @bridge.value((v_entry : @bridge.V) => {
            @bridge.object([
              ("key", @bridge.get(v_entry, "key")),
              ("raw", @bridge.get(v_entry, "raw")),
            ])
          }),
        ])
      } else {
        @bridge.list([])
      }
      let v_write_and_verify : @bridge.V = @bridge.value(() => {
        match
          @bridge.attempt(() => {
            let v_existing : @bridge.V = @bridge.call(v_storage, "getItem", [
              v_key,
            ])
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_existing, @bridge.null_value)),
              ) {
              @bridge.call(v_storage, "setItem", [v_key, v_raw]) |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.call(v_storage, "getItem", [v_key]),
                    v_raw,
                  ),
                ),
              ) {
              return Some(@bridge.value(false))
            }
            return Some(@bridge.value(true))
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => return @bridge.value(false)
        }
        @bridge.missing
      })
      let v_broadcast_durable_shard : @bridge.V = @bridge.value(() => {
        match
          @bridge.attempt(() => {
            @bridge.put(
              @bridge.global("globalThis"),
              "__moontownTownLifeV3Channel",
              @bridge.alternative(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownTownLifeV3Channel",
                ),
                () => {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.value(
                            @bridge.kind(
                              @bridge.get(
                                @bridge.global("globalThis"),
                                "BroadcastChannel",
                              ),
                            ),
                          ),
                          @bridge.value("function"),
                        ),
                      ),
                    ) {
                    @bridge.construct(@bridge.global("BroadcastChannel"), [
                      @bridge.value("moontown-town-life-v3"),
                    ])
                  } else {
                    @bridge.null_value
                  }
                },
              ),
            )
            |> ignore
            @bridge.method_if(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownTownLifeV3Channel",
              ),
              "postMessage",
              [
                @bridge.object([
                  ("ownerToken", @bridge.get(v_state, "ownerToken")),
                  ("sequence", v_target_sequence),
                ]),
              ],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      })
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.invoke(v_write_and_verify, []))),
        ) {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownTownLifeV3Observed",
                ),
                v_observed_state,
              ),
            ),
          ) {
          @bridge.remove(
            @bridge.global("globalThis"),
            "__moontownTownLifeV3Observed",
          )
          |> ignore
        }
        ({
          v_captured_entries = @bridge.null_value
          v_captured_entries
        })
        |> ignore
        ({
          v_observed_state = @bridge.null_value
          v_observed_state
        })
        |> ignore
        ({
          v_raw = @bridge.value("")
          v_raw
        })
        |> ignore
        ({
          v_text = @bridge.value("")
          v_text
        })
        |> ignore
        return @bridge.value(false)
      }
      @bridge.invoke(v_broadcast_durable_shard, []) |> ignore
      v_locks.val = @bridge.get(
        @bridge.get(@bridge.global("globalThis"), "navigator"),
        "locks",
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(@bridge.get(v_locks.val, "request"))),
              @bridge.value("function"),
            ),
          ),
        ) {
        {
          defer {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__moontownTownLifeV3Observed",
                    ),
                    v_observed_state,
                  ),
                ),
              ) {
              @bridge.remove(
                @bridge.global("globalThis"),
                "__moontownTownLifeV3Observed",
              )
              |> ignore
            }
            ({
              v_captured_entries = @bridge.null_value
              v_captured_entries
            })
            |> ignore
            ({
              v_observed_state = @bridge.null_value
              v_observed_state
            })
            |> ignore
            ({
              v_raw = @bridge.value("")
              v_raw
            })
            |> ignore
            ({
              v_text = @bridge.value("")
              v_text
            })
            |> ignore
          }
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.and_then(v_observation_fresh, () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.call(v_storage, "getItem", [v_key]),
                        v_raw,
                      ),
                    )
                  }),
                ) {
                let v_captured : @bridge.V = @bridge.construct(
                  @bridge.global("Map"),
                  [
                    @bridge.call(v_captured_entries, "map", [
                      @bridge.value((v_entry : @bridge.V) => {
                        @bridge.list([
                          @bridge.get(v_entry, "key"),
                          @bridge.get(v_entry, "raw"),
                        ])
                      }),
                    ]),
                  ],
                )
                for item_3036 in @bridge.entries(v_captured) {
                  let group_3047 : @bridge.V = item_3036
                  let v_candidate_key : @bridge.V = @bridge.get(group_3047, "0")
                  let v_expected_raw : @bridge.V = @bridge.get(group_3047, "1")
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(@bridge.equal(v_candidate_key, v_key)),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(v_candidate_key, "startsWith", [
                                v_shard_prefix,
                              ]),
                            ),
                          )
                        },
                      ),
                    ) {
                    continue
                  }
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.call(v_storage, "getItem", [v_candidate_key]),
                          v_expected_raw,
                        ),
                      ),
                    ) {
                    @bridge.call(v_storage, "removeItem", [v_candidate_key])
                    |> ignore
                  }
                }
              }
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
        }
        return @bridge.value(true)
      }
      let mut v_compaction : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownTownLifeV3Compaction",
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_compaction))) {
        ({
          v_compaction = @bridge.object([
            ("pending", @bridge.value(false)),
            ("latest", @bridge.null_value),
            ("ticket", @bridge.null_value),
          ])
          v_compaction
        })
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3Compaction",
          v_compaction,
        )
        |> ignore
      }
      let mut v_job : @bridge.V = @bridge.object([
        ("storage", v_storage),
        ("key", v_key),
        ("raw", v_raw),
        (
          "observationFresh",
          @bridge.invoke(@bridge.global("Boolean"), [v_observation_fresh]),
        ),
        ("observation", v_observed_state),
        ("capturedEntries", v_captured_entries),
        ("writerId", @bridge.get(v_state, "writerId")),
      ])
      if @bridge.truth(@bridge.get(v_compaction, "latest")) {
        @bridge.put(
          @bridge.get(v_compaction, "latest"),
          "observation",
          @bridge.null_value,
        )
        |> ignore
      }
      @bridge.put(v_compaction, "latest", v_job) |> ignore
      ({
        v_job = @bridge.null_value
        v_job
      })
      |> ignore
      ({
        v_captured_entries = @bridge.null_value
        v_captured_entries
      })
      |> ignore
      ({
        v_observed_state = @bridge.null_value
        v_observed_state
      })
      |> ignore
      ({
        v_raw = @bridge.value("")
        v_raw
      })
      |> ignore
      ({
        v_text = @bridge.value("")
        v_text
      })
      |> ignore
      if @bridge.truth(@bridge.get(v_compaction, "pending")) {
        return @bridge.value(true)
      }
      @bridge.put(v_compaction, "pending", @bridge.value(true)) |> ignore
      v_ticket.val = @bridge.object([])
      @bridge.put(v_compaction, "ticket", v_ticket.val) |> ignore
      let v_release_observation : @bridge.V = @bridge.value((v_task : @bridge.V) => {
        let v_observation : Ref[@bridge.V] = Ref(@bridge.missing)
        v_observation.val = @bridge.get(v_task, "observation")
        if @bridge.truth(
            @bridge.and_then(v_observation.val, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownTownLifeV3Observed",
                  ),
                  v_observation.val,
                ),
              )
            }),
          ) {
          @bridge.remove(
            @bridge.global("globalThis"),
            "__moontownTownLifeV3Observed",
          )
          |> ignore
        }
        if @bridge.truth(v_task) {
          @bridge.put(v_task, "observation", @bridge.null_value) |> ignore
        }
        @bridge.missing
      })
      let v_settle_failure : @bridge.V = @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_compaction, "ticket"), v_ticket.val),
            ),
          ) {
          return @bridge.missing
        }
        let v_task : @bridge.V = @bridge.get(v_compaction, "latest")
        @bridge.put(v_compaction, "pending", @bridge.value(false)) |> ignore
        @bridge.put(v_compaction, "latest", @bridge.null_value) |> ignore
        @bridge.put(v_compaction, "ticket", @bridge.null_value) |> ignore
        @bridge.invoke(v_release_observation, [v_task]) |> ignore
        @bridge.missing
      })
      match
        @bridge.attempt(() => {
          let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
          v_request.val = @bridge.call(v_locks.val, "request", [
            v_lock_name,
            @bridge.object([("mode", @bridge.value("exclusive"))]),
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_compaction, "ticket"),
                      v_ticket.val,
                    ),
                  ),
                ) {
                return @bridge.missing
              }
              let v_task : @bridge.V = @bridge.get(v_compaction, "latest")
              @bridge.put(v_compaction, "latest", @bridge.null_value) |> ignore
              {
                defer {
                  @bridge.invoke(v_release_observation, [v_task]) |> ignore
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_compaction, "ticket"),
                          v_ticket.val,
                        ),
                      ),
                    ) {
                    @bridge.put(v_compaction, "pending", @bridge.value(false))
                    |> ignore
                    @bridge.put(v_compaction, "ticket", @bridge.null_value)
                    |> ignore
                  }
                }
                match
                  @bridge.attempt(() => {
                    let v_now : Ref[@bridge.V] = Ref(@bridge.missing)
                    if @bridge.truth(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(!@bridge.truth(v_task)),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.get(v_task, "observationFresh"),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.call(
                                  @bridge.get(v_task, "storage"),
                                  "getItem",
                                  [@bridge.get(v_task, "key")],
                                ),
                                @bridge.get(v_task, "raw"),
                              ),
                            )
                          },
                        ),
                      ) {
                      return Some(@bridge.missing)
                    }
                    let v_captured : @bridge.V = @bridge.construct(
                      @bridge.global("Map"),
                      [
                        @bridge.call(
                          @bridge.get(v_task, "capturedEntries"),
                          "map",
                          [
                            @bridge.value((v_entry : @bridge.V) => {
                              @bridge.list([
                                @bridge.get(v_entry, "key"),
                                @bridge.get(v_entry, "raw"),
                              ])
                            }),
                          ],
                        ),
                      ],
                    )
                    for item_5852 in @bridge.entries(v_captured) {
                      let group_5863 : @bridge.V = item_5852
                      let v_candidate_key : @bridge.V = @bridge.get(
                        group_5863, "0",
                      )
                      let v_expected_raw : @bridge.V = @bridge.get(
                        group_5863, "1",
                      )
                      if @bridge.truth(
                          @bridge.alternative(
                            @bridge.value(
                              @bridge.equal(
                                v_candidate_key,
                                @bridge.get(v_task, "key"),
                              ),
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.call(v_candidate_key, "startsWith", [
                                    v_shard_prefix,
                                  ]),
                                ),
                              )
                            },
                          ),
                        ) {
                        continue
                      }
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.call(
                                @bridge.get(v_task, "storage"),
                                "getItem",
                                [v_candidate_key],
                              ),
                              v_expected_raw,
                            ),
                          ),
                        ) {
                        @bridge.call(
                          @bridge.get(v_task, "storage"),
                          "removeItem",
                          [v_candidate_key],
                        )
                        |> ignore
                      }
                    }
                    let v_active_writers : @bridge.V = @bridge.construct(
                      @bridge.global("Set"),
                      [],
                    )
                    let v_lease_entries : @bridge.V = @bridge.list([])
                    {
                      let mut v_index : @bridge.V = @bridge.value(0)
                      let mut first_6235 = true
                      while true {
                        if first_6235 {
                          first_6235 = false
                        } else {
                          ({
                            v_index = @bridge.add(v_index, @bridge.value(1))
                            v_index
                          })
                          |> ignore
                        }
                        if !@bridge.truth(
                            @bridge.value(
                              @bridge.compare(
                                v_index,
                                @bridge.get(
                                  @bridge.get(v_task, "storage"),
                                  "length",
                                ),
                                "<",
                              ),
                            ),
                          ) {
                          break
                        }
                        let v_candidate_key : @bridge.V = @bridge.or_else(
                          @bridge.call(@bridge.get(v_task, "storage"), "key", [
                            v_index,
                          ]),
                          () => @bridge.value(""),
                        )
                        if @bridge.truth(
                            @bridge.call(v_candidate_key, "startsWith", [
                              v_shard_prefix,
                            ]),
                          ) {
                          match
                            @bridge.attempt(() => {
                              let v_value : @bridge.V = @bridge.call(
                                @bridge.global("JSON"),
                                "parse",
                                [
                                  @bridge.alternative(
                                    @bridge.call(
                                      @bridge.get(v_task, "storage"),
                                      "getItem",
                                      [v_candidate_key],
                                    ),
                                    () => @bridge.value("null"),
                                  ),
                                ],
                              )
                              if @bridge.truth(
                                  @bridge.and_then(
                                    @bridge.value(
                                      @bridge.equal(
                                        @bridge.get(
                                          v_value, "transport_version",
                                        ),
                                        @bridge.value(3),
                                      ),
                                    ),
                                    () => @bridge.get(v_value, "writer_id"),
                                  ),
                                ) {
                                @bridge.call(v_active_writers, "add", [
                                  @bridge.get(v_value, "writer_id"),
                                ])
                                |> ignore
                              }
                              None
                            }) {
                            Ok(Some(result)) => return Some(result)
                            Ok(None) => ()
                            Err(_) => ()
                          }
                        } else if @bridge.truth(
                            @bridge.call(v_candidate_key, "startsWith", [
                              v_lease_prefix,
                            ]),
                          ) {
                          @bridge.call(v_lease_entries, "push", [
                            v_candidate_key,
                          ])
                          |> ignore
                        }
                      }
                    }
                    v_now.val = @bridge.call(@bridge.global("Date"), "now", [])
                    for item_6885 in @bridge.entries(v_lease_entries) {
                      let v_lease_key : @bridge.V = item_6885
                      let v_writer_id : @bridge.V = @bridge.call(
                        v_lease_key,
                        "slice",
                        [@bridge.get(v_lease_prefix, "length")],
                      )
                      if @bridge.truth(
                          @bridge.alternative(
                            @bridge.value(
                              @bridge.equal(
                                v_writer_id,
                                @bridge.get(v_task, "writerId"),
                              ),
                            ),
                            () => {
                              @bridge.call(v_active_writers, "has", [
                                v_writer_id,
                              ])
                            },
                          ),
                        ) {
                        continue
                      }
                      match
                        @bridge.attempt(() => {
                          let v_lease : @bridge.V = @bridge.call(
                            @bridge.global("JSON"),
                            "parse",
                            [
                              @bridge.alternative(
                                @bridge.call(
                                  @bridge.get(v_task, "storage"),
                                  "getItem",
                                  [v_lease_key],
                                ),
                                () => @bridge.value("null"),
                              ),
                            ],
                          )
                          let v_abandoned : @bridge.V = @bridge.value(
                            @bridge.compare(
                              @bridge.value(
                                @bridge.number(v_now.val) -
                                @bridge.number(
                                  @bridge.invoke(@bridge.global("Number"), [
                                    @bridge.alternative(
                                      @bridge.get(v_lease, "updated_at_ms"),
                                      () => @bridge.value(0),
                                    ),
                                  ]),
                                ),
                              ),
                              v_abandoned_lease_ms,
                              ">=",
                            ),
                          )
                          if @bridge.truth(
                              @bridge.alternative(
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(v_lease, "released"),
                                    @bridge.value(true),
                                  ),
                                ),
                                () => v_abandoned,
                              ),
                            ) {
                            @bridge.call(
                              @bridge.get(v_task, "storage"),
                              "removeItem",
                              [v_lease_key],
                            )
                            |> ignore
                          }
                          None
                        }) {
                        Ok(Some(result)) => return Some(result)
                        Ok(None) => ()
                        Err(_) => ()
                      }
                    }
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(_) => ()
                }
              }
              @bridge.missing
            }),
          ])
          ({
            @bridge.call(
              @bridge.call(@bridge.global("Promise"), "resolve", [v_request.val]),
              "catch",
              [v_settle_failure],
            )
            |> ignore
            @bridge.missing
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_failure) => @bridge.invoke(v_settle_failure, []) |> ignore
      }
      return @bridge.value(true)
    }),
    [@bridge.value(text), @bridge.value(sequence)],
  ).cast()
}

///|
/// Storage events are the primary cross-tab signal. BroadcastChannel closes
/// browser-specific gaps, while a five-second content hash catches a missed
/// event after suspension. Every source debounces into one TEA callback.
fn browser_install_town_life_v3_storage_subscription(
  callback : () -> Unit,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_callback : @bridge.V) => {
        let v_notify : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_on_unload : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(
                  @bridge.kind(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "addEventListener",
                    ),
                  ),
                ),
                @bridge.value("function"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_checkpoint_prefix : @bridge.V = @bridge.value(
          "moontown-town-life-v3-checkpoint:",
        )
        let v_shard_prefix : @bridge.V = @bridge.value(
          "moontown-town-life-v3-shard:",
        )
        let v_relevant : @bridge.V = @bridge.value((v_key : @bridge.V) => {
          @bridge.alternative(
            @bridge.call(
              @bridge.or_else(v_key, () => @bridge.value("")),
              "startsWith",
              [v_checkpoint_prefix],
            ),
            () => {
              @bridge.call(
                @bridge.or_else(v_key, () => @bridge.value("")),
                "startsWith",
                [v_shard_prefix],
              )
            },
          )
        })
        let v_hash : @bridge.V = @bridge.value((v_raw : @bridge.V) => {
          let mut v_value : @bridge.V = @bridge.value(2166136261.0)
          {
            let mut v_offset : @bridge.V = @bridge.value(0)
            let mut first_372 = true
            while true {
              if first_372 {
                first_372 = false
              } else {
                ({
                  v_offset = @bridge.add(v_offset, @bridge.value(1))
                  v_offset
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_offset, @bridge.get(v_raw, "length"), "<"),
                  ),
                ) {
                break
              }
              ({
                v_value = @bridge.bit_xor(
                  v_value,
                  @bridge.call(v_raw, "charCodeAt", [v_offset]),
                )
                v_value
              })
              |> ignore
              ({
                v_value = @bridge.call(@bridge.global("Math"), "imul", [
                  v_value,
                  @bridge.value(16777619),
                ])
                v_value
              })
              |> ignore
            }
          }
          return @bridge.unsigned_shift(v_value, @bridge.value(0))
        })
        let v_signature : @bridge.V = @bridge.value(() => {
          match
            @bridge.attempt(() => {
              let v_storage : @bridge.V = @bridge.get(
                @bridge.global("globalThis"),
                "localStorage",
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_storage))) {
                return Some(@bridge.value(""))
              }
              let v_parts : @bridge.V = @bridge.list([])
              {
                let mut v_index : @bridge.V = @bridge.value(0)
                let mut first_691 = true
                while true {
                  if first_691 {
                    first_691 = false
                  } else {
                    ({
                      v_index = @bridge.add(v_index, @bridge.value(1))
                      v_index
                    })
                    |> ignore
                  }
                  if !@bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          v_index,
                          @bridge.get(v_storage, "length"),
                          "<",
                        ),
                      ),
                    ) {
                    break
                  }
                  let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
                  v_key.val = @bridge.or_else(
                    @bridge.call(v_storage, "key", [v_index]),
                    () => @bridge.value(""),
                  )
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.invoke(v_relevant, [v_key.val])),
                      ),
                    ) {
                    continue
                  }
                  let v_raw : @bridge.V = @bridge.or_else(
                    @bridge.call(v_storage, "getItem", [v_key.val]),
                    () => @bridge.value(""),
                  )
                  @bridge.call(v_parts, "push", [
                    @bridge.value(
                      "" +
                      @bridge.text(v_key.val) +
                      ":" +
                      @bridge.text(@bridge.get(v_raw, "length")) +
                      ":" +
                      @bridge.text(@bridge.invoke(v_hash, [v_raw])) +
                      "",
                    ),
                  ])
                  |> ignore
                }
              }
              return Some(
                @bridge.call(@bridge.call(v_parts, "sort", []), "join", [
                  @bridge.value("|"),
                ]),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => return @bridge.value("")
          }
          @bridge.missing
        })
        let mut v_bridge : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3StorageBridge",
        )
        if @bridge.truth(v_bridge) {
          @bridge.put(v_bridge, "callback", v_callback) |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.value(@bridge.kind(@bridge.get(v_bridge, "notify"))),
                  @bridge.value("function"),
                ),
              ),
            ) {
            @bridge.call(v_bridge, "notify", []) |> ignore
          } else {
            @bridge.call(@bridge.global("globalThis"), "setTimeout", [
              v_callback,
              @bridge.value(60),
            ])
            |> ignore
          }
          return @bridge.missing
        }
        ({
          v_bridge = @bridge.object([
            ("callback", v_callback),
            ("timer", @bridge.value(0)),
            ("lastSignature", @bridge.invoke(v_signature, [])),
          ])
          v_bridge
        })
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3StorageBridge",
          v_bridge,
        )
        |> ignore
        v_notify.val = @bridge.value(() => {
          @bridge.call(@bridge.global("globalThis"), "clearTimeout", [
            @bridge.get(v_bridge, "timer"),
          ])
          |> ignore
          @bridge.put(
            v_bridge,
            "timer",
            @bridge.call(@bridge.global("globalThis"), "setTimeout", [
              @bridge.value(() => {
                @bridge.put(
                  v_bridge,
                  "lastSignature",
                  @bridge.invoke(v_signature, []),
                )
                |> ignore
                match
                  @bridge.attempt(() => {
                    @bridge.call(v_bridge, "callback", []) |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(_) => ()
                }
                @bridge.missing
              }),
              @bridge.value(60),
            ]),
          )
          |> ignore
          @bridge.missing
        })
        @bridge.put(v_bridge, "notify", v_notify.val) |> ignore
        let v_on_storage : @bridge.V = @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.invoke(v_relevant, [@bridge.get(v_event, "key")]),
            ) {
            @bridge.invoke(v_notify.val, []) |> ignore
          }
          @bridge.missing
        })
        let v_on_focus : @bridge.V = @bridge.value(() => {
          let v_next : @bridge.V = @bridge.invoke(v_signature, [])
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(v_next, @bridge.get(v_bridge, "lastSignature")),
              ),
            ) {
            @bridge.invoke(v_notify.val, []) |> ignore
          }
          @bridge.missing
        })
        let v_on_visibility_change : @bridge.V = @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(@bridge.global("globalThis"), "document"),
                    "visibilityState",
                  ),
                  @bridge.value("visible"),
                ),
              ),
            ) {
            let v_next : @bridge.V = @bridge.invoke(v_signature, [])
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(v_next, @bridge.get(v_bridge, "lastSignature")),
                ),
              ) {
              @bridge.invoke(v_notify.val, []) |> ignore
            }
          }
          @bridge.missing
        })
        v_on_unload.val = @bridge.value(() => {
          @bridge.call(@bridge.global("globalThis"), "clearTimeout", [
            @bridge.get(v_bridge, "timer"),
          ])
          |> ignore
          @bridge.call(@bridge.global("globalThis"), "clearInterval", [
            @bridge.get(v_bridge, "poll"),
          ])
          |> ignore
          @bridge.call(@bridge.global("globalThis"), "removeEventListener", [
            @bridge.value("storage"),
            v_on_storage,
          ])
          |> ignore
          @bridge.call(@bridge.global("globalThis"), "removeEventListener", [
            @bridge.value("pageshow"),
            v_notify.val,
          ])
          |> ignore
          @bridge.call(@bridge.global("globalThis"), "removeEventListener", [
            @bridge.value("focus"),
            v_on_focus,
          ])
          |> ignore
          @bridge.call(@bridge.global("globalThis"), "removeEventListener", [
            @bridge.value("unload"),
            v_on_unload.val,
          ])
          |> ignore
          @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "document"),
            "removeEventListener",
            [@bridge.value("visibilitychange"), v_on_visibility_change],
          )
          |> ignore
          match
            @bridge.attempt(() => {
              @bridge.method_if(@bridge.get(v_bridge, "channel"), "close", [])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownTownLifeV3StorageBridge",
                  ),
                  v_bridge,
                ),
              ),
            ) {
            @bridge.remove(
              @bridge.global("globalThis"),
              "__moontownTownLifeV3StorageBridge",
            )
            |> ignore
          }
          @bridge.missing
        })
        @bridge.call(@bridge.global("globalThis"), "addEventListener", [
          @bridge.value("storage"),
          v_on_storage,
        ])
        |> ignore
        @bridge.call(@bridge.global("globalThis"), "addEventListener", [
          @bridge.value("pageshow"),
          v_notify.val,
        ])
        |> ignore
        @bridge.call(@bridge.global("globalThis"), "addEventListener", [
          @bridge.value("focus"),
          v_on_focus,
        ])
        |> ignore
        @bridge.call(@bridge.global("globalThis"), "addEventListener", [
          @bridge.value("unload"),
          v_on_unload.val,
        ])
        |> ignore
        @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "addEventListener",
          [@bridge.value("visibilitychange"), v_on_visibility_change],
        )
        |> ignore
        match
          @bridge.attempt(() => {
            let v_channel : @bridge.V = if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.kind(
                        @bridge.get(
                          @bridge.global("globalThis"),
                          "BroadcastChannel",
                        ),
                      ),
                    ),
                    @bridge.value("function"),
                  ),
                ),
              ) {
              @bridge.construct(@bridge.global("BroadcastChannel"), [
                @bridge.value("moontown-town-life-v3"),
              ])
            } else {
              @bridge.null_value
            }
            @bridge.put(v_bridge, "channel", v_channel) |> ignore
            @bridge.method_if(v_channel, "addEventListener", [
              @bridge.value("message"),
              @bridge.value((v_event : @bridge.V) => {
                let v_own : @bridge.V = @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownTownLifeV3WriterState",
                  ),
                  "ownerToken",
                )
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_event, "data"), "ownerToken"),
                        v_own,
                      ),
                    ),
                  ) {
                  @bridge.invoke(v_notify.val, []) |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.put(
          v_bridge,
          "poll",
          @bridge.call(@bridge.global("globalThis"), "setInterval", [
            @bridge.value(() => {
              let v_next : @bridge.V = @bridge.invoke(v_signature, [])
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      v_next,
                      @bridge.get(v_bridge, "lastSignature"),
                    ),
                  ),
                ) {
                @bridge.invoke(v_notify.val, []) |> ignore
              }
              @bridge.missing
            }),
            @bridge.value(5000),
          ]),
        )
        |> ignore
        @bridge.invoke(v_notify.val, []) |> ignore
        @bridge.missing
      }),
      [@bridge.value(callback)],
    ),
  )
}

///|
/// Convert an external browser callback into a command queued by Rabbita.
/// `Dispatch` creates a deferred command; merely calling and discarding it does
/// not deliver the message to the TEA inbox.
fn town_life_storage_enqueued_callback(
  command : () -> Cmd,
  enqueue : (Cmd) -> Unit,
) -> () -> Unit {
  fn() { enqueue(command()) }
}

///|
/// Browser notifications never mutate the model directly. They enter through
/// the same Rabbita scheduler and dispatch as every other UI event, preserving
/// TEA ordering across storage, BroadcastChannel, focus, and polling signals.
fn install_town_life_storage_bridge(dispatch : Dispatch[Msg]) -> Cmd {
  @cmd.custom_cmd(scheduler => {
    browser_install_town_life_v3_storage_subscription(
      town_life_storage_enqueued_callback(
        fn() { dispatch(TownLifeStorageChanged) },
        fn(command) { scheduler.add(command) },
      ),
    )
  })
}

///|
/// Join durable V3 state with the current tab before projection. This is
/// intentionally read-only: a storage notification never echoes another
/// writer's event back into localStorage.
fn town_life_storage_changed_update(model : Model) -> (Cmd, Model) {
  match town_life_aggregate_v3_saves(browser_town_life_v3_save_texts()) {
    None => model_only_update(model)
    Some(disk) => {
      let joined = town_life_reconcile_save(
        disk,
        town_life_save_for_model(model),
      )
      model_only_update(town_life_model_with_save(model, joined))
    }
  }
}
