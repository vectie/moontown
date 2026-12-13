///|
/// scripts/check-coffee-quality-flow-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value((v_node : @bridge.V) => {
    @bridge.call(v_node, "scrollIntoView", [
      @bridge.object([
        ("block", @bridge.value("start")),
        ("behavior", @bridge.value("instant")),
      ]),
    ])
  })
  let v_probe1 : @bridge.V = @bridge.value((v_selector : @bridge.V) => {
    @bridge.call(
      @bridge.call(
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.alternative(v_selector, () => @bridge.value("body")),
            ]),
            "querySelectorAll",
            [@bridge.value("img")],
          ),
        ]),
        "filter",
        [
          @bridge.value((v_img : @bridge.V) => {
            let v_r : @bridge.V = @bridge.call(v_img, "getBoundingClientRect", [])
            return @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(@bridge.call(v_img, "checkVisibility", []), () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_r, "width"),
                        @bridge.value(0),
                        ">",
                      ),
                    )
                  }),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_r, "height"),
                        @bridge.value(0),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_r, "bottom"),
                      @bridge.value(0),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_r, "top"),
                    @bridge.global("innerHeight"),
                    "<",
                  ),
                )
              },
            )
          }),
        ],
      ),
      "every",
      [
        @bridge.value((v_img : @bridge.V) => {
          @bridge.and_then(@bridge.get(v_img, "complete"), () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_img, "naturalWidth"),
                @bridge.value(0),
                ">",
              ),
            )
          })
        }),
      ],
    )
  })
  let v_probe2 : @bridge.V = @bridge.value(() => {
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
  let v_probe3 : @bridge.V = @bridge.value((v_node : @bridge.V) => {
    @bridge.get(v_node, "open")
  })
  let v_probe4 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      !@bridge.truth(
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("#choose"),
          ]),
          "disabled",
        ),
      ),
    )
  })
  let v_probe5 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelectorAll", [
            @bridge.value("[data-review-entry]"),
          ]),
          "length",
        ),
        @bridge.value(2),
      ),
    )
  })
  let v_probe6 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelectorAll", [
            @bridge.value(".carousel-cycle:not([data-clone]) .slide"),
          ]),
          "length",
        ),
        @bridge.value(24),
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
    ("probe6", v_probe6),
  ])
}
