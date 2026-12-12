///|
async fn venue_fixture(
  root : String,
  template : String,
  actor : String,
  intent : String,
) -> String {
  let saved = execute(
    "save-application",
    proposal(intent~),
    1000UL,
    Some(actor),
    false,
    root,
    template,
  )
  let id = text(saved, "application_id", 64)
  ignore(
    execute(
      "submit-application",
      { "application_id": id, "expected_revision": 1 },
      1000UL,
      Some(actor),
      false,
      root,
      template,
    ),
  )
  ignore(
    execute(
      "review-application",
      approval(id, total=4, cash=150),
      1000UL,
      Some("council"),
      true,
      root,
      template,
    ),
  )
  ignore(
    execute(
      "create-activity",
      workbook(id, intent~, quota=4),
      1000UL,
      Some(actor),
      false,
      root,
      template,
    ),
  )
  assert_true(process_next(root, template, 1000UL, fixture_prepare))
  id
}

///|
async test "a printed address follows explicit same-owner renewal, never transfers a grant" {
  let (root, template) = fixture_root()
  defer @fs.rmdir(root, recursive=true)
  let first = venue_fixture(root, template, "alice", "first-plan")
  let second = venue_fixture(root, template, "alice", "second-plan")
  let other = venue_fixture(root, template, "bob", "other-plan")
  let created = execute(
    "bind-venue",
    { "application_id": first, "name": "一层" },
    1200UL,
    Some("alice"),
    false,
    root,
    template,
  )
  guard created
    is { "venues": [{ "id": String(id), "revision": Number(1, ..), .. }], .. } else {
    fail("owner address")
  }
  let state = read_registry(root)
  let transfer : Json = {
    "venue_id": id,
    "expected_revision": 1,
    "application_id": second,
  }
  let attack : Json = {
    "venue_id": id,
    "expected_revision": 1,
    "application_id": other,
  }
  for actor in ["bob", "alice"] {
    assert_true(
      try {
        ignore(bind_venue(state, attack, actor, 1400UL))
        false
      } catch {
        Denied => true
        _ => false
      },
    )
  }
  ignore(
    execute(
      "bind-venue",
      transfer,
      1500UL,
      Some("alice"),
      false,
      root,
      template,
    ),
  )
  let reopened = read_registry(root)
  assert_eq(reopened.revision, state.revision + 1)
  assert_eq(
    bind_venue(reopened, transfer, "alice", 1600UL).0.revision,
    reopened.revision,
  )
  let stale : Json = {
    "venue_id": id,
    "expected_revision": 1,
    "application_id": first,
  }
  assert_true(
    try {
      ignore(bind_venue(reopened, stale, "alice", 1700UL))
      false
    } catch {
      Conflict(_) => true
      _ => false
    },
  )
  assert_eq(ToJson::to_json(reopened.grants), ToJson::to_json(state.grants))
  assert_eq(venue_projection(reopened, None), [
    { "id": id, "name": "一层", "application_id": second },
  ])
  let revoked = {
    ..reopened,
    activities: reopened.activities.filter(a => a.application_id != second),
  }
  assert_true(venue_projection(revoked, None).is_empty())
  assert_eq(venue_projection(revoked, Some("alice")).length(), 1)
}

///|
test "read pre-venue registry" {
  let old : Registry = @json.from_json({
    "schema": "moontown.activity-program.v1",
    "revision": 0,
    "applications": [],
    "activities": [],
    "audit": [],
    "grants": [],
  })
  assert_true(old.venues is None)
}
