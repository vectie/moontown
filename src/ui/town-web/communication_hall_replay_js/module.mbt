///|
/// src/ui/rabbita-town/communication-hall-replay.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let mut v_participants : @bridge.V = @bridge.missing
  let mut v_replay_frames : @bridge.V = @bridge.missing
  let mut v_assign_desks : @bridge.V = @bridge.missing
  // concurrent dialogue possible without casting a person at two tables.
  v_replay_frames = @bridge.value((v_events : @bridge.V) => {
    let v_queues : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for item_296 in @bridge.entries(v_events) {
      let v_event : @bridge.V = item_296
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_queues, "has", [@bridge.get(v_event, "table_id")]),
            ),
          ),
        ) {
        @bridge.call(v_queues, "set", [
          @bridge.get(v_event, "table_id"),
          @bridge.object([
            ("events", @bridge.list([])),
            ("next", @bridge.value(0)),
          ]),
        ])
        |> ignore
      }
      @bridge.call(
        @bridge.get(
          @bridge.call(v_queues, "get", [@bridge.get(v_event, "table_id")]),
          "events",
        ),
        "push",
        [v_event],
      )
      |> ignore
    }
    let v_frames : @bridge.V = @bridge.list([])
    while @bridge.truth(@bridge.get(v_queues, "size")) {
      let v_ready : @bridge.V = @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_queues, "values", []),
            ]),
          ]),
        ),
        "sort",
        [
          @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
            @bridge.value(
              @bridge.number(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_a, "events"),
                    @bridge.text(@bridge.get(v_a, "next")),
                  ),
                  "seq",
                ),
              ) -
              @bridge.number(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_b, "events"),
                    @bridge.text(@bridge.get(v_b, "next")),
                  ),
                  "seq",
                ),
              ),
            )
          }),
        ],
      )
      let v_first : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.get(v_ready, @bridge.text(@bridge.value(0))),
          "events",
        ),
        @bridge.text(
          @bridge.get(
            @bridge.get(v_ready, @bridge.text(@bridge.value(0))),
            "next",
          ),
        ),
      )
      let v_occupied : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
      let v_frame : @bridge.V = @bridge.list([])
      for item_724 in @bridge.entries(v_ready) {
        let v_queue : @bridge.V = item_724
        let v_event : @bridge.V = @bridge.get(
          @bridge.get(v_queue, "events"),
          @bridge.text(@bridge.get(v_queue, "next")),
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_event, "seq"),
                  @bridge.add(@bridge.get(v_first, "seq"), @bridge.value(64)),
                  ">",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_frame, "length"),
                    @bridge.value(3),
                  ),
                )
              },
            ),
          ) {
          break
        }
        let v_cast : @bridge.V = @bridge.invoke(v_participants, [v_event])
        if @bridge.truth(
            @bridge.call(v_cast, "some", [
              @bridge.value((v_actor : @bridge.V) => {
                @bridge.call(v_occupied, "has", [v_actor])
              }),
            ]),
          ) {
          continue
        }
        @bridge.call(v_cast, "forEach", [
          @bridge.value((v_actor : @bridge.V) => {
            @bridge.call(v_occupied, "add", [v_actor])
          }),
        ])
        |> ignore
        @bridge.call(v_frame, "push", [v_event]) |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.put(
                  v_queue,
                  "next",
                  @bridge.add(@bridge.get(v_queue, "next"), @bridge.value(1)),
                ),
                @bridge.get(@bridge.get(v_queue, "events"), "length"),
              ),
            ),
          ) {
          @bridge.call(v_queues, "delete", [@bridge.get(v_event, "table_id")])
          |> ignore
        }
      }
      @bridge.call(v_frames, "push", [v_frame]) |> ignore
    }
    return v_frames
  })
  v_assign_desks = @bridge.value((
    v_previous : @bridge.V,
    v_active : @bridge.V,
    v_ranked : @bridge.V,
    v_limit : @bridge.V,
  ) => {
    let v_seats : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", v_limit)]),
      @bridge.value((_v__ : @bridge.V, v_slot : @bridge.V) => {
        @bridge.get(v_previous, @bridge.text(v_slot))
      }),
    ])
    let v_required : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      v_active,
    ])
    for item_1352 in @bridge.entries(v_active) {
      let v_id : @bridge.V = item_1352
      if @bridge.truth(@bridge.call(v_seats, "includes", [v_id])) {
        continue
      }
      let v_free : @bridge.V = @bridge.call(v_seats, "indexOf", [
        @bridge.missing,
      ])
      let v_slot : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.compare(v_free, @bridge.value(0), ">=")),
        ) {
        v_free
      } else {
        @bridge.call(v_seats, "findIndex", [
          @bridge.value((v_current : @bridge.V) => {
            @bridge.value(
              !@bridge.truth(@bridge.call(v_required, "has", [v_current])),
            )
          }),
        ])
      }
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_slot, @bridge.value(0), ">=")),
        ) {
        @bridge.put(v_seats, @bridge.text(v_slot), v_id) |> ignore
      }
    }
    {
      let mut v_slot : @bridge.V = @bridge.value(0)
      let mut first_1591 = true
      while true {
        if first_1591 {
          first_1591 = false
        } else {
          ({
            let prior = v_slot
            ({
              v_slot = @bridge.add(v_slot, @bridge.value(1))
              v_slot
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(v_slot, @bridge.get(v_seats, "length"), "<"),
            ),
          ) {
          break
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.get(v_seats, @bridge.text(v_slot))),
            ),
          ) {
          @bridge.put(
            v_seats,
            @bridge.text(v_slot),
            @bridge.call(v_ranked, "find", [
              @bridge.value((v_id : @bridge.V) => {
                @bridge.value(
                  !@bridge.truth(@bridge.call(v_seats, "includes", [v_id])),
                )
              }),
            ]),
          )
          |> ignore
        }
      }
    }
    return v_seats
  })
  v_participants = @bridge.value((v_event : @bridge.V) => {
    @bridge.list(
      @bridge.spread([
        @bridge.list([@bridge.get(v_event, "sender")]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.get(v_event, "recipients"),
        ]),
      ]),
    )
  })
  @bridge.object([
    ("participants", v_participants),
    ("replayFrames", v_replay_frames),
    ("assignDesks", v_assign_desks),
  ])
}
