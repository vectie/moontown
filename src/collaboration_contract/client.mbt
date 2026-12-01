///|
/// Framework-independent composer state, shared by the Rabbita UI and tests.
#derive(Debug)
pub(all) struct Client {
  draft : Draft
  revision : String
  sources : Array[SourceSnapshot]
  prepared : Prepared?
  work : OneoffWork?
  previous_revision : String
  work_fields : Map[String, String]
  claim_fields : Map[String, String]
  inquiry_fields : Map[String, String]
  inquiry_dossiers : Array[InquiryDossier]
  inquiry_outcomes : Array[RetainedOutcome]
  books : Array[CatalogBook]
  drafts : Array[SavedDraft]
  new_draft_id : String
  dirty : Bool
  generation : Int32
  pending_action : String
  pending_id : String
  notice : String
  outcomes : Array[OutcomeEntry]
  outcome_key : OutcomeKey?
  outcome : RetainedOutcome?
  outcome_filter : String
  review_filter : String
  source_book : String
  source_listing : SourceListing?
  source_filter : String
}

///|
pub fn Client::new() -> Client {
  {
    draft: empty_draft("collaboration"),
    revision: "",
    sources: [],
    prepared: None,
    work: None,
    previous_revision: "",
    work_fields: Map([]),
    claim_fields: Map([]),
    inquiry_fields: Map([]),
    inquiry_dossiers: [],
    inquiry_outcomes: [],
    books: [],
    drafts: [],
    new_draft_id: "",
    dirty: true,
    generation: 0,
    pending_action: "",
    pending_id: "",
    outcomes: [],
    outcome_key: None,
    outcome: None,
    outcome_filter: "",
    review_filter: "",
    source_book: "",
    source_listing: None,
    source_filter: "",
    notice: "Choose existing Books and exact source paths. Save incomplete drafts; prepare when assignments and reviewers are ready.",
  }
}

///|
pub fn Client::busy(self : Client) -> Bool {
  !self.pending_action.is_empty()
}

///|
/// Leaving the composer cancels pending UI callbacks, not committed host work.
pub fn Client::dismiss(self : Client) -> Client {
  {
    ..self,
    generation: self.generation + 1,
    pending_action: "",
    pending_id: "",
    notice: if self.busy() {
      "A local request was interrupted. Reopen or retry to see its durable result."
    } else {
      self.notice
    },
  }
}

///| Clearing the form invalidates in-flight callbacks without cancelling a

///|
/// durable save that the server may already have committed.
pub fn Client::reset(self : Client) -> Client {
  {
    ..Client::new(),
    generation: self.generation + 1,
    books: self.books,
    drafts: self.drafts,
  }
}

///|
pub fn Client::edit(self : Client, field : String, value : String) -> Client {
  if field.has_prefix("inquiry_") {
    return self.edit_retained_inquiry(field, value)
  }
  if field.has_prefix("claim_") {
    return self.edit_claim_challenge(field, value)
  }
  if field == "source_filter" {
    return { ..self, source_filter: value, }
  }
  if field == "outcome_filter" || field == "review_filter" {
    return {
      ..self.dismiss(),
      inquiry_fields: if self.inquiry_dossiers.is_empty() {
        Map([])
      } else {
        self.inquiry_fields
      },
      outcome_filter: if field == "outcome_filter" {
        value
      } else {
        self.outcome_filter
      },
      review_filter: if field == "review_filter" {
        value
      } else {
        self.review_filter
      },
    }
  }
  if self.busy() {
    return self
  }
  let d = self.draft
  if field.has_prefix("work_") {
    if field == "work_collective_mode" {
      if value == "compose" && self.work_fields.get(field) == Some("compose") {
        return self
      }
      let fields = clear_collective_fields(self.work_fields)
      if value == "compose" {
        guard self.work is Some(work) && salon_ready(work) else {
          return {
            ..self,
            notice: "Collect two completed contributions before composing an experiment",
          }
        }
        fields[field] = value
        fields["work_collective_result_digest"] = work.result_digest
      }
      return { ..self, work_fields: fields, }
    }
    if field == "work_salon_mode" {
      if value == "compare" &&
        self.work_fields.get("work_salon_mode") == Some("compare") {
        return self
      }
      let fields = clear_salon_fields(self.work_fields)
      if value == "compare" {
        guard self.work is Some(work) && salon_ready(work) else {
          return {
            ..self,
            notice: "Collect two completed contributions before comparing ideas",
          }
        }
        fields["work_salon_mode"] = "compare"
        fields["work_salon_result_digest"] = work.result_digest
      }
      return { ..self, work_fields: fields, }
    }
    let fields = if field == "work_decision_id" &&
      self.work_fields.get(field) != Some(value) {
      clear_work_review_fields(self.work_fields)
    } else {
      self.work_fields.copy()
    }
    fields[field] = value
    return { ..self, work_fields: fields, }
  }
  if field == "new_draft_id" {
    return { ..self, new_draft_id: value, }
  }
  let draft = match field {
    "draft_id" => { ..d, draft_id: value, }
    "title" => { ..d, title: value, }
    "question" => { ..d, question: value, }
    "reviewer_id" => { ..d, reviewer_id: value, }
    "reviewer_name" => { ..d, reviewer_name: value, }
    "decision_prompt" => { ..d, decision_prompt: value, }
    "objection" => { ..d, objection: value, }
    "objection_reviewer_id" => { ..d, objection_reviewer_id: value, }
    "objection_reviewer_name" => { ..d, objection_reviewer_name: value, }
    _ => return self
  }
  {
    ..self,
    draft,
    revision: if field == "draft_id" {
      ""
    } else {
      self.revision
    },
    sources: [],
    prepared: None,
    work: None,
    work_fields: clear_collective_fields(clear_salon_fields(self.work_fields)),
    dirty: true,
    generation: self.generation + 1,
    notice: "Unsaved changes",
  }
}

