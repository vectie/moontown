///|
fn town_life_transport_test_entry(key : String, raw : String) -> String {
  ToJson::to_json(TownLifeTransportEntry::{ key, raw, }).stringify()
}

///|
fn town_life_transport_test_envelope(
  writer_id : String,
  sequence : Int32,
  payload : String,
) -> String {
  ToJson::to_json(TownLifeTransportEnvelope::{
    transport_version: town_life_transport_version,
    writer_id,
    sequence,
    written_at_ms: 1000.0 + sequence.to_double(),
    payload,
  }).stringify()
}

///|
/// Installs a tiny browser harness whose Web-Lock request never invokes its
/// callback, mirroring a tab that navigates immediately after saving.
fn town_life_transport_test_install_delayed_lock(write_mode : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_write_mode : @bridge.V) => {
        let v_names : @bridge.V = @bridge.list([
          @bridge.value("localStorage"),
          @bridge.value("navigator"),
          @bridge.value("__moontownTownLifeV3WriterState"),
          @bridge.value("__moontownTownLifeV3Observed"),
          @bridge.value("__moontownTownLifeV3Channel"),
          @bridge.value("__moontownTownLifeV3Compaction"),
        ])
        let v_saved : @bridge.V = @bridge.construct(@bridge.global("Map"), [
          @bridge.call(v_names, "map", [
            @bridge.value((v_name : @bridge.V) => {
              @bridge.list([
                v_name,
                @bridge.call(
                  @bridge.global("Object"),
                  "getOwnPropertyDescriptor",
                  [@bridge.global("globalThis"), v_name],
                ),
              ])
            }),
          ]),
        ])
        let v_harness : @bridge.V = @bridge.object([
          ("saved", v_saved),
          ("rows", @bridge.construct(@bridge.global("Map"), [])),
          ("lockRequests", @bridge.value(0)),
          ("lockCallbacks", @bridge.list([])),
          ("broadcasts", @bridge.value(0)),
          ("observationSequence", @bridge.value(0)),
          ("writeMode", v_write_mode),
        ])
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownTownLifeDelayedLockTest",
          v_harness,
        )
        |> ignore
        let v_install : @bridge.V = @bridge.value((
          v_name : @bridge.V,
          v_value : @bridge.V,
        ) => {
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            v_name,
            @bridge.object([
              ("value", v_value),
              ("configurable", @bridge.value(true)),
              ("writable", @bridge.value(true)),
            ]),
          ])
        })
        @bridge.invoke(v_install, [
          @bridge.value("localStorage"),
          {
            let object_720 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              object_720,
              @bridge.value("length"),
              @bridge.object([
                (
                  "get",
                  @bridge.value(() => {
                    return @bridge.get(@bridge.get(v_harness, "rows"), "size")
                  }),
                ),
                ("configurable", @bridge.value(true)),
                ("enumerable", @bridge.value(true)),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_720,
              "key",
              @bridge.value((v_index : @bridge.V) => {
                return @bridge.or_else(
                  @bridge.get(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.call(@bridge.get(v_harness, "rows"), "keys", []),
                        ]),
                      ]),
                    ),
                    @bridge.text(v_index),
                  ),
                  () => @bridge.null_value,
                )
              }),
            )
            |> ignore
            @bridge.put(
              object_720,
              "getItem",
              @bridge.value((v_key : @bridge.V) => {
                return @bridge.or_else(
                  @bridge.call(@bridge.get(v_harness, "rows"), "get", [
                    @bridge.invoke(@bridge.global("String"), [v_key]),
                  ]),
                  () => @bridge.null_value,
                )
              }),
            )
            |> ignore
            @bridge.put(
              object_720,
              "setItem",
              @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_harness, "writeMode"),
                        @bridge.value("quota"),
                      ),
                    ),
                  ) {
                  return @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("QuotaExceededError"),
                    ]),
                  )
                }
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_harness, "writeMode"),
                        @bridge.value("mismatch"),
                      ),
                    ),
                  ) {
                  @bridge.call(@bridge.get(v_harness, "rows"), "set", [
                    @bridge.invoke(@bridge.global("String"), [v_key]),
                    @bridge.value(
                      "mismatch:" +
                      @bridge.text(
                        @bridge.invoke(@bridge.global("String"), [v_value]),
                      ) +
                      "",
                    ),
                  ])
                  |> ignore
                  return @bridge.missing
                }
                @bridge.call(@bridge.get(v_harness, "rows"), "set", [
                  @bridge.invoke(@bridge.global("String"), [v_key]),
                  @bridge.invoke(@bridge.global("String"), [v_value]),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.put(
              object_720,
              "removeItem",
              @bridge.value((v_key : @bridge.V) => {
                @bridge.call(@bridge.get(v_harness, "rows"), "delete", [
                  @bridge.invoke(@bridge.global("String"), [v_key]),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            object_720
          },
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("navigator"),
          @bridge.object([
            (
              "locks",
              @bridge.object([
                (
                  "request",
                  @bridge.value((
                    _v__name : @bridge.V,
                    _v__options : @bridge.V,
                    v_callback : @bridge.V,
                  ) => {
                    @bridge.put(
                      v_harness,
                      "lockRequests",
                      @bridge.add(
                        @bridge.get(v_harness, "lockRequests"),
                        @bridge.value(1),
                      ),
                    )
                    |> ignore
                    @bridge.call(
                      @bridge.get(v_harness, "lockCallbacks"),
                      "push",
                      [v_callback],
                    )
                    |> ignore
                    return @bridge.construct(@bridge.global("Promise"), [
                      @bridge.value(() => @bridge.missing),
                    ])
                  }),
                ),
              ]),
            ),
          ]),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("__moontownTownLifeV3WriterState"),
          @bridge.object([
            ("writerId", @bridge.value("delayed-lock-writer")),
            ("ownerToken", @bridge.value("delayed-lock-owner")),
            ("sequence", @bridge.value(1)),
          ]),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("__moontownTownLifeV3Observed"),
          @bridge.object([
            ("capturedAtMs", @bridge.call(@bridge.global("Date"), "now", [])),
            ("entries", @bridge.list([])),
          ]),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("__moontownTownLifeV3Channel"),
          @bridge.object([
            (
              "postMessage",
              @bridge.value(() => {
                @bridge.put(
                  v_harness,
                  "broadcasts",
                  @bridge.add(
                    @bridge.get(v_harness, "broadcasts"),
                    @bridge.value(1),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3Compaction",
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(write_mode)],
    ),
  )
}

///|
fn town_life_transport_test_delayed_lock_raw(key : String) -> String {
  @bridge.invoke(
    @bridge.value((v_key : @bridge.V) => {
      @bridge.or_else(
        @bridge.method_if(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownTownLifeDelayedLockTest",
            ),
            "rows",
          ),
          "get",
          [v_key],
        ),
        () => @bridge.value(""),
      )
    }),
    [@bridge.value(key)],
  ).cast()
}

///|
fn town_life_transport_test_delayed_lock_requests() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownTownLifeDelayedLockTest",
          ),
          "lockRequests",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn town_life_transport_test_delayed_lock_broadcasts() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownTownLifeDelayedLockTest",
          ),
          "broadcasts",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn town_life_transport_test_disable_locks() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("navigator"),
          @bridge.object([
            ("value", @bridge.object([])),
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn town_life_transport_test_delayed_lock_row_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownTownLifeDelayedLockTest",
            ),
            "rows",
          ),
          "size",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn town_life_transport_test_delayed_lock_pending_callbacks() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownTownLifeDelayedLockTest",
            ),
            "lockCallbacks",
          ),
          "length",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn town_life_transport_test_delayed_lock_seed(
  key : String,
  raw : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_key : @bridge.V, v_raw : @bridge.V) => {
        @bridge.method_if(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownTownLifeDelayedLockTest",
            ),
            "rows",
          ),
          "set",
          [v_key, v_raw],
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(key), @bridge.value(raw)],
    ),
  )
}

