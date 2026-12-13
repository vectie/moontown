///|
/// src/ui/rabbita-town/coffee-auth.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_coffee_auth : Ref[@bridge.V] = Ref(@bridge.missing)
  v_coffee_auth.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_180 : @bridge.V = arg_0
    let v_login_url : @bridge.V = @bridge.get(group_180, "loginUrl")
    let v_on_signed_in : @bridge.V = @bridge.get(group_180, "onSignedIn")
    let v_fit_dialog : @bridge.V = @bridge.get(group_180, "fitDialog")
    let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_prefix : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_registering : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_busy : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_message : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_open : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_post : Ref[@bridge.V] = Ref(@bridge.missing)
    v_message.val = @bridge.value((v_text : @bridge.V, arg_1 : @bridge.V) => {
      let v_error : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(false)
      })
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("auth-notice")]),
        "textContent",
        v_text,
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("auth-notice")]),
          "dataset",
        ),
        "error",
        @bridge.invoke(@bridge.global("String"), [v_error]),
      )
      |> ignore
      @bridge.missing
    })
    v_render.val = @bridge.value(() => {
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("auth-title")]),
        "textContent",
        if @bridge.truth(v_registering.val) {
          @bridge.value("创建账户，继续参与")
        } else {
          @bridge.value("登录，继续参与")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("auth-name-field")]),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("auth-name")]),
        "required",
        @bridge.value(false),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("auth-password-hint")]),
        "hidden",
        @bridge.value(!@bridge.truth(v_registering.val)),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("auth-password")]),
        "autocomplete",
        if @bridge.truth(v_registering.val) {
          @bridge.value("new-password")
        } else {
          @bridge.value("current-password")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("auth-password")]),
        "minLength",
        if @bridge.truth(v_registering.val) {
          @bridge.value(6)
        } else {
          @bridge.value(1)
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("auth-mode")]),
        "textContent",
        if @bridge.truth(v_registering.val) {
          @bridge.value("已有账户？直接登录")
        } else {
          @bridge.value("还没有账户？创建账户")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("auth-submit")]),
        "textContent",
        if @bridge.truth(v_busy.val) {
          @bridge.value("正在连接…")
        } else if @bridge.truth(v_registering.val) {
          @bridge.value("创建账户并继续")
        } else {
          @bridge.value("登录并继续")
        },
      )
      |> ignore
      for
        item_1164 in @bridge.entries(
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("auth-form")]),
            "querySelectorAll",
            [@bridge.value("input,button")],
          ),
        ) {
        let v_control : @bridge.V = item_1164
        @bridge.put(v_control, "disabled", v_busy.val) |> ignore
      }
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("auth-submit")]),
        "setAttribute",
        [
          @bridge.value("aria-busy"),
          @bridge.invoke(@bridge.global("String"), [v_busy.val]),
        ],
      )
      |> ignore
      @bridge.invoke(v_fit_dialog, []) |> ignore
      @bridge.missing
    })
    v_open.val = @bridge.value(() => {
      @bridge.invoke(v_message.val, [@bridge.value("")]) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      @bridge.call(v_dialog.val, "showModal", []) |> ignore
      @bridge.invoke(v_fit_dialog, []) |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("auth-email")]),
        "focus",
        [],
      )
      |> ignore
      @bridge.missing
    })
    v_post.val = @bridge.value((v_route : @bridge.V, v_body : @bridge.V) => {
      @bridge.promise(() => {
        return @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.checked_construct(@bridge.global("URL"), [
            @bridge.value("auth/" + @bridge.text(v_route) + ""),
            v_prefix.val,
          ]),
          @bridge.object([
            ("method", @bridge.value("POST")),
            ("credentials", @bridge.value("same-origin")),
            ("cache", @bridge.value("no-store")),
            ("redirect", @bridge.value("error")),
            (
              "headers",
              @bridge.object([
                ("Accept", @bridge.value("application/json")),
                ("Content-Type", @bridge.value("application/json")),
              ]),
            ),
            (
              "body",
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [v_body]),
            ),
          ]),
        ])
      })
    })
    let v_acquisition : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "firstAcquisition"),
      [],
    )
    v__dollar.val = @bridge.value((v_id : @bridge.V) => {
      @bridge.call(@bridge.global("document"), "getElementById", [v_id])
    })
    v_dialog.val = @bridge.invoke(v__dollar.val, [@bridge.value("auth-dialog")])
    v_prefix.val = @bridge.construct(@bridge.global("URL"), [v_login_url])
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_prefix.val, "origin"),
            @bridge.get(@bridge.global("location"), "origin"),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("登录入口必须与活动同源"),
        ]),
      )
    }
    v_registering.val = @bridge.value(false)
    v_busy.val = @bridge.value(false)
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("auth-mode")]),
      "onclick",
      @bridge.value(() => {
        ({
          v_registering.val = @bridge.value(!@bridge.truth(v_registering.val))
          v_registering.val
        })
        |> ignore
        @bridge.invoke(v_message.val, [@bridge.value("")]) |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("close-auth")]),
      "onclick",
      @bridge.value(() => @bridge.call(v_dialog.val, "close", [])),
    )
    |> ignore
    @bridge.call(v_dialog.val, "addEventListener", [
      @bridge.value("cancel"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(v_busy.val) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_dialog.val, "addEventListener", [
      @bridge.value("close"),
      @bridge.value(() => {
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("auth-password")]),
          "value",
          @bridge.value(""),
        )
        |> ignore
        @bridge.invoke(v_message.val, [@bridge.value("")]) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("auth-form")]),
      "onsubmit",
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(v_busy.val) {
            return @bridge.missing
          }
          let v_entered : @bridge.V = @bridge.checked_call(
            @bridge.get(
              @bridge.checked_invoke(v__dollar.val, [
                @bridge.value("auth-email"),
              ]),
              "value",
            ),
            "trim",
            [],
          )
          let v_password : @bridge.V = @bridge.get(
            @bridge.checked_invoke(v__dollar.val, [
              @bridge.value("auth-password"),
            ]),
            "value",
          )
          let mut v_contact : @bridge.V = @bridge.missing
          match
            @bridge.attempt(() => {
              ({
                v_contact = @bridge.invoke(
                  @bridge.get(bindings, "loginContact"),
                  [v_entered],
                )
                v_contact
              })
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_invoke(v_message.val, [
                @bridge.get(v_error, "message"),
                @bridge.value(true),
              ])
              |> ignore
              return @bridge.missing
            }
          }
          let v_username : @bridge.V = @bridge.alternative(
            @bridge.get(v_contact, "phone"),
            () => @bridge.get(v_contact, "email"),
          )
          ({
            v_busy.val = @bridge.value(true)
            v_busy.val
          })
          |> ignore
          @bridge.checked_invoke(v_message.val, [@bridge.value("")]) |> ignore
          @bridge.checked_invoke(v_render.val, []) |> ignore
          {
            defer {
              ({
                v_busy.val = @bridge.value(false)
                v_busy.val
              })
              |> ignore
              @bridge.checked_invoke(v_render.val, []) |> ignore
            }
            match
              @bridge.attempt_async(() => {
                let mut v_response : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_post.val, [
                    if @bridge.truth(v_registering.val) {
                      @bridge.value("register")
                    } else {
                      @bridge.value("password")
                    },
                    if @bridge.truth(v_registering.val) {
                      let object_2575 = @bridge.object([])
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_2575, v_contact,
                      ])
                      |> ignore
                      @bridge.put(
                        object_2575,
                        "display_name",
                        @bridge.alternative(
                          @bridge.checked_call(
                            @bridge.get(
                              @bridge.checked_invoke(v__dollar.val, [
                                @bridge.value("auth-name"),
                              ]),
                              "value",
                            ),
                            "trim",
                            [],
                          ),
                          () => @bridge.value("创作者"),
                        ),
                      )
                      |> ignore
                      @bridge.put(object_2575, "password", v_password) |> ignore
                      @bridge.put(
                        object_2575,
                        "audience",
                        @bridge.value("enterprise"),
                      )
                      |> ignore
                      @bridge.put(object_2575, "acquisition", v_acquisition)
                      |> ignore
                      object_2575
                    } else {
                      @bridge.object([
                        ("username", v_username),
                        ("password", v_password),
                        ("audience", @bridge.value("enterprise")),
                      ])
                    },
                  ]),
                )
                if @bridge.truth(
                    @bridge.and_then(v_registering.val, () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_response, "status"),
                          @bridge.value(503),
                        ),
                      )
                    }),
                  ) {
                  ({
                    v_response = @bridge.resolve(
                      @bridge.checked_invoke(v_post.val, [
                        @bridge.value("password"),
                        @bridge.object([
                          ("username", v_username),
                          ("password", v_password),
                          ("audience", @bridge.value("enterprise")),
                        ]),
                      ]),
                    )
                    v_response
                  })
                  |> ignore
                }
                if @bridge.truth(
                    @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  ) {
                  let v_errors : @bridge.V = @bridge.object([
                    (
                      "400",
                      @bridge.value(
                        "请检查手机号或邮箱，密码至少 6 位。",
                      ),
                    ),
                    (
                      "401",
                      @bridge.value(
                        "账号或密码不正确，请重新输入。",
                      ),
                    ),
                    (
                      "409",
                      @bridge.value(
                        "该账号已注册，请切换到登录。",
                      ),
                    ),
                    ("429", @bridge.value("尝试较多，请稍后再试。")),
                    (
                      "403",
                      @bridge.value(
                        "登录请求未被接受，请刷新页面后重试。",
                      ),
                    ),
                    (
                      "503",
                      if @bridge.truth(v_registering.val) {
                        @bridge.value(
                          "账户可能已创建，请稍后用相同账号和密码登录。",
                        )
                      } else {
                        @bridge.value(
                          "登录服务暂时不可用，请稍后重试。",
                        )
                      },
                    ),
                  ])
                  return Some(
                    @bridge.invalid(
                      @bridge.checked_construct(@bridge.global("Error"), [
                        @bridge.alternative(
                          @bridge.get(
                            v_errors,
                            @bridge.text(@bridge.get(v_response, "status")),
                          ),
                          () => {
                            @bridge.value(
                              "暂时无法登录，请稍后再试。",
                            )
                          },
                        ),
                      ]),
                    ),
                  )
                }
                @bridge.resolve(@bridge.checked_invoke(v_on_signed_in, []))
                |> ignore
                @bridge.checked_call(v_dialog.val, "close", []) |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.checked_invoke(v_message.val, [
                  @bridge.alternative(@bridge.get(v_error, "message"), () => {
                    @bridge.value("网络连接中断，请重试。")
                  }),
                  @bridge.value(true),
                ])
                |> ignore
              }
            }
          }
          @bridge.missing
        })
      }),
    )
    |> ignore
    return @bridge.object([("open", v_open.val)])
  })
  @bridge.object([("coffeeAuth", v_coffee_auth.val)])
}