///|
pub fn Client::toggle_book(self : Client, id : String) -> Client {
  if self.busy() || !self.books.any(b => b.book_id == id) {
    return self
  }
  let participants = if self.draft.participants.any(p => p.book_id == id) {
    self.draft.participants.filter(p => p.book_id != id)
  } else {
    self.draft.participants +
    [
      {
        book_id: id,
        source_paths: [],
        focus_area: "",
        perspective: "",
        contribution: "",
        next_artifact: "",
      },
    ]
  }
  {
    ..self,
    draft: { ..self.draft, participants, },
    sources: [],
    prepared: None,
    work: None,
    work_fields: clear_collective_fields(clear_salon_fields(self.work_fields)),
    dirty: true,
    generation: self.generation + 1,
    notice: "Unsaved participant selection",
    source_book: "",
    source_listing: None,
  }
}

///|
pub fn Client::edit_participant(
  self : Client,
  id : String,
  field : String,
  value : String,
) -> Client {
  if self.busy() {
    return self
  }
  let participants = self.draft.participants.map(p => {
    if p.book_id != id {
      p
    } else {
      match field {
        "source_paths" =>
          {
            ..p,
            source_paths: value
            .split("\n")
            .map(v => v.trim().to_owned())
            .filter(v => !v.is_empty())
            .collect(),
          }
        "focus_area" => { ..p, focus_area: value, }
        "perspective" => { ..p, perspective: value, }
        "contribution" => { ..p, contribution: value, }
        "next_artifact" => { ..p, next_artifact: value, }
        _ => p
      }
    }
  })
  {
    ..self,
    draft: { ..self.draft, participants, },
    sources: [],
    prepared: None,
    work: None,
    work_fields: clear_collective_fields(clear_salon_fields(self.work_fields)),
    dirty: true,
    generation: self.generation + 1,
    notice: "Unsaved assignment changes",
  }
}

///|
fn clear_work_review_fields(
  fields : Map[String, String],
) -> Map[String, String] {
  let kept = fields.copy()
  kept.remove("work_decision_id")
  kept.remove("work_decision")
  kept.remove("work_rationale")
  kept
}

///|
pub fn Client::selected_review_decision(self : Client) -> WorkDecision? {
  guard self.work is Some(work) &&
    !work.operator_id.is_empty() &&
    !work.result_digest.is_empty() &&
    self.work_fields.get("work_decision_id") is Some(selected) else {
    return None
  }
  work.decisions
  .iter()
  .find_first(decision => {
    decision.decision_id == selected && decision.reviewer_id == work.operator_id
  })
}

///|
pub fn Client::review_decision_ready(self : Client) -> Bool {
  let rationale = self.work_fields.get("work_rationale").unwrap_or("")
  self.selected_review_decision() is Some(_) &&
  self.work_fields.get("work_decision") is Some("approve" | "reject" | "defer") &&
  !rationale.trim().is_empty() &&
  rationale.length() <= 4000
}