///|
fn town_life_transport_test_delayed_lock_observe_shards() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeDelayedLockTest",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_harness))) {
          return @bridge.missing
        }
        let v_prefix : @bridge.V = @bridge.value("moontown-town-life-v3-shard:")
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3Observed",
          @bridge.object([
            (
              "testId",
              @bridge.put(
                v_harness,
                "observationSequence",
                @bridge.add(
                  @bridge.get(v_harness, "observationSequence"),
                  @bridge.value(1),
                ),
              ),
            ),
            ("capturedAtMs", @bridge.call(@bridge.global("Date"), "now", [])),
            (
              "entries",
              @bridge.call(
                @bridge.call(
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.get(v_harness, "rows"),
                      ]),
                    ]),
                  ),
                  "filter",
                  [
                    @bridge.value((arg_0 : @bridge.V) => {
                      let group_310 : @bridge.V = arg_0
                      let v_key : @bridge.V = @bridge.get(group_310, "0")
                      @bridge.call(v_key, "startsWith", [v_prefix])
                    }),
                  ],
                ),
                "map",
                [
                  @bridge.value((arg_0 : @bridge.V) => {
                    let group_356 : @bridge.V = arg_0
                    let v_key : @bridge.V = @bridge.get(group_356, "0")
                    let v_raw : @bridge.V = @bridge.get(group_356, "1")
                    @bridge.object([("key", v_key), ("raw", v_raw)])
                  }),
                ],
              ),
            ),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn town_life_transport_test_delayed_lock_observation_id() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownTownLifeV3Observed",
          ),
          "testId",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn town_life_transport_test_delayed_lock_fire() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeDelayedLockTest",
        )
        @bridge.invoke_if(
          @bridge.method_if(@bridge.get(v_harness, "lockCallbacks"), "shift", []),
          [],
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn town_life_transport_test_remove_delayed_lock() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeDelayedLockTest",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_harness))) {
          return @bridge.missing
        }
        for item_98 in @bridge.entries(@bridge.get(v_harness, "saved")) {
          let group_109 : @bridge.V = item_98
          let v_name : @bridge.V = @bridge.get(group_109, "0")
          let v_descriptor : @bridge.V = @bridge.get(group_109, "1")
          if @bridge.truth(v_descriptor) {
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              v_name,
              v_descriptor,
            ])
            |> ignore
          } else {
            @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_name))
            |> ignore
          }
        }
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownTownLifeDelayedLockTest",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
/// Browser harness for repeated writer-realm shutdown and adversarial writer
/// ownership interleavings.
fn town_life_transport_test_install_writer_lease_churn() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_names : @bridge.V = @bridge.list([
          @bridge.value("localStorage"),
          @bridge.value("sessionStorage"),
          @bridge.value("crypto"),
          @bridge.value("addEventListener"),
          @bridge.value("setInterval"),
          @bridge.value("clearInterval"),
          @bridge.value("__moontownTownLifeV3WriterState"),
        ])
        let v_saved : @bridge.V = @bridge.construct(@bridge.global("Map"), [
          @bridge.call(v_names, "map", [
            @bridge.value((v_name : @bridge.V) => {
              @bridge.list([
                v_name,
                @bridge.call(
                  @bridge.global("Object"),
                  "getOwnPropertyDescriptor",
                  [@bridge.global("globalThis"), v_name],
                ),
              ])
            }),
          ]),
        ])
        let v_rows : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        let v_session_rows : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [],
        )
        let v_listeners : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        let v_bucket : @bridge.V = @bridge.value((v_name : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.call(v_listeners, "has", [v_name])),
              ),
            ) {
            @bridge.call(v_listeners, "set", [
              v_name,
              @bridge.construct(@bridge.global("Set"), []),
            ])
            |> ignore
          }
          return @bridge.call(v_listeners, "get", [v_name])
        })
        let v_harness : @bridge.V = @bridge.object([
          ("saved", v_saved),
          ("rows", v_rows),
          ("sessionRows", v_session_rows),
          ("listeners", v_listeners),
          ("uuid", @bridge.value(0)),
          ("interval", @bridge.value(0)),
          ("contendOnReadKey", @bridge.value("")),
          ("contenderId", @bridge.value("")),
          ("contenderSawActive", @bridge.value(false)),
        ])
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownTownLifeWriterLeaseChurnTest",
          v_harness,
        )
        |> ignore
        let v_install : @bridge.V = @bridge.value((
          v_name : @bridge.V,
          v_value : @bridge.V,
        ) => {
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            v_name,
            @bridge.object([
              ("value", v_value),
              ("configurable", @bridge.value(true)),
              ("writable", @bridge.value(true)),
            ]),
          ])
        })
        @bridge.invoke(v_install, [
          @bridge.value("localStorage"),
          {
            let object_875 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              object_875,
              @bridge.value("length"),
              @bridge.object([
                (
                  "get",
                  @bridge.value(() => { return @bridge.get(v_rows, "size") }),
                ),
                ("configurable", @bridge.value(true)),
                ("enumerable", @bridge.value(true)),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_875,
              "key",
              @bridge.value((v_index : @bridge.V) => {
                return @bridge.or_else(
                  @bridge.get(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.call(v_rows, "keys", []),
                        ]),
                      ]),
                    ),
                    @bridge.text(v_index),
                  ),
                  () => @bridge.null_value,
                )
              }),
            )
            |> ignore
            @bridge.put(
              object_875,
              "getItem",
              @bridge.value((v_key : @bridge.V) => {
                let v_normalized : @bridge.V = @bridge.invoke(
                  @bridge.global("String"),
                  [v_key],
                )
                let v_current : @bridge.V = @bridge.or_else(
                  @bridge.call(v_rows, "get", [v_normalized]),
                  () => @bridge.null_value,
                )
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        v_normalized,
                        @bridge.get(v_harness, "contendOnReadKey"),
                      ),
                    ),
                  ) {
                  @bridge.put(v_harness, "contendOnReadKey", @bridge.value(""))
                  |> ignore
                  match
                    @bridge.attempt(() => {
                      let v_lease : @bridge.V = @bridge.call(
                        @bridge.global("JSON"),
                        "parse",
                        [
                          @bridge.alternative(v_current, () => {
                            @bridge.value("null")
                          }),
                        ],
                      )
                      @bridge.put(
                        v_harness,
                        "contenderSawActive",
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_lease, "released"),
                            @bridge.value(false),
                          ),
                        ),
                      )
                      |> ignore
                      if @bridge.truth(
                          @bridge.get(v_harness, "contenderSawActive"),
                        ) {
                        let v_prefix : @bridge.V = @bridge.value(
                          "moontown-town-life-v3-lease:",
                        )
                        let v_writer_id : @bridge.V = @bridge.call(
                          v_normalized,
                          "slice",
                          [@bridge.get(v_prefix, "length")],
                        )
                        @bridge.put(
                          v_harness,
                          "contenderId",
                          @bridge.value(
                            "" + @bridge.text(v_writer_id) + "-contender",
                          ),
                        )
                        |> ignore
                        @bridge.call(v_rows, "set", [
                          @bridge.value(
                            "" +
                            @bridge.text(v_prefix) +
                            "" +
                            @bridge.text(@bridge.get(v_harness, "contenderId")) +
                            "",
                          ),
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            @bridge.object([
                              (
                                "owner_token",
                                @bridge.value("conforming-contender-owner"),
                              ),
                              ("released", @bridge.value(false)),
                              (
                                "updated_at_ms",
                                @bridge.call(@bridge.global("Date"), "now", []),
                              ),
                              ("last_sequence", @bridge.value(0)),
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
                return v_current
              }),
            )
            |> ignore
            @bridge.put(
              object_875,
              "setItem",
              @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
                @bridge.call(v_rows, "set", [
                  @bridge.invoke(@bridge.global("String"), [v_key]),
                  @bridge.invoke(@bridge.global("String"), [v_value]),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.put(
              object_875,
              "removeItem",
              @bridge.value((v_key : @bridge.V) => {
                @bridge.call(v_rows, "delete", [
                  @bridge.invoke(@bridge.global("String"), [v_key]),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            object_875
          },
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("sessionStorage"),
          @bridge.object([
            (
              "getItem",
              @bridge.value((v_key : @bridge.V) => {
                return @bridge.or_else(
                  @bridge.call(v_session_rows, "get", [
                    @bridge.invoke(@bridge.global("String"), [v_key]),
                  ]),
                  () => @bridge.null_value,
                )
              }),
            ),
            (
              "setItem",
              @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
                @bridge.call(v_session_rows, "set", [
                  @bridge.invoke(@bridge.global("String"), [v_key]),
                  @bridge.invoke(@bridge.global("String"), [v_value]),
                ])
                |> ignore
                @bridge.missing
              }),
            ),
            (
              "removeItem",
              @bridge.value((v_key : @bridge.V) => {
                @bridge.call(v_session_rows, "delete", [
                  @bridge.invoke(@bridge.global("String"), [v_key]),
                ])
                |> ignore
                @bridge.missing
              }),
            ),
            (
              "clear",
              @bridge.value(() => {
                @bridge.call(v_session_rows, "clear", []) |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("crypto"),
          @bridge.object([
            (
              "randomUUID",
              @bridge.value(() => {
                @bridge.put(
                  v_harness,
                  "uuid",
                  @bridge.add(@bridge.get(v_harness, "uuid"), @bridge.value(1)),
                )
                |> ignore
                return @bridge.value(
                  "lease-churn-" +
                  @bridge.text(
                    @bridge.call(
                      @bridge.invoke(@bridge.global("String"), [
                        @bridge.get(v_harness, "uuid"),
                      ]),
                      "padStart",
                      [@bridge.value(8), @bridge.value("0")],
                    ),
                  ) +
                  "",
                )
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("addEventListener"),
          @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
            @bridge.call(@bridge.invoke(v_bucket, [v_name]), "add", [v_callback])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("setInterval"),
          @bridge.value(() => {
            @bridge.put(
              v_harness,
              "interval",
              @bridge.add(@bridge.get(v_harness, "interval"), @bridge.value(1)),
            )
          }),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("clearInterval"),
          @bridge.value(() => @bridge.missing),
        ])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3WriterState",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn town_life_transport_test_writer_lease_new_lifetime() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeWriterLeaseChurnTest",
        )
        @bridge.method_if(@bridge.get(v_harness, "sessionRows"), "clear", [])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3WriterState",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn town_life_transport_test_writer_lease_select_session(
  writer_id : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_writer_id : @bridge.V) => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeWriterLeaseChurnTest",
        )
        @bridge.method_if(@bridge.get(v_harness, "sessionRows"), "set", [
          @bridge.value("moontown-town-life-v3-writer-id"),
          v_writer_id,
        ])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3WriterState",
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(writer_id)],
    ),
  )
}

///|
fn town_life_transport_test_writer_lease_contend_on_read(
  writer_id : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_writer_id : @bridge.V) => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeWriterLeaseChurnTest",
        )
        if @bridge.truth(v_harness) {
          @bridge.put(
            v_harness,
            "contendOnReadKey",
            @bridge.value(
              "moontown-town-life-v3-lease:" + @bridge.text(v_writer_id) + "",
            ),
          )
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(writer_id)],
    ),
  )
}

///|
fn town_life_transport_test_writer_lease_contender_id() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownTownLifeWriterLeaseChurnTest",
          ),
          "contenderId",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn town_life_transport_test_writer_lease_contender_saw_active() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownTownLifeWriterLeaseChurnTest",
          ),
          "contenderSawActive",
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn town_life_transport_test_writer_lease_fire(
  event_name : String,
  persisted : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_event_name : @bridge.V, v_persisted : @bridge.V) => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeWriterLeaseChurnTest",
        )
        for
          item_99 in @bridge.entries(
            @bridge.or_else(
              @bridge.method_if(@bridge.get(v_harness, "listeners"), "get", [
                v_event_name,
              ]),
              () => @bridge.list([]),
            ),
          ) {
          let v_callback : @bridge.V = item_99
          @bridge.invoke(v_callback, [
            @bridge.object([("persisted", v_persisted)]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(event_name), @bridge.value(persisted)],
    ),
  )
}

///|
fn town_life_transport_test_writer_lease_fire_at(
  event_name : String,
  listener_index : Int32,
  persisted : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_event_name : @bridge.V,
        v_listener_index : @bridge.V,
        v_persisted : @bridge.V,
      ) => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeWriterLeaseChurnTest",
        )
        let v_callback : @bridge.V = @bridge.get(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.or_else(
                  @bridge.method_if(
                    @bridge.get(v_harness, "listeners"),
                    "get",
                    [v_event_name],
                  ),
                  () => @bridge.list([]),
                ),
              ]),
            ]),
          ),
          @bridge.text(v_listener_index),
        )
        @bridge.invoke_if(v_callback, [
          @bridge.object([("persisted", v_persisted)]),
        ])
        |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(event_name),
        @bridge.value(listener_index),
        @bridge.value(persisted),
      ],
    ),
  )
}

