///|
test "independent implementations inherit transport timeouts, ordinary observations retain their budget" {
  fn timed(config : Json) -> Bool {
    guard config
      is {
        "jobs": {
          "profiles": {
            "town_discovery": {
              "steps": [{ "metadata": Object(step), .. }],
              ..
            },
            ..
          },
          ..
        },
        ..
      } else {
      abort("missing step")
    }
    step.contains("timeout_ms")
  }
  assert_false(timed(profile(false, "test", independent=true)))
  assert_true(timed(profile(false, "test")))
}

///|
async test "local requests bind a distinct listener and cannot fall back to Codex" {
  let root = @fs.realpath(@fs.tmpdir(prefix="split-route-"))
  defer @fs.rmdir(root, recursive=true)
  let cloud : Gateway = {
    url: "http://127.0.0.1:15724",
    model: "moongate/gpt-test",
  }
  bind_gateway(cloud, root)
  let endpoint = "http://127.0.0.1:15725"
  validate_local_route(root, "fixture", endpoint)
  let gate = task_gateway(cloud, "fixture", Some(endpoint))
  route(gate, root, "code")
  assert_true(configured_gateway(job_dir(root, "code")) == Some(gate))
  assert_true(configured_gateway(root) == Some(cloud))
  for
    pair in [
      ("fixture", None),
      ("fixture", Some(cloud.url)),
      ("gpt-test", Some(endpoint)),
      ("fixture", Some("http://127.0.0.1:15725/cloud")),
      ("fixture", Some("https://example.org")),
    ] {
    let rejected = try {
      ignore(task_gateway(cloud, pair.0, pair.1))
      false
    } catch {
      _ => true
    }
    assert_true(rejected)
  }
  // A missing local worker must leave a failed local binding, never reopen
  // the same request against the default endpoint.
  let workspace = root + "/session"
  @fs.mkdir(workspace)
  let packet : Json = {
    "model": "moongate/fixture",
    "action_id": "test",
    "mode": "open",
    "previous": "",
    "prompt": "test",
  }
  let file = workspace + "/packet.json"
  write(file, packet.stringify())
  let failed = try {
    ignore(
      session_reply(
        root,
        root + "/missing",
        workspace,
        file,
        local_gateway=endpoint,
      ),
    )
    false
  } catch {
    _ => true
  }
  assert_true(failed)
  assert_true(configured_gateway(workspace) == Some(gate))
  assert_true(@fs.exists(workspace + "/local-route.json"))
  assert_false(@fs.exists(workspace + "/route.json"))
}
