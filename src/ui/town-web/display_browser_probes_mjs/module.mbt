///|
/// src/ui/coffee-display/display-browser-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    let v_track : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value("#track")],
    )
    return @bridge.object([
      (
        "paused",
        @bridge.get(
          @bridge.get(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value(".display"),
            ]),
            "dataset",
          ),
          "paused",
        ),
      ),
      (
        "x",
        @bridge.get(
          @bridge.construct(@bridge.global("DOMMatrixReadOnly"), [
            @bridge.get(
              @bridge.invoke(@bridge.global("getComputedStyle"), [v_track]),
              "transform",
            ),
          ]),
          "m41",
        ),
      ),
      (
        "playState",
        @bridge.get(
          @bridge.invoke(@bridge.global("getComputedStyle"), [v_track]),
          "animationPlayState",
        ),
      ),
      (
        "reduced",
        @bridge.get(
          @bridge.invoke(@bridge.global("matchMedia"), [
            @bridge.value("(prefers-reduced-motion: reduce)"),
          ]),
          "matches",
        ),
      ),
      (
        "focused",
        @bridge.get(
          @bridge.get(@bridge.global("document"), "activeElement"),
          "className",
        ),
      ),
      (
        "hero",
        @bridge.list([
          @bridge.get(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value("#hero-art"),
            ]),
            "naturalWidth",
          ),
          @bridge.get(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value("#hero-art"),
            ]),
            "naturalHeight",
          ),
        ]),
      ),
      (
        "source",
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("#hero-art"),
          ]),
          "currentSrc",
        ),
      ),
    ])
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
    @bridge.and_then(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value(".carousel-cycle .slide"),
      ]),
      () => {
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("#hero-art"),
          ]),
          "complete",
        )
      },
    )
  })
  let v_probe2 : @bridge.V = @bridge.value((v_nodes : @bridge.V) => {
    @bridge.call(
      @bridge.call(v_nodes, "map", [
        @bridge.value((v_node : @bridge.V) => {
          @bridge.call(v_node, "getBoundingClientRect", [])
        }),
      ]),
      "find",
      [
        @bridge.value((v_rect : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_rect, "left"),
                @bridge.value(250),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_rect, "right"),
                  @bridge.global("innerWidth"),
                  "<",
                ),
              )
            },
          )
        }),
      ],
    )
  })
  let v_probe3 : @bridge.V = @bridge.value(() => {
    @bridge.put(
      @bridge.global("window"),
      "lepusa",
      @bridge.object([
        (
          "invoke",
          @bridge.value(() => @bridge.promise(() => @bridge.object([]))),
        ),
      ]),
    )
    |> ignore
    @bridge.missing
  })
  let v_probe4 : @bridge.V = @bridge.value((v_node : @bridge.V) => {
    @bridge.get(
      @bridge.invoke(@bridge.global("getComputedStyle"), [v_node]),
      "cursor",
    )
  })
  let v_probe5 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "scrollWidth",
        ),
        @bridge.global("innerWidth"),
        "<=",
      ),
    )
  })
  @bridge.object([
    ("probe0", v_probe0),
    ("probe1", v_probe1),
    ("probe2", v_probe2),
    ("probe3", v_probe3),
    ("probe4", v_probe4),
    ("probe5", v_probe5),
  ])
}