///|
fn town_life_transport_test_writer_lease_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      let v_harness : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownTownLifeWriterLeaseChurnTest",
      )
      let v_prefix : @bridge.V = @bridge.value("moontown-town-life-v3-lease:")
      return @bridge.get(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.or_else(
                  @bridge.method_if(@bridge.get(v_harness, "rows"), "keys", []),
                  () => @bridge.list([]),
                ),
              ]),
            ]),
          ),
          "filter",
          [
            @bridge.value((v_key : @bridge.V) => {
              @bridge.call(v_key, "startsWith", [v_prefix])
            }),
          ],
        ),
        "length",
      )
    }),
    [],
  ).cast()
}

///|
fn town_life_transport_test_writer_lease_has(writer_id : String) -> Bool {
  @bridge.invoke(
    @bridge.value((v_writer_id : @bridge.V) => {
      let v_harness : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownTownLifeWriterLeaseChurnTest",
      )
      return @bridge.or_else(
        @bridge.method_if(@bridge.get(v_harness, "rows"), "has", [
          @bridge.value(
            "moontown-town-life-v3-lease:" + @bridge.text(v_writer_id) + "",
          ),
        ]),
        () => @bridge.value(false),
      )
    }),
    [@bridge.value(writer_id)],
  ).cast()
}

