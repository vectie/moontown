///|
pub let hall_schema : String = "moontown.communication-hall.v1"

///|
#derive(Debug, Eq, ToJson, FromJson)
pub(all) struct HallActor {
  id : String
  name : String
  role : String
  book_id : String
}

///|
#derive(Debug, Eq, ToJson, FromJson)
pub(all) struct HallTable {
  id : String
  title : String
  member_ids : Array[String]
}

///|
#derive(Debug, Eq, ToJson, FromJson)
pub(all) struct HallLink {
  label : String
  href : String
}

///|
#derive(Debug, Eq, ToJson, FromJson)
pub(all) struct HallFact {
  label : String
  value : String
}

///|
#derive(Debug, Eq, ToJson, FromJson)
pub(all) struct HallEvent {
  seq : Int32
  table_id : String
  sender : String
  recipients : Array[String]
  kind : String
  label : String
  summary : String
  facts : Array[HallFact]
  reply_to : Int32
  run_id : String
  evidence : String
}

///|
#derive(Debug, Eq, ToJson, FromJson)
pub(all) struct HallSession {
  schema : String
  building_id : String
  id : String
  title : String
  state : String
  actors : Array[HallActor]
  tables : Array[HallTable]
  outputs : Array[HallLink]
  events : Array[HallEvent]
}

///|
pub fn valid_id(id : String) -> Bool {
  id.length() <= 120 && re"^[a-z0-9]+(-[a-z0-9]+)*$".execute(id) is Some(_)
}

///|
/// Hall evidence and outputs resolve within the same workspace's Book reader.
fn valid_book_link(link : String) -> Bool {
  link.length() <= 640 &&
  link.has_prefix("/book-output/") &&
  !link.contains("..") &&
  re"^/book-output/[a-z0-9\u002d]+/book/[a-zA-Z0-9_/#.\u002d]+$".execute(link)
  is Some(_)
}

///|
fn label_fits(value : String, max : Int32) -> Bool {
  !value.trim().is_empty() && value.length() <= max
}

///|
pub fn validate(session : HallSession) -> Unit raise {
  guard session.schema == hall_schema &&
    valid_id(session.building_id) &&
    valid_id(session.id) &&
    label_fits(session.title, 200) &&
    (session.state == "live" || session.state == "archived") else {
    fail("Invalid communication session header")
  }
  guard session.actors.length() <= 1000 &&
    session.tables.length() <= 1000 &&
    session.events.length() <= 12000 &&
    session.outputs.length() <= 24 else {
    fail("Communication session exceeds the workspace limits")
  }
  let actors : Map[String, Bool] = Map([])
  for actor in session.actors {
    guard valid_id(actor.id) &&
      !actors.contains(actor.id) &&
      label_fits(actor.name, 200) &&
      label_fits(actor.role, 80) &&
      (actor.book_id.is_empty() || valid_id(actor.book_id)) else {
      fail("Invalid or duplicate communication participant: " + actor.id)
    }
    actors[actor.id] = true
  }
  let tables : Map[String, Map[String, Bool]] = Map([])
  for table in session.tables {
    guard valid_id(table.id) &&
      !tables.contains(table.id) &&
      label_fits(table.title, 200) else {
      fail("Invalid or duplicate communication table: " + table.id)
    }
    let members : Map[String, Bool] = Map([])
    for actor_id in table.member_ids {
      guard actors.contains(actor_id) && !members.contains(actor_id) else {
        fail("Invalid or duplicate table member: " + actor_id)
      }
      members[actor_id] = true
    }
    tables[table.id] = members
  }
  for output in session.outputs {
    guard valid_book_link(output.href) && label_fits(output.label, 100) else {
      fail("Invalid communication output")
    }
  }
  for i, event in session.events {
    guard event.seq == i + 1 &&
      tables.get(event.table_id) is Some(members) &&
      members.contains(event.sender) &&
      valid_id(event.kind) &&
      label_fits(event.label, 100) &&
      event.summary.length() <= 4000 &&
      event.facts.length() <= 12 &&
      event.run_id.length() <= 160 &&
      (
        event.evidence.is_empty() ||
        (valid_book_link(event.evidence) && !event.run_id.is_empty())
      ) else {
      fail("Invalid communication event sequence " + (i + 1).to_string())
    }
    let receivers : Map[String, Bool] = Map([])
    for target in event.recipients {
      guard target != event.sender &&
        members.contains(target) &&
        !receivers.contains(target) else {
        fail("Invalid event recipient: " + target)
      }
      receivers[target] = true
    }
    for fact in event.facts {
      guard label_fits(fact.label, 100) && label_fits(fact.value, 240) else {
        fail("Invalid communication event fact")
      }
    }
    if event.reply_to != 0 {
      guard event.reply_to > 0 && event.reply_to < event.seq else {
        fail("A reply must reference an earlier event")
      }
      let parent = session.events[event.reply_to - 1]
      guard parent.table_id == event.table_id &&
        parent.recipients.contains(event.sender) &&
        receivers.contains(parent.sender) else {
        fail("A reply must return to a sender at the same table")
      }
    }
  }
}

