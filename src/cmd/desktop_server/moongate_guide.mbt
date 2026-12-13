///|
fn moongate_guide_route(status : Json) -> (String, String)? {
  guard status
    is {
      "contract": "moon.suite.status.v2",
      "service": "moongate",
      "ready": true,
      "manifest": {
        "contract": "moon.suite.service.v1",
        "service": "moongate",
        "baseUrl": String(base),
        "defaultModel": String(model),
        ..
      },
      ..
    } &&
    moonclaw_guide_safe_gateway_url(base) &&
    !model.trim().is_empty() else {
    return None
  }
  Some((base.trim().trim(chars="/").to_owned(), model))
}

///|
fn moongate_guide_reply(text : String) -> String? {
  let reply = StringBuilder()
  let mut finished = false
  for line in text.split("\n") {
    guard line.trim().strip_prefix("data:") is Some(data) else { continue }
    let data = data.trim().to_owned()
    if data == "[DONE]" {
      break
    }
    let chunk = @json.parse(data) catch { _ => return None }
    if chunk is { "error": _, .. } {
      return None
    }
    if chunk is { "choices": [Object(choice), ..], .. } {
      if choice.get("delta") is Some({ "content": String(content), .. }) {
        reply.write_string(content)
      }
      if choice.get("finish_reason") is Some(String(reason)) {
        finished = reason == "stop" || reason == "length"
      }
    }
  }
  let reply = reply.to_string().trim().to_owned()
  guard finished && !reply.is_empty() else { return None }
  Some(
    if reply.length() > moonclaw_guide_max_reply_length {
      reply[:moonclaw_guide_max_reply_length].to_owned() + "…"
    } else {
      reply
    },
  )
}

///|
async fn moongate_guide_chat(
  instruction : String,
  question : String,
) -> (Int32, Result[String, String]) noraise {
  let workspace = @storage.moontown_active_workspace_root()
  let status_text = @support.read_text_or_empty(
    workspace + "/.moonsuite/suite-status.json",
  ) catch {
    _ => ""
  }
  let status = @json.parse(status_text) catch { _ => Json::null() }
  guard moongate_guide_route(status) is Some((base, model)) else {
    return (503, Err("MoonGate has no ready model for this workspace."))
  }
  @async.with_timeout(45000, () => {
    let client = @http.Client(base, headers={
      "Content-Type": "application/json",
      "Accept": "text/event-stream",
    })
    defer client.close()
    let request : Json = {
      "model": model,
      "messages": [
        { "role": "system", "content": instruction },
        { "role": "user", "content": question },
      ],
      "stream": true,
    }
    let response = client.post(
      "/openclaw/v1/chat/completions",
      request.stringify(),
    )
    if response.code != 200 {
      return (
        502,
        Err("MoonGate rejected the guide request (HTTP \{response.code})."),
      )
    }
    guard bounded_identity_text(client, 262144) is Some(text) &&
      moongate_guide_reply(text) is Some(reply) else {
      return (502, Err("MoonGate did not return a complete guide reply."))
    }
    (200, Ok(reply))
  }) catch {
    _ => (503, Err("MoonGate is unavailable or the guide request timed out."))
  }
}
