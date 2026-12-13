///|
async fn Probe::claim_comparison(self : Probe) -> Unit {
  let sample = self.source + "/assets/samples/claim-comparison"
  let base = sample + "/sources"
  let source = sample + "/claims.csv"
  let dir = self.root + "/sources"
  mkdir(dir)
  let sample_hash = hashes(sample)
  let source_hash = hashes(base)
  for name in @fs.read_dir(base) {
    @fs.write_bytes_to_file(dir + "/" + name, read(base + "/" + name))
  }
  let rows = cells(read(source))
  let first = parse(self.run("sample-json", [source, base, "json"]))
  assert_eq(field(first, "contract"), j("moontown.claim-comparison.v1"))
  assert_eq(field(first, "state"), j("pending_review"))
  let groups = seq(first, "groups")
  assert_eq(groups.map(g => text(field(g, "state"))), [
    "different_values", "single_book", "same_value",
  ])
  assert_eq(field(seq(groups[0], "claims")[1], "value"), j("December"))
  assert_eq(field(first, "table_digest"), j("sha256:" + sha(source)))
  for record in seq(first, "sources") {
    let data = read(base + "/" + text(field(record, "path")))
    assert_eq(field(record, "digest"), j("sha256:" + digest(data)))
    assert_eq(field(record, "size_bytes"), j(data.length()))
  }
  let md = self.run("sample-markdown", [source, base, "markdown"])
  for word in ["November", "December", "pending_review"] {
    assert_true(decode(md).contains(word))
  }
  for (name, sep, bom) in [("bom.tsv", "\t", true), ("round.csv", ",", false)] {
    let file = self.save(name, csv(rows, sep~, bom~))
    let report = parse(self.run(name, [file, dir, "json"]))
    for k in ["groups", "sources"] {
      assert_eq(field(report, k), field(first, k))
    }
  }
  assert_eq(
    self.run("sample-expected-json", [source, base, "json"]),
    read(sample + "/comparison.json"),
  )
  assert_eq(md, read(sample + "/comparison.md"))
  assert_true(decode(self.run("help", ["--help"])).contains("Usage:"))
  ignore(self.run("bad-format", [source, dir, "html"], ok=false))
  ignore(self.run("bad-args", [], ok=false))
  fn change(index : Int32, s : String) -> Array[Array[String]] {
    let row = rows[1].copy()
    row[index] = s
    [rows[0], row]
  }
  for
    (name, data) in [
      ("empty", [rows[0]]),
      ("header", [["bad"], ["bad"]]),
      ("duplicate", rows + [rows[1]]),
      ("blank-context", change(3, " ")),
      ("missing-source", change(5, "missing.txt")),
      ("quote-mismatch", change(6, "not present")),
      ("traversal", change(5, "../outside.txt")),
      ("absolute", change(5, dir + "/sales.txt")),
    ] {
    ignore(
      self.run(
        name,
        [self.save(name + ".csv", csv(data)), dir, "json"],
        ok=false,
      ),
    )
  }
  let invalid = self.save("invalid.csv", b"\xff")
  ignore(self.run("invalid-table-utf8", [invalid, dir, "json"], ok=false))
  let malformed = self.save(
    "malformed.csv",
    @utf8.encode(rows[0].join(",") + "\n\"unclosed"),
  )
  ignore(self.run("malformed-csv", [malformed, dir, "json"], ok=false))
  ignore(self.save("sources/invalid.txt", b"\xff"))
  ignore(self.save("sources/oversize.txt", Bytes::make(262145, b'x')))
  mkdir(dir + "/directory")
  ignore(self.fifo("sources/pipe"))
  let outside = self.save("outside.txt", b"Launch: November")
  ignore(self.link("sources/escape.txt", outside))
  for name in ["invalid.txt", "oversize.txt", "directory", "pipe", "escape.txt"] {
    ignore(
      self.run(
        name,
        [self.save(name + ".csv", csv(change(5, name))), dir, "json"],
        ok=false,
      ),
    )
  }
  ignore(self.link("sources/inside.txt", dir + "/sales.txt"))
  let inside = parse(
    self.run("internal-symlink", [
      self.save("inside.csv", csv(change(5, "inside.txt"))),
      dir,
      "json",
    ]),
  )
  assert_eq(field(seq(inside, "sources")[0], "path"), j("inside.txt"))
  @fs.write_bytes_to_file(
    dir + "/sales.txt",
    read(dir + "/sales.txt") + b"New captured note\n",
  )
  let changed = parse(self.run("changed-source", [source, dir, "json"]))
  assert_true(
    field(seq(changed, "sources")[0], "digest") !=
    field(seq(first, "sources")[0], "digest"),
  )
  assert_eq(seq(changed, "groups"), groups)
  let value = "[click](https://example.test) <script> & #title\n水"
  ignore(self.save("sources/markup.txt", @utf8.encode(value)))
  let markup_table = self.save(
    "markup.csv",
    csv([rows[0], ["m", "A", "t", "c", value, "markup.txt", value]]),
  )
  let markup = decode(
    self.run("literal-markup", [markup_table, dir, "markdown"]),
  )
  assert_false(markup.contains("<script>") || markup.contains("[click]("))
  assert_eq(sample_hash, hashes(sample))
  assert_eq(source_hash, hashes(base))
  self.report({
    "passed": j(self.results.length()),
    "cases": j(self.results),
    "sample_inputs_unchanged": true,
  })
}
