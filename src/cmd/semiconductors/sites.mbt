///|
/// Keep site selection with the research question. MoonFind owns all
/// decisions about missing capabilities, code, tests and installed versions.
fn html_origins(p : Product) -> Map[String, Source] {
  let sites = Map([])
  for t in p.steps.rev() {
    if t.scope == "旁证" {
      continue
    }
    for s in t.evidence {
      if s.kind is Some("跨站查证") &&
        !s.url.to_lower().has_suffix(".pdf") &&
        s.code.has_prefix("web-") &&
        !sites.contains(t.plan.target) {
        sites[t.plan.target] = s
      }
    }
  }
  sites
}

///|
fn site_targets(p : Product) -> String {
  let sites = []
  for name, source in html_origins(p) {
    sites.push("target=" + name + " " + source.title)
  }
  sites.join(" / ")
}

///|
/// Recover a missing local capture via the original search, never an
/// arbitrary URL supplied by the planner.
fn seed_query(p : Product, seed : Source) -> Json? {
  for t in p.steps.rev() {
    for c in t.checks {
      if c.query.form == "跨站查证" &&
        c.hits.contains(seed.url) &&
        c.details is Some({ "request": req, "documents": Array(docs), .. }) &&
        req is { "kind": "跨站查证", .. } &&
        docs.any(d => {
          d is { "digest": String(hash), "url": String(url), .. } &&
          hash == seed.digest &&
          url == seed.url
        }) {
        return Some(req)
      }
    }
  }
  None
}