///|
fn validate_extension(old : HallSession, next : HallSession) -> Unit raise {
  if old == next {
    return
  }
  guard old.state == "live" &&
    old.building_id == next.building_id &&
    old.id == next.id &&
    old.title == next.title &&
    old.events.length() <= next.events.length() else {
    fail("A communication session can only append events and publish outputs")
  }
  let actors : Map[String, HallActor] = Map([])
  for actor in next.actors {
    actors[actor.id] = actor
  }
  for actor in old.actors {
    guard actors.get(actor.id) == Some(actor) else {
      fail("A communication session cannot replace a participant")
    }
  }
  let tables : Map[String, HallTable] = Map([])
  for table in next.tables {
    tables[table.id] = table
  }
  for table in old.tables {
    guard tables.get(table.id) is Some(updated) &&
      updated.title == table.title &&
      table.member_ids.all(id => updated.member_ids.contains(id)) else {
      fail("A communication session cannot remove a table or its participants")
    }
  }
  for i, event in old.events {
    guard event == next.events[i] else {
      fail("A communication session cannot rewrite events")
    }
  }
  for output in old.outputs {
    guard next.outputs.contains(output) else {
      fail("A communication session cannot remove an output")
    }
  }
}

///|
pub fn summary(session : HallSession) -> Json {
  {
    "id": session.id,
    "title": session.title,
    "state": session.state,
    "actor_count": session.actors.length(),
    "table_count": session.tables.length(),
    "event_count": session.events.length(),
  }
}

///|
pub fn manifest(session : HallSession) -> Json {
  {
    "schema": session.schema,
    "building_id": session.building_id,
    "id": session.id,
    "title": session.title,
    "state": session.state,
    "actors": session.actors,
    "tables": session.tables,
    "outputs": session.outputs,
    "event_count": session.events.length(),
  }
}

///|
pub fn event_page(session : HallSession, after : Int32) -> Json {
  let count = session.events.length()
  let first = after.clamp(min=0, max=count)
  let last = (first + 100).min(count)
  {
    "id": session.id,
    "state": session.state,
    "event_count": count,
    "actor_count": session.actors.length(),
    "table_count": session.tables.length(),
    "seat_count": session.tables.fold(
      (count, table) => count + table.member_ids.length(),
      init=0,
    ),
    "output_count": session.outputs.length(),
    "next": last,
    "has_more": last < count,
    "events": session.events[first:last].iter().to_array(),
  }
}

///|
/// Advance the cursor even when a window contains no mail for this actor.
pub fn inbox_page(
  session : HallSession,
  actor : String,
  after : Int32,
) -> Json? {
  guard session.actors.any(person => person.id == actor) else { return None }
  let count = session.events.length()
  let first = after.clamp(min=0, max=count)
  let last = (first + 100).min(count)
  Some({
    "id": session.id,
    "actor": actor,
    "state": session.state,
    "next": last,
    "has_more": last < count,
    "events": session.events[first:last]
    .iter()
    .filter(event => event.recipients.contains(actor))
    .to_array(),
  })
}
