///|
/// scripts/test-wlxk-browser-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.method_if(
            @bridge.get(@bridge.global("window"), "__fcv"),
            "probe",
            [],
          ),
          "kids",
        ),
        @bridge.value(0),
        ">",
      ),
    )
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
    @bridge.alternative(
      @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.get(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("#netAuth"),
              ]),
              "style",
            ),
            "display",
          ),
          @bridge.value("block"),
        ),
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(
                @bridge.call(@bridge.global("document"), "querySelector", [
                  @bridge.value("#netUser"),
                ]),
                "style",
              ),
              "display",
            ),
            @bridge.value("block"),
          ),
        )
      },
    )
  })
  let v_probe2 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(@bridge.get(@bridge.global("__fcv"), "player"), "state"),
        @bridge.value("heli"),
      ),
    )
  })
  let v_probe3 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(@bridge.get(@bridge.global("__fcv"), "player"), "state"),
        @bridge.value("walk"),
      ),
    )
  })
  let v_probe4 : @bridge.V = @bridge.value(() => {
    @bridge.object([
      ("p", @bridge.call(@bridge.global("__fcv"), "probe", [])),
      (
        "msg",
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("#netMsg"),
          ]),
          "textContent",
        ),
      ),
      (
        "toast",
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("#toast"),
          ]),
          "textContent",
        ),
      ),
    ])
  })
  let v_probe5 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value("#netCount"),
            ]),
            "textContent",
          ),
        ]),
        @bridge.value(1),
        ">=",
      ),
    )
  })
  let v_probe6 : @bridge.V = @bridge.value(() => {
    @bridge.object([
      (
        "msg",
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("#netMsg"),
          ]),
          "textContent",
        ),
      ),
      (
        "status",
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("#netStatus"),
          ]),
          "textContent",
        ),
      ),
    ])
  })
  let v_probe7 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("__fcv"), "probe", [])
  })
  let v_probe8 : @bridge.V = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.global("fetch"), [
              @bridge.value("/wlxk/api/session"),
            ]),
          ),
          "json",
          [],
        ),
      )
    })
  })
  let v_probe9 : @bridge.V = @bridge.value(() => {
    @bridge.object([
      (
        "message",
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("#netMsg"),
          ]),
          "textContent",
        ),
      ),
      (
        "status",
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("#netStatus"),
          ]),
          "textContent",
        ),
      ),
    ])
  })
  let v_probe10 : @bridge.V = @bridge.value(() => {
    @bridge.get(@bridge.get(@bridge.global("__fcv"), "cars"), "length")
  })
  let v_probe11 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      !@bridge.truth(
        @bridge.call(
          @bridge.call(@bridge.global("performance"), "getEntriesByType", [
            @bridge.value("resource"),
          ]),
          "some",
          [
            @bridge.value((v_r : @bridge.V) => {
              @bridge.call(@bridge.get(v_r, "name"), "endsWith", [
                @bridge.value("/wlxk.html"),
              ])
            }),
          ],
        ),
      ),
    )
  })
  let v_probe12 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "scrollWidth",
        ),
        @bridge.global("innerWidth"),
        ">",
      ),
    )
  })
  let v_probe13 : @bridge.V = @bridge.value((v_e : @bridge.V) => {
    let v_r : @bridge.V = @bridge.call(v_e, "getBoundingClientRect", [])
    return @bridge.alternative(
      @bridge.value(
        @bridge.compare(@bridge.get(v_r, "left"), @bridge.value(0), "<"),
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_r, "right"),
            @bridge.global("innerWidth"),
            ">",
          ),
        )
      },
    )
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
    ("probe9", v_probe9),
    ("probe10", v_probe10),
    ("probe11", v_probe11),
    ("probe12", v_probe12),
    ("probe13", v_probe13),
  ])
}