///|
fn town_life_transport_test_writer_lease_raw(writer_id : String) -> String {
  @bridge.invoke(
    @bridge.value((v_writer_id : @bridge.V) => {
      let v_harness : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownTownLifeWriterLeaseChurnTest",
      )
      return @bridge.or_else(
        @bridge.method_if(@bridge.get(v_harness, "rows"), "get", [
          @bridge.value(
            "moontown-town-life-v3-lease:" + @bridge.text(v_writer_id) + "",
          ),
        ]),
        () => @bridge.value(""),
      )
    }),
    [@bridge.value(writer_id)],
  ).cast()
}

///|
fn town_life_transport_test_remove_writer_lease_churn() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeWriterLeaseChurnTest",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_harness))) {
          return @bridge.missing
        }
        for item_103 in @bridge.entries(@bridge.get(v_harness, "saved")) {
          let group_114 : @bridge.V = item_103
          let v_name : @bridge.V = @bridge.get(group_114, "0")
          let v_descriptor : @bridge.V = @bridge.get(group_114, "1")
          if @bridge.truth(v_descriptor) {
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              v_name,
              v_descriptor,
            ])
            |> ignore
          } else {
            @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_name))
            |> ignore
          }
        }
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownTownLifeWriterLeaseChurnTest",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
/// A deterministic browser-event harness for the live TownLife V3 bridge. It
/// uses queued timers so the test can prove installation never dispatches into
/// Rabbita synchronously during `with_init`.
fn town_life_transport_test_install_storage_bridge() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_names : @bridge.V = @bridge.list([
          @bridge.value("localStorage"),
          @bridge.value("addEventListener"),
          @bridge.value("removeEventListener"),
          @bridge.value("setTimeout"),
          @bridge.value("clearTimeout"),
          @bridge.value("setInterval"),
          @bridge.value("clearInterval"),
          @bridge.value("BroadcastChannel"),
          @bridge.value("document"),
          @bridge.value("__moontownTownLifeV3StorageBridge"),
          @bridge.value("__moontownTownLifeV3Observed"),
        ])
        let v_saved : @bridge.V = @bridge.construct(@bridge.global("Map"), [
          @bridge.call(v_names, "map", [
            @bridge.value((v_name : @bridge.V) => {
              @bridge.list([
                v_name,
                @bridge.call(
                  @bridge.global("Object"),
                  "getOwnPropertyDescriptor",
                  [@bridge.global("globalThis"), v_name],
                ),
              ])
            }),
          ]),
        ])
        let v_listeners : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        let v_document_listeners : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [],
        )
        let v_timers : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        let v_intervals : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        let v_rows : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        let mut v_next_timer : @bridge.V = @bridge.value(0)
        let v_bucket : @bridge.V = @bridge.value((
          v_table : @bridge.V,
          v_name : @bridge.V,
        ) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.call(v_table, "has", [v_name])),
              ),
            ) {
            @bridge.call(v_table, "set", [
              v_name,
              @bridge.construct(@bridge.global("Set"), []),
            ])
            |> ignore
          }
          return @bridge.call(v_table, "get", [v_name])
        })
        let v_harness : @bridge.V = @bridge.object([
          ("saved", v_saved),
          ("listeners", v_listeners),
          ("documentListeners", v_document_listeners),
          ("timers", v_timers),
          ("intervals", v_intervals),
          ("rows", v_rows),
        ])
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownTownLifeStorageBridgeTest",
          v_harness,
        )
        |> ignore
        let v_install : @bridge.V = @bridge.value((
          v_name : @bridge.V,
          v_value : @bridge.V,
        ) => {
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            v_name,
            @bridge.object([
              ("value", v_value),
              ("configurable", @bridge.value(true)),
              ("writable", @bridge.value(true)),
            ]),
          ])
        })
        @bridge.invoke(v_install, [
          @bridge.value("localStorage"),
          {
            let object_1043 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              object_1043,
              @bridge.value("length"),
              @bridge.object([
                (
                  "get",
                  @bridge.value(() => { return @bridge.get(v_rows, "size") }),
                ),
                ("configurable", @bridge.value(true)),
                ("enumerable", @bridge.value(true)),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_1043,
              "key",
              @bridge.value((v_index : @bridge.V) => {
                return @bridge.or_else(
                  @bridge.get(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.call(v_rows, "keys", []),
                        ]),
                      ]),
                    ),
                    @bridge.text(v_index),
                  ),
                  () => @bridge.null_value,
                )
              }),
            )
            |> ignore
            @bridge.put(
              object_1043,
              "getItem",
              @bridge.value((v_key : @bridge.V) => {
                return @bridge.or_else(
                  @bridge.call(v_rows, "get", [
                    @bridge.invoke(@bridge.global("String"), [v_key]),
                  ]),
                  () => @bridge.null_value,
                )
              }),
            )
            |> ignore
            @bridge.put(
              object_1043,
              "setItem",
              @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
                @bridge.call(v_rows, "set", [
                  @bridge.invoke(@bridge.global("String"), [v_key]),
                  @bridge.invoke(@bridge.global("String"), [v_value]),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.put(
              object_1043,
              "removeItem",
              @bridge.value((v_key : @bridge.V) => {
                @bridge.call(v_rows, "delete", [
                  @bridge.invoke(@bridge.global("String"), [v_key]),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            object_1043
          },
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("addEventListener"),
          @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
            @bridge.call(
              @bridge.invoke(v_bucket, [v_listeners, v_name]),
              "add",
              [v_callback],
            )
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("removeEventListener"),
          @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
            @bridge.call(
              @bridge.invoke(v_bucket, [v_listeners, v_name]),
              "delete",
              [v_callback],
            )
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("setTimeout"),
          @bridge.value((v_callback : @bridge.V) => {
            ({
              v_next_timer = @bridge.add(v_next_timer, @bridge.value(1))
              v_next_timer
            })
            |> ignore
            @bridge.call(v_timers, "set", [v_next_timer, v_callback]) |> ignore
            return v_next_timer
          }),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("clearTimeout"),
          @bridge.value((v_id : @bridge.V) => {
            @bridge.call(v_timers, "delete", [v_id])
          }),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("setInterval"),
          @bridge.value((v_callback : @bridge.V) => {
            ({
              v_next_timer = @bridge.add(v_next_timer, @bridge.value(1))
              v_next_timer
            })
            |> ignore
            @bridge.call(v_intervals, "set", [v_next_timer, v_callback])
            |> ignore
            return v_next_timer
          }),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("clearInterval"),
          @bridge.value((v_id : @bridge.V) => {
            @bridge.call(v_intervals, "delete", [v_id])
          }),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("BroadcastChannel"),
          @bridge.factory(arguments => {
            let instance_1925 = @bridge.call(
              @bridge.global("Object"),
              "create",
              [@bridge.get(@bridge.global("Object"), "prototype")],
            )
            @bridge.put(
              instance_1925,
              "addEventListener",
              @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_name, @bridge.value("message")),
                    ),
                  ) {
                  @bridge.call(@bridge.get(instance_1925, "listeners"), "add", [
                    v_callback,
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.put(
              instance_1925,
              "close",
              @bridge.value(() => {
                @bridge.call(@bridge.get(instance_1925, "listeners"), "clear", [])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.invoke(
              @bridge.value(() => {
                @bridge.put(
                  instance_1925,
                  "listeners",
                  @bridge.construct(@bridge.global("Set"), []),
                )
                |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_1925
          }),
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.value("document"),
          @bridge.object([
            ("visibilityState", @bridge.value("visible")),
            (
              "addEventListener",
              @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
                @bridge.call(
                  @bridge.invoke(v_bucket, [v_document_listeners, v_name]),
                  "add",
                  [v_callback],
                )
                |> ignore
                @bridge.missing
              }),
            ),
            (
              "removeEventListener",
              @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
                @bridge.call(
                  @bridge.invoke(v_bucket, [v_document_listeners, v_name]),
                  "delete",
                  [v_callback],
                )
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3StorageBridge",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownTownLifeV3Observed",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn town_life_transport_test_storage_bridge_set(
  key : String,
  raw : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_key : @bridge.V, v_raw : @bridge.V) => {
        @bridge.method_if(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownTownLifeStorageBridgeTest",
            ),
            "rows",
          ),
          "set",
          [v_key, v_raw],
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(key), @bridge.value(raw)],
    ),
  )
}

///|
fn town_life_transport_test_storage_bridge_fire(
  event_name : String,
  key : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_event_name : @bridge.V, v_key : @bridge.V) => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeStorageBridgeTest",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_harness))) {
          return @bridge.missing
        }
        for
          item_114 in @bridge.entries(
            @bridge.or_else(
              @bridge.call(@bridge.get(v_harness, "listeners"), "get", [
                v_event_name,
              ]),
              () => @bridge.list([]),
            ),
          ) {
          let v_callback : @bridge.V = item_114
          @bridge.invoke(v_callback, [@bridge.object([("key", v_key)])])
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(event_name), @bridge.value(key)],
    ),
  )
}

///|
fn town_life_transport_test_storage_bridge_flush() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeStorageBridgeTest",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_harness))) {
          return @bridge.missing
        }
        let mut v_passes : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_harness, "timers"), "size"),
                      @bridge.value(0),
                      ">",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_passes, @bridge.value(20), "<"),
                    )
                  },
                ),
              ) {
          let v_pending : @bridge.V = @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(@bridge.get(v_harness, "timers"), "entries", []),
                ]),
              ]),
            ),
            "sort",
            [
              @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_left, @bridge.text(@bridge.value(0))),
                  ) -
                  @bridge.number(
                    @bridge.get(v_right, @bridge.text(@bridge.value(0))),
                  ),
                )
              }),
            ],
          )
          @bridge.call(@bridge.get(v_harness, "timers"), "clear", []) |> ignore
          for item_299 in @bridge.entries(v_pending) {
            let group_310 : @bridge.V = item_299
            let v_callback : @bridge.V = @bridge.get(group_310, "1")
            @bridge.invoke(v_callback, []) |> ignore
          }
          ({
            v_passes = @bridge.add(v_passes, @bridge.value(1))
            v_passes
          })
          |> ignore
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn town_life_transport_test_storage_bridge_listener_count(
  target : String,
  event_name : String,
) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_target : @bridge.V, v_event_name : @bridge.V) => {
      let v_harness : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownTownLifeStorageBridgeTest",
      )
      let v_table : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_target, @bridge.value("document"))),
        ) {
        @bridge.get(v_harness, "documentListeners")
      } else {
        @bridge.get(v_harness, "listeners")
      }
      return @bridge.or_else(
        @bridge.get(@bridge.method_if(v_table, "get", [v_event_name]), "size"),
        () => @bridge.value(0),
      )
    }),
    [@bridge.value(target), @bridge.value(event_name)],
  ).cast()
}

