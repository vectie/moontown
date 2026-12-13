///|
/// Both server-rendered forms use fixed same-origin endpoints. The page
/// selects a flow without passing a URL, role, cookie or bearer token.
fn element(id : String) -> @bridge.V {
  @bridge.call(@bridge.global("document"), "getElementById", [@bridge.value(id)])
}

///|
async fn submit(contest : Bool) -> @bridge.V {
  let button = element("submit")
  let status = element("status")
  let password = element("password")
  @bridge.put(button, "disabled", @bridge.value(true)) |> ignore
  defer @bridge.put(button, "disabled", @bridge.value(false)) |> ignore
  @bridge.put(status, "textContent", @bridge.value("正在登录…")) |> ignore
  let unavailable = "身份服务暂时不可用，请稍后重试。"
  let result = try {
    let response = @bridge.wait(() => {
      let fields = @bridge.object([
        ("username", @bridge.get(element("username"), "value")),
        ("password", @bridge.get(password, "value")),
      ])
      let options = @bridge.object([
        ("method", @bridge.value("POST")),
        (
          "headers",
          @bridge.object([("Content-Type", @bridge.value("application/json"))]),
        ),
        ("body", @bridge.call(@bridge.global("JSON"), "stringify", [fields])),
      ])
      @bridge.invoke(@bridge.global("fetch"), [
        @bridge.value(
          if contest {
            "/auth/hackathon-password"
          } else {
            "/auth/password"
          },
        ),
        options,
      ])
    })
    @bridge.put(password, "value", @bridge.value("")) |> ignore
    if @bridge.truth(@bridge.get(response, "ok")) {
      @bridge.call(@bridge.global("location"), "replace", [
        @bridge.value(if contest { "/contest-express/hackathons" } else { "/" }),
      ])
      |> ignore
      return @bridge.missing
    }
    match @bridge.number(@bridge.get(response, "status")).to_int() {
      401 => "用户名或密码不正确，请重新输入。"
      403 if contest => "账号已验证，但没有有效的参与权限。"
      403 =>
        "账号已验证，但没有有效的平台管理员权限，请联系管理员。"
      _ => unavailable
    }
  } catch {
    _ => unavailable
  }
  @bridge.put(status, "textContent", @bridge.value(result))
}

///|
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let form = element("login")
  let contest = @bridge.truth(
    @bridge.call(form, "hasAttribute", [@bridge.value("data-contest")]),
  )
  @bridge.call(form, "addEventListener", [
    @bridge.value("submit"),
    @bridge.value((event : @bridge.V) => {
      @bridge.call(event, "preventDefault", []) |> ignore
      @bridge.promise(() => submit(contest))
    }),
  ])
  |> ignore
  @bridge.object([])
}
