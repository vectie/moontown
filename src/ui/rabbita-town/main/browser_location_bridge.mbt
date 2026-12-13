///|
fn real_time_label() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.call(
        @bridge.construct(@bridge.global("Date"), []),
        "toLocaleTimeString",
        [
          @bridge.missing,
          @bridge.object([
            ("hour", @bridge.value("2-digit")),
            ("minute", @bridge.value("2-digit")),
            ("second", @bridge.value("2-digit")),
          ]),
        ],
      )
    }),
    [],
  ).cast()
}

///|
fn real_local_hour() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.call(@bridge.construct(@bridge.global("Date"), []), "getHours", [])
    }),
    [],
  ).cast()
}

///|
fn browser_location_available() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "location"),
          "href",
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn current_browser_pathname() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "location"),
          "pathname",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn current_browser_origin() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "location"),
          "origin",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn current_browser_query_param(name : String) -> String {
  @bridge.invoke(
    @bridge.value((v_name : @bridge.V) => {
      match
        @bridge.attempt(() => {
          return Some(
            @bridge.alternative(
              @bridge.call(
                @bridge.get(
                  @bridge.construct(@bridge.global("URL"), [
                    @bridge.alternative(
                      @bridge.get(
                        @bridge.get(@bridge.global("globalThis"), "location"),
                        "href",
                      ),
                      () => @bridge.value("http://local/"),
                    ),
                  ]),
                  "searchParams",
                ),
                "get",
                [v_name],
              ),
              () => @bridge.value(""),
            ),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("")
      }
      @bridge.missing
    }),
    [@bridge.value(name)],
  ).cast()
}

///|
fn replace_browser_query_param(name : String, value : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
        match
          @bridge.attempt(() => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        @bridge.get(@bridge.global("globalThis"), "location"),
                        "href",
                      ),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.get(@bridge.global("globalThis"), "history"),
                          "replaceState",
                        ),
                      ),
                    )
                  },
                ),
              ) {
              return Some(@bridge.missing)
            }
            let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
              @bridge.get(
                @bridge.get(@bridge.global("globalThis"), "location"),
                "href",
              ),
            ])
            if @bridge.truth(v_value) {
              @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
                v_name, v_value,
              ])
              |> ignore
            } else {
              @bridge.call(@bridge.get(v_url, "searchParams"), "delete", [
                v_name,
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.get(
                  @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
                  "writeRoute",
                ),
              ) {
              @bridge.call(
                @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
                "writeRoute",
                [v_url],
              )
              |> ignore
            } else {
              @bridge.call(
                @bridge.get(@bridge.global("globalThis"), "history"),
                "replaceState",
                [
                  @bridge.get(
                    @bridge.get(@bridge.global("globalThis"), "history"),
                    "state",
                  ),
                  @bridge.value(""),
                  v_url,
                ],
              )
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
      [@bridge.value(name), @bridge.value(value)],
    ),
  )
}

///|
fn current_viewport_module_param() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      match
        @bridge.attempt(() => {
          return Some(
            @bridge.alternative(
              @bridge.call(
                @bridge.get(
                  @bridge.construct(@bridge.global("URL"), [
                    @bridge.alternative(
                      @bridge.get(
                        @bridge.get(@bridge.global("globalThis"), "location"),
                        "href",
                      ),
                      () => @bridge.value("http://local/"),
                    ),
                  ]),
                  "searchParams",
                ),
                "get",
                [@bridge.value("module")],
              ),
              () => @bridge.value(""),
            ),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("")
      }
      @bridge.missing
    }),
    [],
  ).cast()
}
