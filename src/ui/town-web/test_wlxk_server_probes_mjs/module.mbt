///|
/// scripts/test-wlxk-server-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
    @bridge.promise(() => {
      let group_29 : @bridge.V = arg_0
      let v_path : @bridge.V = @bridge.get(group_29, "path")
      let v_body : @bridge.V = @bridge.get(group_29, "body")
      let v_r : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.add(@bridge.value("/wlxk/api/"), v_path),
          @bridge.object([
            (
              "method",
              if @bridge.truth(v_body) {
                @bridge.value("POST")
              } else {
                @bridge.value("GET")
              },
            ),
            (
              "headers",
              if @bridge.truth(v_body) {
                @bridge.object([
                  ("Content-Type", @bridge.value("application/json")),
                ])
              } else {
                @bridge.missing
              },
            ),
            (
              "body",
              if @bridge.truth(v_body) {
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_body,
                ])
              } else {
                @bridge.missing
              },
            ),
          ]),
        ]),
      )
      return {
        let object_223 = @bridge.object([])
        @bridge.put(object_223, "code", @bridge.get(v_r, "status")) |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [
          object_223,
          @bridge.resolve(@bridge.checked_call(v_r, "json", [])),
        ])
        |> ignore
        object_223
      }
    })
  })
  let v_probe1 : @bridge.V = @bridge.value((v_id : @bridge.V) => {
    @bridge.put(@bridge.global("window"), "messages", @bridge.list([]))
    |> ignore
    @bridge.put(
      @bridge.global("window"),
      "ws",
      @bridge.construct(@bridge.global("WebSocket"), [
        @bridge.add(
          @bridge.add(
            @bridge.call(
              @bridge.get(@bridge.global("location"), "origin"),
              "replace",
              [@bridge.value("http"), @bridge.value("ws")],
            ),
            @bridge.value("/wlxk/ws?session="),
          ),
          v_id,
        ),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.global("ws"),
      "onmessage",
      @bridge.value((v_e : @bridge.V) => {
        @bridge.call(@bridge.global("messages"), "push", [
          @bridge.call(@bridge.global("JSON"), "parse", [
            @bridge.get(v_e, "data"),
          ]),
        ])
      }),
    )
    |> ignore
    @bridge.missing
  })
  let v_probe2 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("messages"), "some", [
      @bridge.value((v_m : @bridge.V) => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_m, "t"), @bridge.value("init")),
        )
      }),
    ])
  })
  let v_probe3 : @bridge.V = @bridge.value((v_id : @bridge.V) => {
    @bridge.call(@bridge.global("messages"), "some", [
      @bridge.value((v_m : @bridge.V) => {
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(@bridge.get(v_m, "t"), @bridge.value("join")),
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(@bridge.get(v_m, "p"), "id"), v_id),
            )
          },
        )
      }),
    ])
  })
  let v_probe4 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("ws"), "send", [
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("t", @bridge.value("pos")),
          ("x", @bridge.value(321)),
          ("z", @bridge.value(654)),
          ("y", @bridge.value(0)),
          ("yaw", @bridge.value(1)),
          ("st", @bridge.value("walk")),
          ("id", @bridge.value("forged")),
        ]),
      ]),
    ])
  })
  let v_probe5 : @bridge.V = @bridge.value((v_id : @bridge.V) => {
    @bridge.call(@bridge.global("messages"), "some", [
      @bridge.value((v_m : @bridge.V) => {
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_m, "t"), @bridge.value("pos")),
            ),
            () => @bridge.value(@bridge.equal(@bridge.get(v_m, "id"), v_id)),
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_m, "x"), @bridge.value(321)),
            )
          },
        )
      }),
    ])
  })
  let v_probe6 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("ws"), "send", [
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("t", @bridge.value("save")),
          ("visited", @bridge.list([@bridge.value("ws-place")])),
          ("metGuide", @bridge.value(true)),
        ]),
      ]),
    ])
  })
  let v_probe7 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("messages"), "some", [
      @bridge.value((v_m : @bridge.V) => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_m, "t"), @bridge.value("saved")),
        )
      }),
    ])
  })
  let v_probe8 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("messages"), "some", [
      @bridge.value((v_m : @bridge.V) => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_m, "t"), @bridge.value("kick")),
        )
      }),
    ])
  })
  @bridge.object([
    ("probe0", v_probe0),
    ("probe1", v_probe1),
    ("probe2", v_probe2),
    ("probe3", v_probe3),
    ("probe4", v_probe4),
    ("probe5", v_probe5),
    ("probe6", v_probe6),
    ("probe7", v_probe7),
    ("probe8", v_probe8),
  ])
}
