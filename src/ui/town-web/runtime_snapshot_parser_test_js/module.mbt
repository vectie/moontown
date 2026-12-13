///|
/// src/ui/rabbita-town/runtime_snapshot_parser.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_records : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_assert_newest_tail : Ref[@bridge.V] = Ref(@bridge.missing)
  v_records.val = @bridge.value((v_count : @bridge.V, v_prefix : @bridge.V) => {
    return @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", v_count)]),
      @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
        @bridge.object([
          (
            "id",
            @bridge.value(
              "" + @bridge.text(v_prefix) + "-" + @bridge.text(v_index) + "",
            ),
          ),
        ])
      }),
    ])
  })
  v_assert_newest_tail.val = @bridge.value((
    v_actual : @bridge.V,
    v_prefix : @bridge.V,
    v_total : @bridge.V,
  ) => {
    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_actual, "length"),
      @bridge.get(bindings, "RUNTIME_RECORD_TAIL_LIMIT"),
    ])
    |> ignore
    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(@bridge.get(v_actual, @bridge.text(@bridge.value(0))), "id"),
      @bridge.value(
        "" +
        @bridge.text(v_prefix) +
        "-" +
        @bridge.text(
          @bridge.value(
            @bridge.number(v_total) -
            @bridge.number(@bridge.get(bindings, "RUNTIME_RECORD_TAIL_LIMIT")),
          ),
        ) +
        "",
      ),
    ])
    |> ignore
    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(
        @bridge.call(v_actual, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        "id",
      ),
      @bridge.value(
        "" +
        @bridge.text(v_prefix) +
        "-" +
        @bridge.text(
          @bridge.value(
            @bridge.number(v_total) - @bridge.number(@bridge.value(1)),
          ),
        ) +
        "",
      ),
    ])
    |> ignore
    @bridge.missing
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "watcher arrays and record envelopes retain the newest 256 in order",
    ),
    @bridge.value(() => {
      let v_source : @bridge.V = @bridge.invoke(v_records.val, [
        @bridge.add(
          @bridge.get(bindings, "RUNTIME_RECORD_TAIL_LIMIT"),
          @bridge.value(19),
        ),
        @bridge.value("watcher"),
      ])
      @bridge.invoke(v_assert_newest_tail.val, [
        @bridge.invoke(@bridge.get(bindings, "parseWatcherRecords"), [
          @bridge.call(@bridge.global("JSON"), "stringify", [v_source]),
        ]),
        @bridge.value("watcher"),
        @bridge.get(v_source, "length"),
      ])
      |> ignore
      @bridge.invoke(v_assert_newest_tail.val, [
        @bridge.invoke(@bridge.get(bindings, "parseWatcherRecords"), [
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([("records", v_source)]),
          ]),
        ]),
        @bridge.value("watcher"),
        @bridge.get(v_source, "length"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "operator arrays and request envelopes retain the newest 256 in order",
    ),
    @bridge.value(() => {
      let v_source : @bridge.V = @bridge.invoke(v_records.val, [
        @bridge.add(
          @bridge.get(bindings, "RUNTIME_RECORD_TAIL_LIMIT"),
          @bridge.value(23),
        ),
        @bridge.value("request"),
      ])
      @bridge.invoke(v_assert_newest_tail.val, [
        @bridge.invoke(@bridge.get(bindings, "parseOperatorRequests"), [
          @bridge.call(@bridge.global("JSON"), "stringify", [v_source]),
        ]),
        @bridge.value("request"),
        @bridge.get(v_source, "length"),
      ])
      |> ignore
      @bridge.invoke(v_assert_newest_tail.val, [
        @bridge.invoke(@bridge.get(bindings, "parseOperatorRequests"), [
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([("requests", v_source)]),
          ]),
        ]),
        @bridge.value("request"),
        @bridge.get(v_source, "length"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "legacy JSONL keeps the newest valid rows and ignores malformed lines",
    ),
    @bridge.value(() => {
      let v_source : @bridge.V = @bridge.invoke(v_records.val, [
        @bridge.add(
          @bridge.get(bindings, "RUNTIME_RECORD_TAIL_LIMIT"),
          @bridge.value(11),
        ),
        @bridge.value("legacy"),
      ])
      let v_lines : @bridge.V = @bridge.list([])
      for item_1512 in @bridge.entries(@bridge.call(v_source, "entries", [])) {
        let group_1523 : @bridge.V = item_1512
        let v_index : @bridge.V = @bridge.get(group_1523, "0")
        let v_record : @bridge.V = @bridge.get(group_1523, "1")
        @bridge.call(v_lines, "push", [
          @bridge.call(@bridge.global("JSON"), "stringify", [v_record]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.value(
                  @bridge.number(v_index) % @bridge.number(@bridge.value(17)),
                ),
                @bridge.value(0),
              ),
            ),
          ) {
          @bridge.call(v_lines, "push", [@bridge.value("{partially-written")])
          |> ignore
        }
      }
      let v_text : @bridge.V = @bridge.value(
        "\n" +
        @bridge.text(@bridge.call(v_lines, "join", [@bridge.value("\r\n")])) +
        "\nnot-json\n",
      )
      @bridge.invoke(v_assert_newest_tail.val, [
        @bridge.invoke(@bridge.get(bindings, "parseWatcherRecords"), [v_text]),
        @bridge.value("legacy"),
        @bridge.get(v_source, "length"),
      ])
      |> ignore
      @bridge.invoke(v_assert_newest_tail.val, [
        @bridge.invoke(@bridge.get(bindings, "parseOperatorRequests"), [v_text]),
        @bridge.value("legacy"),
        @bridge.get(v_source, "length"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "small and empty inputs preserve source order without padding",
    ),
    @bridge.value(() => {
      let v_source : @bridge.V = @bridge.invoke(v_records.val, [
        @bridge.value(3),
        @bridge.value("small"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseWatcherRecords"), [
          @bridge.call(@bridge.global("JSON"), "stringify", [v_source]),
        ]),
        v_source,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseOperatorRequests"), [
          @bridge.call(
            @bridge.call(v_source, "map", [
              @bridge.get(@bridge.global("JSON"), "stringify"),
            ]),
            "join",
            [@bridge.value("\n")],
          ),
        ]),
        v_source,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseWatcherRecords"), [
          @bridge.value(""),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseOperatorRequests"), [
          @bridge.value("not-json"),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
