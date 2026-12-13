///|
/// src/ui/rabbita-town/coffee-acquisition.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "phone and email are alternative login contacts; passwords have no contact conversion",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "loginContact"), [
          @bridge.value("13800138000"),
        ]),
        @bridge.object([("phone", @bridge.value("+8613800138000"))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "loginContact"), [
          @bridge.value("+8613800138000"),
        ]),
        @bridge.object([("phone", @bridge.value("+8613800138000"))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "loginContact"), [
          @bridge.value(" a@example.test "),
        ]),
        @bridge.object([("email", @bridge.value("a@example.test"))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "loginContact"), [
            @bridge.value("13800138000@example"),
          ])
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "first acquisition survives a later direct visit without touching draft storage",
    ),
    @bridge.value(() => {
      let v_previous_document : @bridge.V = @bridge.call(
        @bridge.global("Object"),
        "getOwnPropertyDescriptor",
        [@bridge.global("globalThis"), @bridge.value("document")],
      )
      let v_previous_location : @bridge.V = @bridge.call(
        @bridge.global("Object"),
        "getOwnPropertyDescriptor",
        [@bridge.global("globalThis"), @bridge.value("location")],
      )
      let mut v_cookie : @bridge.V = @bridge.value("")
      {
        let outcome = @bridge.attempt(() => {
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            @bridge.value("document"),
            @bridge.object([
              ("configurable", @bridge.value(true)),
              (
                "value",
                {
                  let object_900 = @bridge.object([])
                  @bridge.put(object_900, "referrer", @bridge.value(""))
                  |> ignore
                  @bridge.call(@bridge.global("Object"), "defineProperty", [
                    object_900,
                    @bridge.value("cookie"),
                    @bridge.object([
                      ("get", @bridge.value(() => { return v_cookie })),
                      ("configurable", @bridge.value(true)),
                      ("enumerable", @bridge.value(true)),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.global("Object"), "defineProperty", [
                    object_900,
                    @bridge.value("cookie"),
                    @bridge.object([
                      (
                        "set",
                        @bridge.value((v_value : @bridge.V) => {
                          ({
                            v_cookie = @bridge.get(
                              @bridge.call(v_value, "split", [
                                @bridge.value(";"),
                              ]),
                              @bridge.text(@bridge.value(0)),
                            )
                            v_cookie
                          })
                          |> ignore
                          @bridge.missing
                        }),
                      ),
                      ("configurable", @bridge.value(true)),
                      ("enumerable", @bridge.value(true)),
                    ]),
                  ])
                  |> ignore
                  object_900
                },
              ),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            @bridge.value("location"),
            @bridge.object([
              ("configurable", @bridge.value(true)),
              (
                "value",
                @bridge.object([
                  (
                    "href",
                    @bridge.value(
                      "https://example.test/moontown/coffee-contest.html?source=display-qr&campaign=banxing-01",
                    ),
                  ),
                  ("protocol", @bridge.value("https:")),
                ]),
              ),
            ]),
          ])
          |> ignore
          let v_first : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "firstAcquisition"),
            [],
          )
          @bridge.put(
            @bridge.global("location"),
            "href",
            @bridge.value("https://example.test/moontown/coffee-contest.html"),
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.invoke(@bridge.get(bindings, "firstAcquisition"), []),
            v_first,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_first, "source"),
            @bridge.value("display-qr"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_first, "campaign"),
            @bridge.value("banxing-01"),
          ])
          |> ignore
          None
        })
        if @bridge.truth(v_previous_document) {
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            @bridge.value("document"),
            v_previous_document,
          ])
          |> ignore
        } else {
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
        }
        if @bridge.truth(v_previous_location) {
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            @bridge.value("location"),
            v_previous_location,
          ])
          |> ignore
        } else {
          @bridge.remove(@bridge.global("globalThis"), "location") |> ignore
        }
        match outcome {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => return @bridge.throw_error(failure)
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "campaign source distinguishes QR, direct activity and external referrals without retaining referrer paths",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "acquisitionFrom"), [
            @bridge.value(
              "https://example.test/moontown/coffee-contest.html?source=display-qr&campaign=banxing-01",
            ),
          ]),
          "source",
        ),
        @bridge.value("display-qr"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "acquisitionFrom"), [
            @bridge.value("https://example.test/moontown/coffee-contest.html"),
          ]),
          "source",
        ),
        @bridge.value("activity-direct"),
      ])
      |> ignore
      let v_ref : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "acquisitionFrom"),
        [
          @bridge.value("https://example.test/moontown/coffee-contest.html"),
          @bridge.value("https://other.test/private?email=private"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_ref, "entry"),
        @bridge.value("other.test"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_ref]),
              "includes",
              [@bridge.value("private")],
            ),
          ),
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
