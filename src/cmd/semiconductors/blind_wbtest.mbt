///|
test "discovery is per DOI, case independent and disallows an unobserved route" {
  fn sample(id : String, title : String) -> Json {
    { "id": id, "title": title, "published": 2006, "deposited": 2006 }
  }
  let a = sample("a", "Red process, RED process for process")
  let b = sample("b", "Red-process and blue process")
  let ranked = census([a, a, b], 2006, "process")
  assert_eq(ranked.length(), 1)
  assert_eq(ranked[0].term, "red")
  assert_eq(ranked[0].count, 2)
  assert_eq(select_terms({ "terms": ["red"] }, ranked), ["red"])
  try select_terms({ "terms": ["green"] }, ranked) catch {
    _ => ()
  } noraise {
    _ => fail("Unobserved term")
  }
}

///|
test "no future hit, later registration or reference outside the packet" {
  for x in [(2007, 2006), (2006, 2007), (2006, 0)] {
    let row : Json = {
      "id": "a",
      "title": "alpha process",
      "published": x.0,
      "deposited": x.1,
    }
    try census([row], 2006, "process") catch {
      _ => continue
    } noraise {
      _ => fail("Invalid metadata admitted")
    }
  }
  try
    visible_passages([{ "year": 2007, "text": "next", "id": "one" }], 2006)
  catch {
    _ => ()
  } noraise {
    _ => fail("Future material")
  }
  let wrong : Json = {
    "next": "alpha",
    "basis": [1],
    "current": "",
    "stage": "",
    "reason": "",
    "unknown": "",
    "actors": [{ "refs": [2] }],
    "conditions": [],
  }
  try validate_verdict(wrong, ["alpha"], 1) catch {
    _ => ()
  } noraise {
    _ => fail("Nonexistent source")
  }
}

///|
test "the independent reader gets the same paragraphs and must name a cited actor" {
  let items : Array[Json] = [
    { "year": 2012, "id": "XX-2011-p2", "text": "Example supplies the tool." },
  ]
  let refs = ToJson::to_json(visible_passages(items, 2012))
  assert_true(named_actor({ "name": "XX", "role": "vendor", "ref": 1 }, items))
  assert_true(
    named_actor({ "name": "Example", "role": "vendor", "ref": 1 }, items),
  )
  assert_false(
    named_actor({ "name": "Other", "role": "vendor", "ref": 1 }, items),
  )
  assert_false(named_actor({ "name": "XX", "role": "vendor", "ref": 2 }, items))
  let new_items : Array[Json] = [
    { "year": 2012, "id": "XX-2011-p2", "text": "Changed" },
  ]
  try review_packet(new_items, refs, 2012, "tool") catch {
    _ => ()
  } noraise {
    _ => fail("New material in the review")
  }
}
