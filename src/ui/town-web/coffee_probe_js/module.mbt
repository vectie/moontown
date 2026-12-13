///|
/// src/ui/town-web/pages/coffee-probe.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(
    @bridge.value(() => {
      let v_check : Ref[@bridge.V] = Ref(@bridge.missing)
      let mut v_attempts : @bridge.V = @bridge.value(0)
      v_check.val = @bridge.value(() => {
        let v_image : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("#hero-art")],
        )
        let v_track : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("#track")],
        )
        let v_stage : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value(".display")],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_image, "complete")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_image, "naturalWidth")),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_track, "firstElementChild")),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.get(v_stage, "dataset"), "paused"),
                  ),
                )
              },
            ),
          ) {
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  {
                    v_attempts = @bridge.add(v_attempts, @bridge.value(1))
                    v_attempts
                  },
                  @bridge.value(100),
                  "<",
                ),
              ),
            ) {
            @bridge.invoke(@bridge.global("setTimeout"), [
              v_check.val,
              @bridge.value(200),
            ])
            |> ignore
          }
          return @bridge.missing
        }
        let v_before : @bridge.V = @bridge.get(
          @bridge.call(v_track, "getBoundingClientRect", []),
          "left",
        )
        @bridge.invoke(@bridge.global("setTimeout"), [
          @bridge.value(() => {
            @bridge.promise(() => {
              let v_after : @bridge.V = @bridge.get(
                @bridge.checked_call(v_track, "getBoundingClientRect", []),
                "left",
              )
              let v_state : @bridge.V = @bridge.object([
                (
                  "viewport",
                  @bridge.list([
                    @bridge.global("innerWidth"),
                    @bridge.global("innerHeight"),
                  ]),
                ),
                (
                  "cover",
                  @bridge.list([
                    @bridge.get(v_image, "naturalWidth"),
                    @bridge.get(v_image, "naturalHeight"),
                  ]),
                ),
                ("source", @bridge.get(v_image, "currentSrc")),
                ("before", v_before),
                ("after", v_after),
                (
                  "moved",
                  @bridge.value(
                    @bridge.number(v_before) - @bridge.number(v_after),
                  ),
                ),
                (
                  "paused",
                  @bridge.get(@bridge.get(v_stage, "dataset"), "paused"),
                ),
                (
                  "reason",
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_stage, "dataset"), "pauseReason"),
                    () => @bridge.value(""),
                  ),
                ),
                (
                  "playState",
                  @bridge.get(
                    @bridge.checked_invoke(@bridge.global("getComputedStyle"), [
                      v_track,
                    ]),
                    "animationPlayState",
                  ),
                ),
                (
                  "nativeBridge",
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.kind(
                          @bridge.get(
                            @bridge.get(@bridge.global("window"), "lepusa"),
                            "invoke",
                          ),
                        ),
                      ),
                      @bridge.value("function"),
                    ),
                  ),
                ),
                (
                  "reduced",
                  @bridge.get(
                    @bridge.checked_invoke(@bridge.global("matchMedia"), [
                      @bridge.value("(prefers-reduced-motion:reduce)"),
                    ]),
                    "matches",
                  ),
                ),
                (
                  "cursorHidden",
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.global("document"),
                          "documentElement",
                        ),
                        "dataset",
                      ),
                      "cursorHidden",
                    ),
                    () => @bridge.value(""),
                  ),
                ),
                (
                  "cursor",
                  @bridge.get(
                    @bridge.checked_invoke(@bridge.global("getComputedStyle"), [
                      @bridge.checked_call(
                        @bridge.global("document"),
                        "querySelector",
                        [@bridge.value(".slide")],
                      ),
                    ]),
                    "cursor",
                  ),
                ),
                (
                  "stylesheet",
                  @bridge.checked_call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.checked_call(
                            @bridge.global("document"),
                            "querySelectorAll",
                            [@bridge.value("link[rel=stylesheet]")],
                          ),
                        ]),
                      ]),
                    ),
                    "map",
                    [
                      @bridge.value((v_link : @bridge.V) => {
                        @bridge.get(v_link, "href")
                      }),
                    ],
                  ),
                ),
                (
                  "revision",
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.list(
                          @bridge.spread([
                            @bridge.call(@bridge.global("Array"), "from", [
                              @bridge.get(@bridge.global("document"), "scripts"),
                            ]),
                          ]),
                        ),
                        "find",
                        [
                          @bridge.value((v_script : @bridge.V) => {
                            @bridge.call(
                              @bridge.get(v_script, "src"),
                              "includes",
                              [@bridge.value("display-week04-")],
                            )
                          }),
                        ],
                      ),
                      "src",
                    ),
                    () => @bridge.value(""),
                  ),
                ),
              ])
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.get(@bridge.global("window"), "lepusa"),
                  "invoke",
                  [
                    @bridge.value("window.setTitle"),
                    @bridge.object([
                      ("windowLabel", @bridge.value("main")),
                      (
                        "title",
                        @bridge.add(
                          @bridge.value("DISPLAY_QA:"),
                          @bridge.checked_call(
                            @bridge.global("JSON"),
                            "stringify",
                            [v_state],
                          ),
                        ),
                      ),
                    ]),
                  ],
                ),
              )
              |> ignore
              @bridge.missing
            })
          }),
          @bridge.value(1600),
        ])
        |> ignore
        @bridge.missing
      })
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.global("document"), "readyState"),
              @bridge.value("loading"),
            ),
          ),
        ) {
        @bridge.call(@bridge.global("document"), "addEventListener", [
          @bridge.value("DOMContentLoaded"),
          @bridge.value(() => {
            @bridge.invoke(@bridge.global("setTimeout"), [
              v_check.val,
              @bridge.value(1500),
            ])
          }),
          @bridge.object([("once", @bridge.value(true))]),
        ])
        |> ignore
      } else {
        @bridge.invoke(@bridge.global("setTimeout"), [
          v_check.val,
          @bridge.value(1500),
        ])
        |> ignore
      }
      @bridge.missing
    }),
    [],
  )
  |> ignore
  @bridge.object([])
}
