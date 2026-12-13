///|
/// src/ui/rabbita-town/coffee-acquisition.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_acquisition_from : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_first_acquisition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_login_contact : Ref[@bridge.V] = Ref(@bridge.missing)
  // Marketing attribution only: never grants roles, quotas or identity assurance.
  v_acquisition_from.val = @bridge.value((v_href : @bridge.V, arg_1 : @bridge.V) => {
    let v_referrer : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("")
    })
    let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [v_href])
    let v_clean : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^[a-zA-Z0-9_./-]{1,128}$"),
              @bridge.value(""),
            ]),
            "test",
            [@bridge.alternative(v_value, () => @bridge.value(""))],
          ),
        ) {
        v_value
      } else {
        @bridge.value("")
      }
    })
    let mut v_referred : @bridge.V = @bridge.value("")
    match
      @bridge.attempt(() => {
        let v_ref : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          v_referrer,
        ])
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_ref, "origin"),
                @bridge.get(v_url, "origin"),
              ),
            ),
          ) {
          ({
            v_referred = @bridge.invoke(v_clean, [
              @bridge.get(v_ref, "hostname"),
            ])
            v_referred
          })
          |> ignore
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    return @bridge.object([
      (
        "source",
        @bridge.alternative(
          @bridge.invoke(v_clean, [
            @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
              @bridge.value("source"),
            ]),
          ]),
          () => {
            if @bridge.truth(v_referred) {
              @bridge.value("external-referral")
            } else {
              @bridge.value("activity-direct")
            }
          },
        ),
      ),
      (
        "campaign",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.invoke(v_clean, [
              @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
                @bridge.value("campaign"),
              ]),
            ]),
            () => {
              @bridge.invoke(v_clean, [
                @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
                  @bridge.value("activity"),
                ]),
              ])
            },
          ),
          () => @bridge.value("banxing-01"),
        ),
      ),
      (
        "entry",
        @bridge.alternative(
          @bridge.alternative(v_referred, () => {
            @bridge.invoke(v_clean, [@bridge.get(v_url, "pathname")])
          }),
          () => @bridge.value("unknown"),
        ),
      ),
    ])
  })
  v_first_acquisition.val = @bridge.value(() => {
    let v_key : @bridge.V = @bridge.value("future_community_acquisition")
    match
      @bridge.attempt(() => {
        let v_raw : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.get(@bridge.global("document"), "cookie"),
            "split",
            [@bridge.value("; ")],
          ),
          "find",
          [
            @bridge.value((v_part : @bridge.V) => {
              @bridge.call(v_part, "startsWith", [
                @bridge.add(v_key, @bridge.value("=")),
              ])
            }),
          ],
        )
        if @bridge.truth(v_raw) {
          let v_saved : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "parse",
            [
              @bridge.invoke(@bridge.global("decodeURIComponent"), [
                @bridge.call(v_raw, "slice", [
                  @bridge.add(@bridge.get(v_key, "length"), @bridge.value(1)),
                ]),
              ]),
            ],
          )
          if @bridge.truth(
              @bridge.and_then(v_saved, () => {
                @bridge.call(
                  @bridge.call(@bridge.global("Object"), "values", [v_saved]),
                  "every",
                  [
                    @bridge.value((v_v : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.value(@bridge.kind(v_v)),
                            @bridge.value("string"),
                          ),
                        ),
                        () => {
                          @bridge.call(
                            @bridge.construct(@bridge.global("RegExp"), [
                              @bridge.value("^[a-zA-Z0-9_./-]{1,128}$"),
                              @bridge.value(""),
                            ]),
                            "test",
                            [v_v],
                          )
                        },
                      )
                    }),
                  ],
                )
              }),
            ) {
            return Some(v_saved)
          }
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    let v_value : @bridge.V = @bridge.invoke(v_acquisition_from.val, [
      @bridge.get(@bridge.global("location"), "href"),
      @bridge.get(@bridge.global("document"), "referrer"),
    ])
    @bridge.put(
      @bridge.global("document"),
      "cookie",
      @bridge.value(
        "" +
        @bridge.text(v_key) +
        "=" +
        @bridge.text(
          @bridge.invoke(@bridge.global("encodeURIComponent"), [
            @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
          ]),
        ) +
        "; Path=/; Max-Age=2592000; SameSite=Lax" +
        @bridge.text(
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.global("location"), "protocol"),
                  @bridge.value("https:"),
                ),
              ),
            ) {
            @bridge.value("; Secure")
          } else {
            @bridge.value("")
          },
        ) +
        "",
      ),
    )
    |> ignore
    return v_value
  })
  v_login_contact.val = @bridge.value((v_value : @bridge.V) => {
    let v_raw : @bridge.V = @bridge.call(v_value, "trim", [])
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^1\\d{10}$"),
            @bridge.value(""),
          ]),
          "test",
          [v_raw],
        ),
      ) {
      return @bridge.object([
        ("phone", @bridge.value("+86" + @bridge.text(v_raw) + "")),
      ])
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^\\+861\\d{10}$"),
            @bridge.value(""),
          ]),
          "test",
          [v_raw],
        ),
      ) {
      return @bridge.object([("phone", v_raw)])
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"),
            @bridge.value(""),
          ]),
          "test",
          [v_raw],
        ),
      ) {
      return @bridge.object([("email", v_raw)])
    }
    return @bridge.throw_error(
      @bridge.construct(@bridge.global("Error"), [
        @bridge.value("请输入手机号或邮箱，二选一即可。"),
      ]),
    )
  })
  @bridge.object([
    ("acquisitionFrom", v_acquisition_from.val),
    ("firstAcquisition", v_first_acquisition.val),
    ("loginContact", v_login_contact.val),
  ])
}