///|
fn town_life_transport_test_storage_bridge_row_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownTownLifeStorageBridgeTest",
            ),
            "rows",
          ),
          "size",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn town_life_transport_test_remove_storage_bridge() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownLifeStorageBridgeTest",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_harness))) {
          return @bridge.missing
        }
        for
          item_100 in @bridge.entries(
            @bridge.or_else(
              @bridge.call(@bridge.get(v_harness, "listeners"), "get", [
                @bridge.value("unload"),
              ]),
              () => @bridge.list([]),
            ),
          ) {
          let v_callback : @bridge.V = item_100
          @bridge.invoke(v_callback, [@bridge.object([])]) |> ignore
        }
        for item_188 in @bridge.entries(@bridge.get(v_harness, "saved")) {
          let group_199 : @bridge.V = item_188
          let v_name : @bridge.V = @bridge.get(group_199, "0")
          let v_descriptor : @bridge.V = @bridge.get(group_199, "1")
          if @bridge.truth(v_descriptor) {
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              v_name,
              v_descriptor,
            ])
            |> ignore
          } else {
            @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_name))
            |> ignore
          }
        }
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownTownLifeStorageBridgeTest",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
test "storage bridge defers then enqueues relevant cross-tab signals" {
  let base = init_model()
  town_life_transport_test_install_storage_bridge()
  let dispatched = [0]
  let enqueued = [0]
  let dispatch : Dispatch[Msg] = Emit(fn(message) {
    if message is TownLifeStorageChanged {
      dispatched[0] = dispatched[0] + 1
    }
    @rabbita.none
  })
  browser_install_town_life_v3_storage_subscription(
    town_life_storage_enqueued_callback(
      fn() { dispatch(TownLifeStorageChanged) },
      fn(_command) { enqueued[0] = enqueued[0] + 1 },
    ),
  )
  let before_initial_flush = enqueued[0]
  town_life_transport_test_storage_bridge_flush()
  let after_initial_flush = enqueued[0]
  town_life_transport_test_storage_bridge_fire("storage", "unrelated-key")
  town_life_transport_test_storage_bridge_flush()
  let after_unrelated = enqueued[0]
  let remote : PlayerAvatar = {
    name: "Remote Tab Resident",
    persona: "researcher",
    color: 2,
    sprite_index: 3,
    title: "谷光新手",
  }
  let remote_save : TownLifeSave = {
    ..town_life_default_save(),
    player: Some(remote),
    player_stamp: Some({ lamport: 12, writer_id: "remote-tab", }),
    writer_counters: Some([{ writer_id: "remote-tab", sequence: 12, }]),
  }
  let remote_key = town_life_v3_checkpoint_prefix + "remote-tab"
  town_life_transport_test_storage_bridge_set(
    remote_key,
    ToJson::to_json(remote_save).stringify(),
  )
  town_life_transport_test_storage_bridge_fire("storage", remote_key)
  town_life_transport_test_storage_bridge_flush()
  let after_remote = enqueued[0]
  let global_visibility_listeners = town_life_transport_test_storage_bridge_listener_count(
    "global", "visibilitychange",
  )
  let document_visibility_listeners = town_life_transport_test_storage_bridge_listener_count(
    "document", "visibilitychange",
  )
  let local_value = {
    ..base,
    player: None,
    town_life_player_stamp: None,
    town_life_writer_counters: [],
  }
  let (_, updated) = update(dispatch, TownLifeStorageChanged, local_value)
  let updated_name = match updated.player {
    Some(player) => player.name
    None => ""
  }
  let rows_after_update = town_life_transport_test_storage_bridge_row_count()
  town_life_transport_test_remove_storage_bridge()
  assert_eq(before_initial_flush, 0)
  assert_eq(after_initial_flush, 1)
  assert_eq(after_unrelated, 1)
  assert_eq(after_remote, 2)
  assert_eq(dispatched[0], 2)
  assert_eq(global_visibility_listeners, 0)
  assert_eq(document_visibility_listeners, 1)
  assert_eq(updated_name, "Remote Tab Resident")
  // Storage-driven joins are read-only and must not echo another tab's shard.
  assert_eq(rows_after_update, 1)
}

