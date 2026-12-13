///|
/// A receipt binds the effective competition rules to exact Book release bytes.
#derive(Debug, ToJson, FromJson)
pub struct CompetitionBookPublication {
  challenge_id : String
  book_id : String
  version : String
  sha256 : String
  published_ms : UInt64
  ledger_revision : Int32
}

///|
#derive(FromJson)
struct CompetitionBookRelease {
  schema : String
  book_id : String
  version : String
  brief : Challenge
  program : CompetitionProgram
}

///|
#derive(FromJson)
struct PublishBookRequest {
  release : String
  expected_sha256 : String
}

///|
async fn retain_competition_release(
  path : String,
  publication : CompetitionBookPublication,
  payload : Json,
) -> Unit {
  let request : PublishBookRequest = @json.from_json(payload)
  let base = path + ".books"
  if !@fs.exists(base) {
    @fs.mkdir(base, recursive=true, permission=0o700)
  }
  guard @fs.kind(base, follow_symlink=false) is Directory else {
    fail("competition books must be a directory")
  }
  let root = base + "/" + publication.book_id
  prepare_competition_book(root)
  let target = root +
    "/raw/contest-express/releases/" +
    publication.sha256 +
    ".json"
  if @fs.exists(target) {
    guard @fs.kind(target, follow_symlink=false) is Regular &&
      @fs.read_file(target).text() == request.release else {
      fail("the existing Book release differs from the submitted bytes")
    }
  } else {
    let temporary = target + ".next"
    @fs.write_file(
      temporary,
      request.release,
      create_mode=CreateOrTruncate,
      permission=0o600,
      sync=Full,
    )
    @fs.rename(temporary, target, replace=false)
  }
}

///|
fn require_ledger_authoring(
  state : HackathonState,
  challenge_id : String,
) -> Unit raise {
  guard !state.book_publications.any(p => p.challenge_id == challenge_id) else {
    fail(
      "this competition's rules are authored in its MoonBook; publish a new Book revision",
    )
  }
}

///|
fn open_competition_program(
  state : HackathonState,
  challenge_id : String,
  now_ms : UInt64,
) -> HackathonState raise {
  guard competition_program(state, challenge_id) is Some(program) &&
    program.state == "draft" else {
    fail("only a saved draft can be published")
  }
  let brief = program_brief(state, challenge_id)
  guard program_readiness(state, challenge_id).is_empty() &&
    brief.deadline_ms > now_ms &&
    program.registration_close_ms > now_ms else {
    fail("complete the preview checklist and set future competition windows")
  }
  validate_program_structure(program, brief)
  validate_program_brief(brief, program)
  let challenges = state.challenges.map(challenge => {
    if challenge.id == challenge_id {
      { ..challenge, published: true, }
    } else {
      challenge
    }
  })
  put_program({ ..state, challenges, }, { ..program, state: "open", })
}

///|
fn publish_competition_book(
  state : HackathonState,
  payload : Json,
  now_ms : UInt64,
) -> HackathonState raise {
  let request : PublishBookRequest = @json.from_json(payload)
  guard !request.release.is_empty() && request.release.length() <= 96000 else {
    fail("invalid competition Book release size")
  }
  let release : CompetitionBookRelease = @json.from_json(
    @json.parse(request.release),
  )
  let challenge_id = release.brief.id
  guard release.schema == "moonbook.competition.v1" &&
    valid_id(challenge_id) &&
    release.book_id == "contest-event-" + challenge_id &&
    release.program.challenge_id == challenge_id &&
    !release.version.is_empty() &&
    release.version.length() <= 48 &&
    release.version
    .iter()
    .all(c => {
      (c >= 'a' && c <= 'z') ||
      (c >= 'A' && c <= 'Z') ||
      (c >= '0' && c <= '9') ||
      c == '-' ||
      c == '.'
    }) else {
    fail("invalid competition Book identity or version")
  }
  let sha256 = @crypto.bytes_to_hex_string(
    @crypto.sha256(@utf8.encode(request.release)),
  )
  let previous = state.book_publications
    .rev_iter()
    .find_first(publication => publication.challenge_id == challenge_id)
  if previous is Some(current) && current.sha256 == sha256 {
    return state
  }
  let expected = match previous {
    Some(current) => current.sha256
    None => ""
  }
  guard request.expected_sha256 == expected else {
    fail("active Book revision changed; refresh before publishing")
  }
  guard !state.book_publications.any(publication => {
    publication.book_id == release.book_id &&
    publication.version == release.version
  }) else {
    fail("this Book version has already been published")
  }
  let draft = save_competition_program(
    state,
    { brief: release.brief, program: { ..release.program, state: "draft", }, },
    now_ms,
  )
  guard competition_program(draft, challenge_id) is Some(program) else {
    fail("published Book program was not saved")
  }
  let announcements = program.announcements.copy()
  for announcement in release.program.announcements {
    guard valid_id(announcement.id) &&
      announcement.id.has_prefix("book-") &&
      !announcement.title.trim().is_empty() &&
      !announcement.body.trim().is_empty() else {
      fail("Book announcements require a book- ID, title, and body")
    }
    match announcements.iter().find_first(item => item.id == announcement.id) {
      Some(previous) => {
        guard previous.title == announcement.title &&
          previous.body == announcement.body else {
          fail(
            "published Book announcements are immutable; use a new ID for a correction",
          )
        }
      }
      None => announcements.push({ ..announcement, published_ms: now_ms, })
    }
  }
  let draft = {
    ..draft,
    programs: draft.programs.map(item => {
      if item.challenge_id == challenge_id {
        { ..item, announcements, }
      } else {
        item
      }
    }),
  }
  let next = if competition_program(draft, challenge_id)
    is Some({ state: "draft", .. }) {
    open_competition_program(draft, challenge_id, now_ms)
  } else {
    draft
  }
  let book_publications = next.book_publications.copy()
  book_publications.push({
    challenge_id,
    book_id: release.book_id,
    version: release.version,
    sha256,
    published_ms: now_ms,
    ledger_revision: next.revision,
  })
  { ..next, book_publications, }
}
