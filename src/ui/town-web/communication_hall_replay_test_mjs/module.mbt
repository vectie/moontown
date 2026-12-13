///|
/// src/ui/rabbita-town/communication-hall-replay.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "hall replay groups independent conversations while retaining every table queue",
    ),
    @bridge.value(() => {
      let v_messages : @bridge.V = @bridge.list([
        @bridge.object([
          ("seq", @bridge.value(1)),
          ("table_id", @bridge.value("first")),
          ("sender", @bridge.value("visitor")),
          ("recipients", @bridge.list([@bridge.value("host-a")])),
        ]),
        @bridge.object([
          ("seq", @bridge.value(2)),
          ("table_id", @bridge.value("second")),
          ("sender", @bridge.value("visitor")),
          ("recipients", @bridge.list([@bridge.value("host-b")])),
        ]),
        @bridge.object([
          ("seq", @bridge.value(3)),
          ("table_id", @bridge.value("third")),
          ("sender", @bridge.value("guest")),
          ("recipients", @bridge.list([@bridge.value("host-c")])),
        ]),
        @bridge.object([
          ("seq", @bridge.value(4)),
          ("table_id", @bridge.value("first")),
          ("sender", @bridge.value("host-a")),
          ("recipients", @bridge.list([@bridge.value("visitor")])),
        ]),
        @bridge.object([
          ("seq", @bridge.value(5)),
          ("table_id", @bridge.value("third")),
          ("sender", @bridge.value("host-c")),
          ("recipients", @bridge.list([@bridge.value("guest")])),
        ]),
        @bridge.object([
          ("seq", @bridge.value(6)),
          ("table_id", @bridge.value("last")),
          ("sender", @bridge.value("host-d")),
          ("recipients", @bridge.list([@bridge.value("host-e")])),
        ]),
      ])
      let v_frames : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "replayFrames"),
        [v_messages],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_frames, "map", [
          @bridge.value((v_frame : @bridge.V) => {
            @bridge.call(v_frame, "map", [
              @bridge.value((v_event : @bridge.V) => @bridge.get(v_event, "seq")),
            ])
          }),
        ]),
        @bridge.list([
          @bridge.list([@bridge.value(1), @bridge.value(3), @bridge.value(6)]),
          @bridge.list([@bridge.value(2), @bridge.value(5)]),
          @bridge.list([@bridge.value(4)]),
        ]),
      ])
      |> ignore
      for item_887 in @bridge.entries(v_frames) {
        let v_frame : @bridge.V = item_887
        let v_participants_in_frame : @bridge.V = @bridge.call(
          v_frame,
          "flatMap",
          [@bridge.get(bindings, "participants")],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.construct(@bridge.global("Set"), [v_participants_in_frame]),
            "size",
          ),
          @bridge.get(v_participants_in_frame, "length"),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("assigned desks keep their current slots across frames"),
    @bridge.value(() => {
      let v_first : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "assignDesks"),
        [
          @bridge.list([]),
          @bridge.list([@bridge.value("a"), @bridge.value("b")]),
          @bridge.list([
            @bridge.value("a"),
            @bridge.value("b"),
            @bridge.value("c"),
          ]),
          @bridge.value(3),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_first,
        @bridge.list([
          @bridge.value("a"),
          @bridge.value("b"),
          @bridge.value("c"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "assignDesks"), [
          v_first,
          @bridge.list([@bridge.value("b"), @bridge.value("d")]),
          @bridge.list([
            @bridge.value("a"),
            @bridge.value("b"),
            @bridge.value("c"),
            @bridge.value("d"),
          ]),
          @bridge.value(3),
        ]),
        @bridge.list([
          @bridge.value("d"),
          @bridge.value("b"),
          @bridge.value("c"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
