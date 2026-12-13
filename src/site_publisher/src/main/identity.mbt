///|
fn cookie_value(header : String, key : String) -> String? {
  let prefix = key + "="
  let matches = header
    .split(";")
    .filter_map(part => part.trim().strip_prefix(prefix).map(v => v.to_owned()))
    .to_array()
  match matches {
    [value] if !value.is_empty() => Some(value)
    _ => None
  }
}

///|
async fn State::owner(self : State, request : @http.Request) -> String {
  let header = request.headers.get("cookie").unwrap_or("")
  guard header.length() <= 16384 else { raise Failure("sign_in") }
  let keys = [
    "__Host-lunanexa_enterprise_oidc", "__Host-lunanexa_enterprise_oidc_8443", "lunanexa_http_enterprise_oidc",
    "lunanexa_http_enterprise_oidc_8443",
  ]
  let selected = keys
    .iter()
    .filter_map(key => cookie_value(header, key).map(value => key + "=" + value))
    .collect()
  guard !selected.is_empty() else { raise Failure("sign_in") }
  let (reply, body) = @async.with_timeout(4000, () => {
    @http.get(self.identity_url, headers={ "cookie": selected.join("; ") })
  })
  guard reply.code == 200 else { raise Failure("account_unavailable") }
  match body.json() {
    { "state": "bound", "account": { "user_id": String(id), .. }, .. } if !id.is_empty() =>
      digest(@utf8.encode(id))
    { "state": "sign-in-required", .. } => raise Failure("sign_in")
    _ => raise Failure("account_unavailable")
  }
}