///|
pub fn Client::begin(self : Client, action : String, id : String) -> Client {
  if self.busy() {
    return self
  }
  if action == "retained-inquiry" {
    if self.retained_inquiry_preview() is Err(error) {
      return { ..self, notice: error, }
    }
  }
  if action == "cross-dossier-inquiry" {
    if self.cross_dossier_inquiry_preview() is Err(error) {
      return { ..self, notice: error, }
    }
  }
  if action == "claim-challenge" {
    let validation = match self.claim_challenge_input() {
      Ok(input) => claim_challenge_draft(input, self.books)
      Err(error) => Err(error)
    }
    if validation is Err(error) {
      return { ..self, notice: error, }
    }
  }
  if (
      action == "prepare" ||
      action == "export" ||
      action == "download" ||
      action.has_prefix("oneoff-")
    ) &&
    (self.dirty || self.revision.is_empty()) {
    return {
      ..self,
      notice: "Save this draft before preparing or downloading",
    }
  }
  if action == "oneoff-decide" && !self.review_decision_ready() {
    return {
      ..self,
      notice: "请选中你负责的决定，填写结论和理由。",
    }
  }
  {
    ..self,
    generation: self.generation + 1,
    pending_action: action,
    pending_id: id,
    notice: "Working locally…",
  }
}

///|
pub fn Client::settle(
  self : Client,
  generation : Int32,
  action : String,
  raw : String,
) -> Client {
  if generation != self.generation || action != self.pending_action {
    return self
  }
  let clean = { ..self, pending_action: "", pending_id: "", }
  let reply : Reply = @json.from_json(@json.parse(raw)) catch {
    _ =>
      return {
        ..clean,
        notice: "The local response was interrupted. Reopen or retry the same action.",
      }
  }
  if reply.contract_version != "moontown.collaboration.reply.v1" ||
    reply.request_id != generation.to_string() ||
    reply.action != action {
    return {
      ..clean,
      notice: "Response identity changed. Reopen the draft before retrying.",
    }
  }
  if !reply.ok {
    return { ..clean, notice: reply.error, }
  }
  if action == "source-list" {
    guard reply.source_listing is Some(listing) &&
      listing.book_id == self.source_book &&
      listing.book_id == self.pending_id &&
      self.draft.participants.any(p => p.book_id == listing.book_id) &&
      listing.paths.length() <= 256 &&
      listing.paths.all(safe_source_path) else {
      return {
        ..clean,
        source_listing: None,
        notice: "Source listing did not match the selected Book",
      }
    }
    return { ..clean, source_listing: Some(listing), notice: listing.detail, }
  }
  if action == "outcome-list" {
    return {
      ..clean,
      outcomes: reply.outcomes,
      notice: "Retained revisions loaded without collecting or running work. Missing or corrupt entries remain visible.",
    }
  }
  if action == "outcome-inspect" {
    guard reply.outcome is Some(outcome) &&
      self.outcome_key is Some(key) &&
      outcome.key == key &&
      outcome.contract_version == "moontown.retained-outcome.v1" &&
      outcome.saved.draft.draft_id == key.draft_id &&
      outcome.saved.revision == key.revision &&
      outcome.work.draft_id == key.draft_id &&
      outcome.work.revision == key.revision &&
      outcome.work.result_digest == key.result_digest &&
      outcome.work.review_version == key.review_version &&
      ["completed", "partial"].contains(outcome.work.status) else {
      return {
        ..clean,
        outcome: None,
        notice: "Retained outcome response did not match the selected result and review",
      }
    }
    return {
      ..clean,
      outcome: Some(outcome),
      notice: "Exact retained result and selected review verified. Downloading is independent of Book submission and acceptance.",
    }
  }
  if reply.work is Some(work) {
    if work.contract_version != "moontown.collaboration-oneoff.v1" ||
      work.draft_id != self.draft.draft_id ||
      work.revision != self.revision {
      return {
        ..clean,
        notice: "Work response belongs to another captured revision",
      }
    }
    let same_result = self.work is Some(previous) &&
      previous.draft_id == work.draft_id &&
      previous.revision == work.revision &&
      previous.result_digest == work.result_digest
    let same_review = self.work is Some(previous) &&
      same_result &&
      previous.review_version == work.review_version &&
      previous.operator_id == work.operator_id
    let work_fields = if same_result {
      self.work_fields
    } else {
      clear_collective_fields(clear_salon_fields(self.work_fields))
    }
    return {
      ..clean,
      work: Some(work),
      work_fields: if same_review && action != "oneoff-decide" {
        work_fields
      } else {
        clear_work_review_fields(work_fields)
      },
      notice: if action == "oneoff-decide" {
        "决定已提交。"
      } else if !same_review && self.selected_review_decision() is Some(_) {
        "审核记录已更新，请重新选择决定。"
      } else {
        work.detail
      },
    }
  }
  if action == "list" {
    return {
      ..clean,
      books: reply.books,
      drafts: reply.drafts,
      notice: if reply.error.is_empty() {
        "Saved drafts and existing Books loaded"
      } else {
        reply.error
      },
    }
  }
  if reply.saved is Some(saved) {
    let expected_id = if action == "oneoff-followup" {
      self.work_fields.get("work_collective_new_id").unwrap_or("")
    } else if action == "reuse" {
      self.new_draft_id
    } else {
      self.pending_id
    }
    let expected_id = if action == "retained-inquiry" ||
      action == "cross-dossier-inquiry" {
      self.inquiry_fields.get("inquiry_id").unwrap_or("")
    } else if action == "claim-challenge" {
      self.claim_fields.get("claim_id").unwrap_or("")
    } else {
      expected_id
    }
    let claim_matches = if action == "retained-inquiry" {
      self.retained_inquiry_preview() == Ok(saved.draft)
    } else if action == "cross-dossier-inquiry" {
      self.cross_dossier_inquiry_preview() == Ok(saved.draft)
    } else if action == "claim-challenge" {
      match self.claim_challenge_input() {
        Ok(input) => claim_challenge_draft(input, self.books) == Ok(saved.draft)
        Err(_) => false
      }
    } else {
      true
    }
    if saved.draft.draft_id != expected_id ||
      !safe_id(saved.revision) ||
      (action == "save" && saved.draft != self.draft) ||
      !claim_matches {
      return {
        ..clean,
        notice: "Saved draft identity did not match this request",
      }
    }
    let drafts = self.drafts.filter(d => {
      d.draft.draft_id != saved.draft.draft_id
    })
    drafts.push(saved)
    return {
      ..clean,
      draft: saved.draft,
      revision: saved.revision,
      sources: saved.sources,
      prepared: None,
      work: None,
      claim_fields: Map([]),
      inquiry_fields: Map([]),
      inquiry_dossiers: [],
      inquiry_outcomes: [],
      work_fields: if action == "oneoff-followup" {
        Map([])
      } else {
        clear_collective_fields(clear_salon_fields(self.work_fields))
      },
      previous_revision: saved.previous_revision,
      drafts,
      dirty: false,
      source_book: "",
      source_listing: None,
      notice: if action == "retained-inquiry" ||
        action == "cross-dossier-inquiry" {
        "New research-salon inquiry saved with attributed historical excerpts and newly captured current sources. Edit assignments or sources, then Prepare. No work has run and no prior review was inherited."
      } else if action == "oneoff-followup" {
        "Peer-challenge draft saved with exact prior excerpts and newly captured current Book sources. No work has run. Inspect assignments, then prepare and explicitly run the new round."
      } else {
        "Saved source snapshots reopened. Prepare verifies every captured file."
      },
    }
  }
  if reply.prepared is Some(prepared) {
    if prepared.draft_id != self.draft.draft_id ||
      prepared.revision != self.revision ||
      prepared.review_status != "pending_review" {
      return {
        ..clean,
        notice: "Prepared artifact did not match this saved revision",
      }
    }
    return {
      ..clean,
      prepared: Some(prepared),
      notice: "Prepared locally. The collaboration remains pending human review; no work was scheduled or run.",
    }
  }
  {
    ..clean,
    notice: "The response did not contain the requested draft or artifacts",
  }
}

