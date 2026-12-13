///|
/// src/ui/rabbita-town/energy_valley_transport.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_transport_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_json_response : Ref[@bridge.V] = Ref(@bridge.missing)
  v_transport_fixture.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_transport : @bridge.V = @bridge.object([
        ("schema", @bridge.value("moontown.energy-valley.transport.v1")),
        (
          "grid",
          @bridge.object([
            ("width", @bridge.value(256)),
            ("height", @bridge.value(144)),
            (
              "bboxWgs84",
              @bridge.object([
                ("west", @bridge.value(116.39)),
                ("south", @bridge.value(40.09)),
                ("east", @bridge.value(116.52)),
                ("north", @bridge.value(40.145)),
              ]),
            ),
            ("sourceCrs", @bridge.value("EPSG:4326")),
            ("coordinateScale", @bridge.value(1000)),
            (
              "presentationTransform",
              @bridge.object([
                ("type", @bridge.value("similarity")),
                ("sourceProjection", @bridge.value("wide-bbox-linear")),
                (
                  "coefficient",
                  @bridge.object([
                    ("real", @bridge.value(0.881736491)),
                    (
                      "imaginary",
                      @bridge.value(
                        -@bridge.number(@bridge.value(0.1526026344)),
                      ),
                    ),
                  ]),
                ),
                (
                  "translation",
                  @bridge.object([
                    (
                      "x",
                      @bridge.value(-@bridge.number(@bridge.value(7.698386279))),
                    ),
                    ("y", @bridge.value(38.405074113)),
                  ]),
                ),
                ("scale", @bridge.value(0.8948445695)),
                (
                  "rotationDegrees",
                  @bridge.value(-@bridge.number(@bridge.value(9.818947))),
                ),
                (
                  "anchors",
                  @bridge.list([
                    @bridge.object([
                      ("name", @bridge.value("未来科学城北站")),
                      (
                        "sourceMillis",
                        @bridge.list([
                          @bridge.value(143529),
                          @bridge.value(40259),
                        ]),
                      ),
                      (
                        "targetMillis",
                        @bridge.list([
                          @bridge.value(125000),
                          @bridge.value(52000),
                        ]),
                      ),
                    ]),
                    @bridge.object([
                      ("name", @bridge.value("未来科学城站")),
                      (
                        "sourceMillis",
                        @bridge.list([
                          @bridge.value(138320),
                          @bridge.value(80186),
                        ]),
                      ),
                      (
                        "targetMillis",
                        @bridge.list([
                          @bridge.value(126500),
                          @bridge.value(88000),
                        ]),
                      ),
                    ]),
                  ]),
                ),
              ]),
            ),
          ]),
        ),
        (
          "displayRoads",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("road-0000")),
              ("class", @bridge.value("arterial")),
              ("detail", @bridge.value("mainline")),
              ("name", @bridge.value("Future Science City Road")),
              (
                "bounds",
                @bridge.list([
                  @bridge.value(1000),
                  @bridge.value(2000),
                  @bridge.value(9000),
                  @bridge.value(7000),
                ]),
              ),
              (
                "points",
                @bridge.list([
                  @bridge.list([@bridge.value(1000), @bridge.value(2000)]),
                  @bridge.list([@bridge.value(5000), @bridge.value(3000)]),
                  @bridge.list([@bridge.value(9000), @bridge.value(7000)]),
                ]),
              ),
            ]),
          ]),
        ),
        (
          "bridges",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("bridge-0000")),
              ("class", @bridge.value("collector")),
              ("detail", @bridge.value("mainline")),
              ("name", @bridge.value("Wenyu Bridge")),
              (
                "bounds",
                @bridge.list([
                  @bridge.value(20000),
                  @bridge.value(30000),
                  @bridge.value(24000),
                  @bridge.value(34000),
                ]),
              ),
              (
                "points",
                @bridge.list([
                  @bridge.list([@bridge.value(20000), @bridge.value(30000)]),
                  @bridge.list([@bridge.value(24000), @bridge.value(34000)]),
                ]),
              ),
            ]),
          ]),
        ),
        (
          "metro",
          @bridge.object([
            ("lineId", @bridge.value("beijing-metro-line-17")),
            (
              "path",
              @bridge.list([
                @bridge.list([@bridge.value(140000), @bridge.value(0)]),
                @bridge.list([@bridge.value(139000), @bridge.value(40000)]),
                @bridge.list([@bridge.value(138000), @bridge.value(143000)]),
              ]),
            ),
            (
              "stations",
              @bridge.list([
                @bridge.object([
                  ("name", @bridge.value("未来科学城北站")),
                  ("xMillis", @bridge.value(140000)),
                  ("yMillis", @bridge.value(40000)),
                  (
                    "exits",
                    @bridge.list([
                      @bridge.object([
                        ("label", @bridge.value("B")),
                        ("destination", @bridge.value("英才北一街")),
                        ("sourceNodeId", @bridge.value(11745945903.0)),
                        ("xMillis", @bridge.value(141000)),
                        ("yMillis", @bridge.value(40500)),
                      ]),
                    ]),
                  ),
                ]),
                @bridge.object([
                  ("name", @bridge.value("未来科学城站")),
                  ("xMillis", @bridge.value(138000)),
                  ("yMillis", @bridge.value(80000)),
                  (
                    "exits",
                    @bridge.list([
                      @bridge.object([
                        ("label", @bridge.value("A")),
                        ("destination", @bridge.value("英才南一街")),
                        ("sourceNodeId", @bridge.value(11471886526.0)),
                        ("xMillis", @bridge.value(137000)),
                        ("yMillis", @bridge.value(79500)),
                      ]),
                    ]),
                  ),
                ]),
              ]),
            ),
          ]),
        ),
        (
          "provenance",
          @bridge.object([
            ("source", @bridge.value("test fixture")),
            ("generatedAt", @bridge.value("2026-08-09T00:00:00Z")),
          ]),
        ),
        (
          "payloadSha256",
          @bridge.value(
            "sha256:" +
            @bridge.text(
              @bridge.checked_call(@bridge.value("0"), "repeat", [
                @bridge.value(64),
              ]),
            ) +
            "",
          ),
        ),
      ])
      @bridge.put(
        v_transport,
        "payloadSha256",
        @bridge.resolve(
          @bridge.checked_invoke(
            @bridge.get(bindings, "energyValleyTransportPayloadSha256"),
            [v_transport],
          ),
        ),
      )
      |> ignore
      return v_transport
    })
  })
  v_json_response.val = @bridge.value((v_text : @bridge.V, arg_1 : @bridge.V) => {
    let v_ok : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(true))
    return @bridge.object([
      ("ok", v_ok),
      ("text", @bridge.value(() => @bridge.promise(() => { return v_text }))),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "valid transport loads atomically into the transport-only global",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_transport : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_transport_fixture.val, []),
        )
        let v_requests : @bridge.V = @bridge.list([])
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyTransport",
        )
        |> ignore
        let v_accepted : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(
            @bridge.get(bindings, "loadEnergyValleyTransport"),
            [
              @bridge.object([
                (
                  "fetchImpl",
                  @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
                    @bridge.promise(() => {
                      @bridge.checked_call(v_requests, "push", [
                        @bridge.object([("url", v_url), ("options", v_options)]),
                      ])
                      |> ignore
                      return @bridge.checked_invoke(v_json_response.val, [
                        @bridge.checked_call(
                          @bridge.global("JSON"),
                          "stringify",
                          [v_transport],
                        ),
                      ])
                    })
                  }),
                ),
                ("now", @bridge.value(() => @bridge.value(42))),
              ]),
            ],
          ),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_accepted, v_transport,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "strictEqual", [
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownEnergyValleyTransport",
          ),
          v_accepted,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_requests, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_requests, @bridge.text(@bridge.value(0))),
            "url",
          ),
          @bridge.value("./tilemap/energy-valley-transport-v1.json?ts=42"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_requests, @bridge.text(@bridge.value(0))),
              "options",
            ),
            "cache",
          ),
          @bridge.value("no-store"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(
            @bridge.get(@bridge.global("AbortSignal"), "prototype"),
            "isPrototypeOf",
            [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_requests, @bridge.text(@bridge.value(0))),
                  "options",
                ),
                "signal",
              ),
            ],
          ),
        ])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyTransport",
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "structural validator rejects malformed or mixed-geography transport",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_baseline : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_transport_fixture.val, []),
        )
        let v_cases : @bridge.V = @bridge.list([
          @bridge.value((v_transport : @bridge.V) => {
            @bridge.put(
              v_transport,
              "schema",
              @bridge.value("moontown.energy-valley.layout.v1"),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_transport : @bridge.V) => {
            @bridge.put(
              @bridge.get(
                @bridge.get(v_transport, "displayRoads"),
                @bridge.text(@bridge.value(0)),
              ),
              "class",
              @bridge.value("service"),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_transport : @bridge.V) => {
            @bridge.put(
              @bridge.get(
                @bridge.get(v_transport, "displayRoads"),
                @bridge.text(@bridge.value(0)),
              ),
              "detail",
              @bridge.value("interchange"),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_transport : @bridge.V) => {
            @bridge.put(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_transport, "displayRoads"),
                  @bridge.text(@bridge.value(0)),
                ),
                "bounds",
              ),
              @bridge.text(@bridge.value(2)),
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_transport, "displayRoads"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      "bounds",
                    ),
                    @bridge.text(@bridge.value(2)),
                  ),
                ) -
                @bridge.number(@bridge.value(1)),
              ),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_transport : @bridge.V) => {
            @bridge.put(
              @bridge.get(
                @bridge.get(v_transport, "bridges"),
                @bridge.text(@bridge.value(0)),
              ),
              "id",
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_transport, "displayRoads"),
                  @bridge.text(@bridge.value(0)),
                ),
                "id",
              ),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_transport : @bridge.V) => {
            @bridge.call(
              @bridge.get(@bridge.get(v_transport, "metro"), "stations"),
              "pop",
              [],
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_transport : @bridge.V) => {
            @bridge.put(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_transport, "metro"), "stations"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "exits",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "sourceNodeId",
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_transport, "metro"), "stations"),
                      @bridge.text(@bridge.value(1)),
                    ),
                    "exits",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "sourceNodeId",
              ),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_transport : @bridge.V) => {
            @bridge.put(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_transport, "metro"), "stations"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "exits",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "xMillis",
              @bridge.value(200000),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_transport : @bridge.V) => {
            @bridge.put(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_transport, "grid"),
                      "presentationTransform",
                    ),
                    "anchors",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "targetMillis",
              ),
              @bridge.text(@bridge.value(0)),
              @bridge.add(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_transport, "grid"),
                          "presentationTransform",
                        ),
                        "anchors",
                      ),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "targetMillis",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.value(1),
              ),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_transport : @bridge.V) => {
            @bridge.put(
              v_transport,
              "terrainRows",
              @bridge.call(
                @bridge.invoke(@bridge.global("Array"), [@bridge.value(144)]),
                "fill",
                [
                  @bridge.call(@bridge.value("."), "repeat", [
                    @bridge.value(256),
                  ]),
                ],
              ),
            )
            |> ignore
            @bridge.missing
          }),
        ])
        for item_4918 in @bridge.entries(v_cases) {
          let v_mutate : @bridge.V = item_4918
          let v_candidate : @bridge.V = @bridge.checked_invoke(
            @bridge.global("structuredClone"),
            [v_baseline],
          )
          @bridge.checked_invoke(v_mutate, [v_candidate]) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "throws", [
            @bridge.value(() => {
              @bridge.invoke(
                @bridge.get(bindings, "validateEnergyValleyTransportStructure"),
                [v_candidate],
              )
            }),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "canonical digest covers only transport fields and is key-order stable",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_transport : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_transport_fixture.val, []),
        )
        let v_reordered : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              v_transport,
            ]),
            @bridge.value((_v_key : @bridge.V, v_value : @bridge.V) => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_value)),
                      () => {
                        @bridge.call(@bridge.global("Array"), "isArray", [
                          v_value,
                        ])
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.value(@bridge.kind(v_value)),
                          @bridge.value("object"),
                        ),
                      )
                    },
                  ),
                ) {
                return v_value
              }
              return @bridge.call(@bridge.global("Object"), "fromEntries", [
                @bridge.call(
                  @bridge.call(@bridge.global("Object"), "entries", [v_value]),
                  "reverse",
                  [],
                ),
              ])
            }),
          ],
        )
        @bridge.put(
          v_reordered,
          "provenance",
          @bridge.object([
            ("source", @bridge.value("a different authoring note")),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_invoke(
              @bridge.get(bindings, "energyValleyTransportPayloadSha256"),
              [v_reordered],
            ),
          ),
          @bridge.get(v_transport, "payloadSha256"),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_reordered, "displayRoads"),
                @bridge.text(@bridge.value(0)),
              ),
              "points",
            ),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.text(@bridge.value(0)),
          @bridge.add(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_reordered, "displayRoads"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "points",
                ),
                @bridge.text(@bridge.value(1)),
              ),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value(1),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(v_reordered, "displayRoads"),
            @bridge.text(@bridge.value(0)),
          ),
          "bounds",
          @bridge.list([
            @bridge.value(1000),
            @bridge.value(2000),
            @bridge.value(9000),
            @bridge.value(7000),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
            @bridge.checked_invoke(
              @bridge.get(bindings, "validateEnergyValleyTransport"),
              [v_reordered],
            ),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("payloadSha256 does not match"),
              @bridge.value(""),
            ]),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "fetch, size, parse, and digest failures clear stale transport authority",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_valid : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_transport_fixture.val, []),
        )
        let v_invalid_digest : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [v_valid],
        )
        @bridge.put(
          v_invalid_digest,
          "payloadSha256",
          @bridge.value(
            "sha256:" +
            @bridge.text(
              @bridge.checked_call(@bridge.value("f"), "repeat", [
                @bridge.value(64),
              ]),
            ) +
            "",
          ),
        )
        |> ignore
        let v_bodies : @bridge.V = @bridge.list([
          @bridge.value("{"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("schema", @bridge.get(v_valid, "schema")),
              ("grid", @bridge.get(v_valid, "grid")),
            ]),
          ]),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            v_invalid_digest,
          ]),
          @bridge.checked_call(@bridge.value(" "), "repeat", [
            @bridge.add(
              @bridge.get(bindings, "ENERGY_VALLEY_TRANSPORT_MAX_BYTES"),
              @bridge.value(1),
            ),
          ]),
        ])
        for item_6305 in @bridge.entries(v_bodies) {
          let v_body : @bridge.V = item_6305
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownEnergyValleyTransport",
            @bridge.object([("stale", @bridge.value(true))]),
          )
          |> ignore
          let v_accepted : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(
              @bridge.get(bindings, "loadEnergyValleyTransport"),
              [
                @bridge.object([
                  (
                    "fetchImpl",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.checked_invoke(v_json_response.val, [v_body])
                      })
                    }),
                  ),
                  ("now", @bridge.value(() => @bridge.value(7))),
                ]),
              ],
            ),
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            v_accepted, @bridge.null_value,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownEnergyValleyTransport",
            ),
            @bridge.null_value,
          ])
          |> ignore
        }
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyTransport",
          @bridge.object([("stale", @bridge.value(true))]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_invoke(
              @bridge.get(bindings, "loadEnergyValleyTransport"),
              [
                @bridge.object([
                  (
                    "fetchImpl",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.checked_invoke(v_json_response.val, [
                          @bridge.value(""),
                          @bridge.value(false),
                        ])
                      })
                    }),
                  ),
                ]),
              ],
            ),
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownEnergyValleyTransport",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyTransport",
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "checked-in transport is compact, digest-valid, and contains no map replacement",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_text : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("../assets/tilemap/energy-valley-transport-v1.json"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.checked_call(
                  @bridge.checked_construct(@bridge.global("TextEncoder"), []),
                  "encode",
                  [v_text],
                ),
                "byteLength",
              ),
              @bridge.get(bindings, "ENERGY_VALLEY_TRANSPORT_MAX_BYTES"),
              "<=",
            ),
          ),
        ])
        |> ignore
        let v_transport : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [v_text],
        )
        @bridge.resolve(
          @bridge.checked_invoke(
            @bridge.get(bindings, "validateEnergyValleyTransport"),
            [v_transport],
          ),
        )
        |> ignore
        for
          item_7360 in @bridge.entries(
            @bridge.list([
              @bridge.value("terrainRows"),
              @bridge.value("roadRows"),
              @bridge.value("structures"),
              @bridge.value("modules"),
              @bridge.value("landmarks"),
            ]),
          ) {
          let v_rejected : @bridge.V = item_7360
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(@bridge.global("Object"), "hasOwn", [
              v_transport, v_rejected,
            ]),
            @bridge.value(false),
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_transport, "displayRoads"), "length"),
          @bridge.value(280),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_transport, "bridges"), "length"),
          @bridge.value(58),
        ])
        |> ignore
        let v_all_roads : @bridge.V = @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.get(v_transport, "displayRoads"),
            ]),
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.get(v_transport, "bridges"),
            ]),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_all_roads, "filter", [
              @bridge.value((v_record : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "detail"),
                    @bridge.value("mainline"),
                  ),
                )
              }),
            ]),
            "length",
          ),
          @bridge.value(283),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_all_roads, "filter", [
              @bridge.value((v_record : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "detail"),
                    @bridge.value("ramp"),
                  ),
                )
              }),
            ]),
            "length",
          ),
          @bridge.value(55),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_all_roads, "every", [
            @bridge.value((v_record : @bridge.V) => {
              @bridge.call(
                @bridge.list([@bridge.value("mainline"), @bridge.value("ramp")]),
                "includes",
                [@bridge.get(v_record, "detail")],
              )
            }),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_transport, "grid"),
              "presentationTransform",
            ),
            "type",
          ),
          @bridge.value("similarity"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_transport, "grid"),
              "presentationTransform",
            ),
            "scale",
          ),
          @bridge.value(0.8948445695),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_transport, "grid"),
                "presentationTransform",
              ),
              "anchors",
            ),
            "map",
            [
              @bridge.value((v_anchor : @bridge.V) => {
                @bridge.list([
                  @bridge.get(v_anchor, "name"),
                  @bridge.get(v_anchor, "sourceMillis"),
                  @bridge.get(v_anchor, "targetMillis"),
                ])
              }),
            ],
          ),
          @bridge.list([
            @bridge.list([
              @bridge.value("未来科学城北站"),
              @bridge.list([@bridge.value(143529), @bridge.value(40259)]),
              @bridge.list([@bridge.value(125000), @bridge.value(52000)]),
            ]),
            @bridge.list([
              @bridge.value("未来科学城站"),
              @bridge.list([@bridge.value(138320), @bridge.value(80186)]),
              @bridge.list([@bridge.value(126500), @bridge.value(88000)]),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_transport, "metro"), "stations"),
            "map",
            [
              @bridge.value((v_station : @bridge.V) => {
                @bridge.list([
                  @bridge.get(v_station, "name"),
                  @bridge.get(v_station, "xMillis"),
                  @bridge.get(v_station, "yMillis"),
                ])
              }),
            ],
          ),
          @bridge.list([
            @bridge.list([
              @bridge.value("未来科学城北站"),
              @bridge.value(125000),
              @bridge.value(52000),
            ]),
            @bridge.list([
              @bridge.value("未来科学城站"),
              @bridge.value(126500),
              @bridge.value(88000),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_transport, "metro"), "stations"),
            "map",
            [
              @bridge.value((v_station : @bridge.V) => {
                @bridge.list([
                  @bridge.get(v_station, "name"),
                  @bridge.call(@bridge.get(v_station, "exits"), "map", [
                    @bridge.value((v_exit : @bridge.V) => {
                      @bridge.get(v_exit, "label")
                    }),
                  ]),
                ])
              }),
            ],
          ),
          @bridge.list([
            @bridge.list([
              @bridge.value("未来科学城北站"),
              @bridge.list([
                @bridge.value("B"),
                @bridge.value("C"),
                @bridge.value("D"),
              ]),
            ]),
            @bridge.list([
              @bridge.value("未来科学城站"),
              @bridge.list([
                @bridge.value("A"),
                @bridge.value("B"),
                @bridge.value("C"),
                @bridge.value("D"),
              ]),
            ]),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