///|
test "V3 transport unwraps immutable envelopes in deterministic key order" {
  let first = town_life_transport_test_envelope("writer-a", 1, "save-a")
  let second = town_life_transport_test_envelope("writer-b", 2, "save-b")
  let texts = town_life_transport_save_texts([
    town_life_transport_test_entry(
      town_life_v3_shard_key("writer-b", 2),
      second,
    ),
    "not-an-entry",
    town_life_transport_test_entry(
      town_life_v3_checkpoint_prefix + "migration",
      "legacy-checkpoint",
    ),
    town_life_transport_test_entry(town_life_v3_shard_key("writer-a", 1), first),
  ])
  assert_eq(texts, ["legacy-checkpoint", "save-a", "save-b"])
  assert_eq(
    town_life_v3_shard_key("writer-a", 1),
    "moontown-town-life-v3-shard:writer-a:0000000000000001",
  )
  assert_true(
    town_life_v3_shard_key("writer-a", 2) !=
    town_life_v3_shard_key("writer-a", 1),
  )
}

///|
test "V3 reads keep only each writer's highest valid cumulative envelope" {
  let older = { ..town_life_default_save(), analytics: ["older-only"], }
  let latest = town_life_cumulative_save(
    { ..init_model(), analytics: ["latest-local"], },
    [ToJson::to_json(older).stringify()],
  )
  let remote = { ..town_life_default_save(), analytics: ["remote-only"], }
  let mismatched = {
    ..town_life_default_save(),
    analytics: ["mismatched-independent"],
  }
  let older_text = ToJson::to_json(older).stringify()
  let latest_text = ToJson::to_json(latest).stringify()
  let remote_text = ToJson::to_json(remote).stringify()
  let mismatched_text = ToJson::to_json(mismatched).stringify()
  let older_key = town_life_v3_shard_key("writer-a", 1)
  let latest_key = town_life_v3_shard_key("writer-a", 2)
  let corrupt_key = town_life_v3_shard_key("writer-a", 3)
  let remote_key = town_life_v3_shard_key("writer-b", 1)
  let mismatched_key = town_life_v3_shard_key("different-key-writer", 99)
  let readable = town_life_transport_latest_valid_v3_saves([
    {
      key: corrupt_key,
      raw: town_life_transport_test_envelope(
        "writer-a", 3, "not-a-town-life-save",
      ),
    },
    {
      key: remote_key,
      raw: town_life_transport_test_envelope("writer-b", 1, remote_text),
    },
    {
      key: older_key,
      raw: town_life_transport_test_envelope("writer-a", 1, older_text),
    },
    {
      key: latest_key,
      raw: town_life_transport_test_envelope("writer-a", 2, latest_text),
    },
    {
      key: mismatched_key,
      raw: town_life_transport_test_envelope("writer-a", 99, mismatched_text),
    },
  ])
  assert_eq(readable.texts.length(), 3)
  assert_false(readable.texts.contains(older_text))
  assert_true(readable.texts.contains(latest_text))
  assert_true(readable.texts.contains(remote_text))
  assert_true(readable.texts.contains(mismatched_text))
  assert_true(readable.accepted_shard_keys.contains(older_key))
  assert_true(readable.accepted_shard_keys.contains(latest_key))
  assert_true(readable.accepted_shard_keys.contains(remote_key))
  assert_false(readable.accepted_shard_keys.contains(corrupt_key))
  assert_false(readable.accepted_shard_keys.contains(mismatched_key))
  let aggregate = town_life_aggregate_v3_saves(readable.texts).unwrap()
  assert_true(aggregate.analytics.contains("older-only"))
  assert_true(aggregate.analytics.contains("latest-local"))
  assert_true(aggregate.analytics.contains("remote-only"))
  assert_true(aggregate.analytics.contains("mismatched-independent"))
}

///|
test "V3 compaction cannot delete before durable write or after raw changes" {
  let new_key = town_life_v3_shard_key("writer-c", 9)
  let old_a : TownLifeTransportEntry = {
    key: town_life_v3_shard_key("writer-a", 3),
    raw: "captured-a",
  }
  let old_b : TownLifeTransportEntry = {
    key: town_life_v3_shard_key("writer-b", 4),
    raw: "captured-b",
  }
  let checkpoint : TownLifeTransportEntry = {
    key: town_life_v3_checkpoint_prefix + "migration",
    raw: "checkpoint",
  }
  let current = [
    old_a,
    { ..old_b, raw: "changed-after-capture", },
    { key: town_life_v3_shard_key("writer-d", 1), raw: "unobserved", },
  ]
  assert_true(
    town_life_transport_exact_delete_keys(
      new_key,
      false,
      [old_a, old_b, checkpoint],
      current,
    ).is_empty(),
  )
  assert_eq(
    town_life_transport_exact_delete_keys(
      new_key,
      true,
      [old_a, old_b, checkpoint],
      current,
    ),
    [old_a.key],
  )
}

///|
test "queued A plus C compaction retains B discovered after its capture" {
  let shard_a : TownLifeTransportEntry = {
    key: town_life_v3_shard_key("writer-a", 1),
    raw: "state-a",
  }
  let shard_b : TownLifeTransportEntry = {
    key: town_life_v3_shard_key("writer-b", 1),
    raw: "state-b",
  }
  // The cumulative C payload was built from captured A. B appears while the
  // writer waits for Web Locks, so B is current but deliberately unobserved.
  assert_eq(
    town_life_transport_exact_delete_keys(
      town_life_v3_shard_key("writer-c", 1),
      true,
      [shard_a],
      [shard_a, shard_b],
    ),
    [shard_a.key],
  )
}

///|
test "synchronous V3 append survives cancelled queued compaction" {
  let previous : TownLifeTransportEntry = {
    key: town_life_v3_shard_key("writer-old", 7),
    raw: "state-before-reset",
  }
  let reset : TownLifeTransportEntry = {
    key: town_life_v3_shard_key("writer-reset", 8),
    raw: "cumulative-state-after-reset",
  }
  // This is the state at the synchronous return/navigation boundary. The
  // asynchronous lock callback has not run and is free to be cancelled.
  let after_sync_append = [previous, reset]
  assert_true(
    town_life_transport_verified_shard_present(reset, after_sync_append),
  )
  assert_eq(
    town_life_transport_delete_keys_after_durable_append(
      reset,
      [previous],
      after_sync_append,
    ),
    [previous.key],
  )
  // If navigation cancels the callback, no deletion happens; the exact reset
  // shard nevertheless remains available for the next load.
  assert_true(
    town_life_transport_verified_shard_present(reset, after_sync_append),
  )
  assert_true(
    town_life_transport_delete_keys_after_durable_append(reset, [previous], [
      previous,
      { ..reset, raw: "torn-or-colliding-value", },
    ]).is_empty(),
  )
}