///|
pub fn Client::download_settled(
  self : Client,
  generation : Int32,
  message : String,
) -> Client {
  if generation != self.generation ||
    !(self.pending_action == "download" ||
    self.pending_action == "export" ||
    self.pending_action == "outcome-export") {
    self
  } else {
    { ..self, pending_action: "", pending_id: "", notice: message, }
  }
}

///|
pub fn Client::select_outcome(self : Client, key : OutcomeKey) -> Client {
  {
    ..self.dismiss(),
    inquiry_fields: if self.outcome_key == Some(key) {
      self.inquiry_fields
    } else if !self.inquiry_dossiers.is_empty() {
      let fields = self.inquiry_fields.copy()
      for name in self.inquiry_fields.keys() {
        if name.has_prefix("inquiry_include_") ||
          name.has_prefix("inquiry_quote_") ||
          name.has_prefix("inquiry_challenge_") {
          ignore(fields.remove(name))
        }
      }
      fields
    } else {
      Map([])
    },
    outcome_key: Some(key),
    outcome: None,
    notice: "Inspecting the selected retained result and review version",
  }
}

///|
pub fn Client::visible_outcomes(self : Client) -> Array[OutcomeEntry] {
  filter_outcomes(self.outcomes, self.outcome_filter, self.review_filter)
}