///|
test "browser V3 shard is durable before delayed Web Lock callback" {
  town_life_transport_test_install_delayed_lock("ok")
  let key = town_life_v3_shard_key("delayed-lock-writer", 1)
  let written = browser_write_town_life_v3_writer_shard("reset-save", 1)
  let raw = town_life_transport_test_delayed_lock_raw(key)
  let lock_requests = town_life_transport_test_delayed_lock_requests()
  let broadcasts = town_life_transport_test_delayed_lock_broadcasts()
  town_life_transport_test_remove_delayed_lock()
  assert_true(written)
  assert_eq(lock_requests, 1)
  assert_eq(broadcasts, 1)
  assert_true(!raw.is_empty())
  assert_eq(town_life_transport_payload(raw), "reset-save")
}

///|
test "rapid V3 commits queue one compaction with the latest manifest" {
  town_life_transport_test_install_delayed_lock("ok")
  let captured_key = town_life_v3_shard_key("captured-writer", 1)
  let first_key = town_life_v3_shard_key("delayed-lock-writer", 1)
  let latest_key = town_life_v3_shard_key("delayed-lock-writer", 2)
  let concurrent_key = town_life_v3_shard_key("concurrent-writer", 1)
  town_life_transport_test_delayed_lock_seed(
    captured_key, "captured-before-first-commit",
  )
  town_life_transport_test_delayed_lock_observe_shards()
  let first_written = browser_write_town_life_v3_writer_shard("save-one", 1)
  // A real persist rereads all durable shards before constructing the next
  // cumulative payload. Mirror that boundary so the latest queued manifest
  // includes the superseded first shard.
  town_life_transport_test_delayed_lock_observe_shards()
  let latest_written = browser_write_town_life_v3_writer_shard("save-two", 2)
  town_life_transport_test_delayed_lock_seed(
    concurrent_key, "unobserved-concurrent-shard",
  )
  let lock_requests = town_life_transport_test_delayed_lock_requests()
  let pending_callbacks = town_life_transport_test_delayed_lock_pending_callbacks()
  let broadcasts = town_life_transport_test_delayed_lock_broadcasts()
  town_life_transport_test_delayed_lock_fire()
  let captured_raw = town_life_transport_test_delayed_lock_raw(captured_key)
  let first_raw = town_life_transport_test_delayed_lock_raw(first_key)
  let latest_raw = town_life_transport_test_delayed_lock_raw(latest_key)
  let concurrent_raw = town_life_transport_test_delayed_lock_raw(concurrent_key)
  town_life_transport_test_remove_delayed_lock()
  assert_true(first_written)
  assert_true(latest_written)
  assert_eq(lock_requests, 1)
  assert_eq(pending_callbacks, 1)
  assert_eq(broadcasts, 2)
  assert_true(captured_raw.is_empty())
  assert_true(first_raw.is_empty())
  assert_eq(town_life_transport_payload(latest_raw), "save-two")
  assert_eq(concurrent_raw, "unobserved-concurrent-shard")
}

///|
test "lockless V3 exact compaction preserves concurrent replacement DAG" {
  let save_a = { ..town_life_default_save(), analytics: ["state-a"], }
  let save_b = { ..town_life_default_save(), analytics: ["state-b"], }
  let cumulative_d = town_life_reconcile_save(save_a, save_b)
  let text_a = ToJson::to_json(save_a).stringify()
  let text_b = ToJson::to_json(save_b).stringify()
  let text_d = ToJson::to_json(cumulative_d).stringify()
  let key_a = town_life_v3_shard_key("writer-a", 1)
  let key_b = town_life_v3_shard_key("writer-b", 1)
  let key_c = town_life_v3_shard_key("delayed-lock-writer", 1)
  let key_d = town_life_v3_shard_key("delayed-lock-writer", 2)
  let corrupt_key = town_life_v3_shard_key("future-writer", 1)
  town_life_transport_test_install_delayed_lock("ok")
  town_life_transport_test_disable_locks()
  town_life_transport_test_delayed_lock_seed(
    key_a,
    town_life_transport_test_envelope("writer-a", 1, text_a),
  )
  town_life_transport_test_delayed_lock_observe_shards()
  // B and the future/corrupt shard arrive after A's observation. C may replace
  // A only; the unobserved branch must survive for the next cumulative join.
  town_life_transport_test_delayed_lock_seed(
    key_b,
    town_life_transport_test_envelope("writer-b", 1, text_b),
  )
  town_life_transport_test_delayed_lock_seed(
    corrupt_key, "future-or-corrupt-envelope",
  )
  assert_true(browser_write_town_life_v3_writer_shard(text_a, 1))
  let a_after_c = town_life_transport_test_delayed_lock_raw(key_a)
  let b_after_c = town_life_transport_test_delayed_lock_raw(key_b)
  let c_after_c = town_life_transport_test_delayed_lock_raw(key_c)
  let corrupt_after_c = town_life_transport_test_delayed_lock_raw(corrupt_key)
  let observation_after_c = town_life_transport_test_delayed_lock_observation_id()

  // The next read validates B and C but excludes the corrupt/future shard from
  // the exact deletion manifest. D then replaces both valid DAG parents.
  town_life_transport_test_delayed_lock_observe_shards()
  browser_restrict_town_life_v3_observed_shards([key_b, key_c])
  assert_true(browser_write_town_life_v3_writer_shard(text_d, 2))
  let b_after_d = town_life_transport_test_delayed_lock_raw(key_b)
  let c_after_d = town_life_transport_test_delayed_lock_raw(key_c)
  let d_after_d = town_life_transport_test_delayed_lock_raw(key_d)
  let corrupt_after_d = town_life_transport_test_delayed_lock_raw(corrupt_key)
  let observation_after_d = town_life_transport_test_delayed_lock_observation_id()
  let lock_requests = town_life_transport_test_delayed_lock_requests()
  let broadcasts = town_life_transport_test_delayed_lock_broadcasts()
  let row_count = town_life_transport_test_delayed_lock_row_count()
  town_life_transport_test_remove_delayed_lock()
  assert_true(a_after_c.is_empty())
  assert_true(!b_after_c.is_empty())
  assert_true(!c_after_c.is_empty())
  assert_eq(corrupt_after_c, "future-or-corrupt-envelope")
  assert_eq(observation_after_c, 0)
  assert_true(b_after_d.is_empty())
  assert_true(c_after_d.is_empty())
  assert_eq(town_life_transport_payload(d_after_d), text_d)
  assert_eq(corrupt_after_d, "future-or-corrupt-envelope")
  assert_eq(observation_after_d, 0)
  assert_eq(lock_requests, 0)
  assert_eq(broadcasts, 2)
  assert_eq(row_count, 2)
  let decoded_d = town_life_decode_save(town_life_transport_payload(d_after_d)).unwrap()
  assert_true(decoded_d.analytics.contains("state-a"))
  assert_true(decoded_d.analytics.contains("state-b"))
}

///|
test "V3 compaction releases only its exact observed manifest" {
  town_life_transport_test_install_delayed_lock("ok")
  town_life_transport_test_delayed_lock_seed(
    town_life_v3_shard_key("captured-writer", 1),
    "captured-observation",
  )
  town_life_transport_test_delayed_lock_observe_shards()
  let captured_id = town_life_transport_test_delayed_lock_observation_id()
  ignore(browser_write_town_life_v3_writer_shard("first-save", 1))

  // A read while the Web Lock is pending replaces the global observation.
  // Completing the older job must not erase this newer manifest.
  town_life_transport_test_delayed_lock_observe_shards()
  let newer_id = town_life_transport_test_delayed_lock_observation_id()
  town_life_transport_test_delayed_lock_fire()
  let surviving_id = town_life_transport_test_delayed_lock_observation_id()

  // The next job captures that exact newer object. With no intervening read,
  // its completion must release the now-obsolete raw-payload manifest.
  ignore(browser_write_town_life_v3_writer_shard("second-save", 2))
  let exact_id = town_life_transport_test_delayed_lock_observation_id()
  town_life_transport_test_delayed_lock_fire()
  let released_id = town_life_transport_test_delayed_lock_observation_id()
  town_life_transport_test_remove_delayed_lock()
  assert_true(captured_id > 0)
  assert_true(newer_id > captured_id)
  assert_eq(surviving_id, newer_id)
  assert_eq(exact_id, newer_id)
  assert_eq(released_id, 0)
}

///|
test "quota and readback mismatch reject reset shard before effects" {
  for mode in ["quota", "mismatch"] {
    let prior_key = town_life_v3_shard_key("prior-writer", 1)
    let prior_raw = "prior-must-survive-{mode}"
    town_life_transport_test_install_delayed_lock(mode)
    town_life_transport_test_disable_locks()
    town_life_transport_test_delayed_lock_seed(prior_key, prior_raw)
    town_life_transport_test_delayed_lock_observe_shards()
    let written = browser_write_town_life_v3_writer_shard("reset-save", 1)
    let surviving = town_life_transport_test_delayed_lock_raw(prior_key)
    let observation_id = town_life_transport_test_delayed_lock_observation_id()
    let lock_requests = town_life_transport_test_delayed_lock_requests()
    let broadcasts = town_life_transport_test_delayed_lock_broadcasts()
    town_life_transport_test_remove_delayed_lock()
    assert_false(written)
    assert_eq(surviving, prior_raw)
    assert_eq(observation_id, 0)
    assert_eq(lock_requests, 0)
    assert_eq(broadcasts, 0)
  }
}

///|
test "writer lease churn removes its active owner lease on shutdown" {
  town_life_transport_test_install_writer_lease_churn()
  let mut max_lease_rows = 0
  for _ in 0..<24 {
    town_life_transport_test_writer_lease_new_lifetime()
    let writer_id = browser_town_life_v3_writer_id()
    assert_true(writer_id != "writer-unavailable")
    let active = town_life_transport_test_writer_lease_count()
    max_lease_rows = max_lease_rows.max(active)
    assert_eq(active, 1)
    town_life_transport_test_writer_lease_fire("pagehide", true)
    assert_eq(town_life_transport_test_writer_lease_count(), 1)
    town_life_transport_test_writer_lease_fire("pagehide", false)
    assert_eq(town_life_transport_test_writer_lease_count(), 0)
  }
  town_life_transport_test_remove_writer_lease_churn()
  assert_eq(max_lease_rows, 1)
}

///|
test "writer shutdown preserves contenders and a later same-key owner" {
  town_life_transport_test_install_writer_lease_churn()
  let owner_id = browser_town_life_v3_writer_id()

  // A conforming realm that observes O's still-active lease must take a
  // suffixed identity. The storage read seam runs that contender during O's
  // final ownership read, before O removes its own key.
  town_life_transport_test_writer_lease_contend_on_read(owner_id)
  town_life_transport_test_writer_lease_fire_at("pagehide", 0, false)
  let contender_id = town_life_transport_test_writer_lease_contender_id()
  let contender_saw_active = town_life_transport_test_writer_lease_contender_saw_active()
  let owner_removed = !town_life_transport_test_writer_lease_has(owner_id)
  let contender_survived = town_life_transport_test_writer_lease_has(
    contender_id,
  )
  let count_after_release = town_life_transport_test_writer_lease_count()

  // Once O has removed its key, a later realm may claim that exact identity.
  // O's subsequent unload callback must observe the new owner token and leave
  // the replacement untouched.
  town_life_transport_test_writer_lease_select_session(owner_id)
  let replacement_id = browser_town_life_v3_writer_id()
  let replacement_before = town_life_transport_test_writer_lease_raw(owner_id)
  town_life_transport_test_writer_lease_fire_at("unload", 0, false)
  let replacement_after = town_life_transport_test_writer_lease_raw(owner_id)
  let contender_after = town_life_transport_test_writer_lease_has(contender_id)
  let final_count = town_life_transport_test_writer_lease_count()
  town_life_transport_test_remove_writer_lease_churn()
  assert_true(contender_saw_active)
  assert_true(contender_id != owner_id)
  assert_true(owner_removed)
  assert_true(contender_survived)
  assert_eq(count_after_release, 1)
  assert_eq(replacement_id, owner_id)
  assert_true(!replacement_before.is_empty())
  assert_eq(replacement_after, replacement_before)
  assert_true(contender_after)
  assert_eq(final_count, 2)
}

///|
test "successful cumulative compaction bounds immutable shards and leases" {
  let captured : Array[TownLifeTransportEntry] = []
  let current : Array[TownLifeTransportEntry] = []
  let leases : Array[TownLifeTransportLease] = []
  for index in 1..<=40 {
    let writer = "closed-writer-\{index}"
    let entry : TownLifeTransportEntry = {
      key: town_life_v3_shard_key(writer, index),
      raw: "raw-\{index}",
    }
    captured.push(entry)
    current.push(entry)
    leases.push({
      key: "moontown-town-life-v3-lease:\{writer}",
      writer_id: writer,
      released: true,
      updated_at_ms: 1000.0,
    })
  }
  let new_key = town_life_v3_shard_key("current-writer", 41)
  let deleted = town_life_transport_exact_delete_keys(
    new_key, true, captured, current,
  )
  assert_eq(deleted.length(), 40)
  // The verified cumulative shard is written before these forty exact keys;
  // after deletion exactly that one authoritative shard remains.
  assert_eq(current.length() + 1 - deleted.length(), 1)
  leases.push({
    key: "moontown-town-life-v3-lease:current-writer",
    writer_id: "current-writer",
    released: false,
    updated_at_ms: 1000.0,
  })
  leases.push({
    key: "moontown-town-life-v3-lease:active-writer",
    writer_id: "active-writer",
    released: false,
    updated_at_ms: 1000.0,
  })
  let reclaimed = town_life_transport_reclaimable_lease_keys(
    2000.0,
    "current-writer",
    ["active-writer"],
    leases,
  )
  assert_eq(reclaimed.length(), 40)
  assert_eq(leases.length() - reclaimed.length(), 2)
}

///|
test "abandoned lease is reclaimed only without a live immutable shard" {
  let week_ms = 7.0 * 24.0 * 60.0 * 60.0 * 1000.0
  let stale : TownLifeTransportLease = {
    key: "moontown-town-life-v3-lease:stale",
    writer_id: "stale",
    released: false,
    updated_at_ms: 1.0,
  }
  assert_true(
    town_life_transport_reclaimable_lease_keys(week_ms + 2.0, "current", [], [
      stale,
    ]).contains(stale.key),
  )
  assert_true(
    town_life_transport_reclaimable_lease_keys(
      week_ms + 2.0,
      "current",
      ["stale"],
      [stale],
    ).is_empty(),
  )
}
