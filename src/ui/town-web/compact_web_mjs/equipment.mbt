///|
/// Detect the compiler's canonical array iteration over a copied host list.
/// The equipment iterables are arrays and native collection iterators.
fn UnitSource::scan_loops(self : UnitSource, block : @bridge.V) -> Unit {
  let body = @bridge.entries(prop(block, "body"))
  self.counted(body)
  fn declaration(n : @bridge.V) -> @bridge.V {
    prop(prop(n, "declarations"), "0")
  }
  fn name(n : @bridge.V) -> String {
    symbol(prop(declaration(n), "id"))
  }
  fn init(n : @bridge.V) -> @bridge.V {
    prop(declaration(n), "init")
  }
  for i in 0..<(body.length() - 4) {
    let first = body[i]
    let collect = init(first)
    guard symbol(prop(collect, "callee")) ==
      "_M0FP36vectie14moontown_2dweb6bridge7entries" else {
      continue
    }
    let size = body[i + 1]
    let store = body[i + 2]
    let cursor = body[i + 3]
    let loop_ = body[i + 4]
    guard kind(loop_) == "WhileStatement" &&
      self.raw(prop(loop_, "test")) == "true" &&
      self.raw(init(size)) == name(first) + ".len" &&
      self.raw(init(store)) == name(first) + ".buf" &&
      self.raw(init(cursor)) == "0" else {
      continue
    }
    let statements = @bridge.entries(prop(prop(loop_, "body"), "body"))
    guard statements.length() == 2 else { continue }
    let counter = name(statements[0])
    let branch = statements[1]
    guard kind(branch) == "IfStatement" &&
      symbol(init(statements[0])) == name(cursor) &&
      self.raw(prop(branch, "test")) == counter + " < " + name(size) else {
      continue
    }
    let yes = @bridge.entries(prop(prop(branch, "consequent"), "body"))
    let no = @bridge.entries(prop(prop(branch, "alternate"), "body"))
    let count = yes.length()
    guard count >= 3 &&
      no.length() == 1 &&
      kind(no[0]) == "BreakStatement" &&
      name(yes[0]).has_prefix("item_") &&
      self.raw(init(yes[0])) == name(store) + "[" + counter + "]" &&
      self.raw(yes[count - 2]) == name(cursor) + " = " + counter + " + 1 | 0;" &&
      kind(yes[count - 1]) == "ContinueStatement" else {
      continue
    }
    self.scan_loops(prop(branch, "consequent"))
    let code = StringBuilder()
    code.write_string(
      "for (const " +
      name(yes[0]) +
      " of (" +
      self.rewrite(prop(prop(collect, "arguments"), "0")) +
      ")) {",
    )
    for j in 1..<(count - 2) {
      code.write_string(self.rewrite(yes[j]) + "\n")
    }
    code.write_string("}")
    self.patches[field(first, "start")] = code.to_string()
    for j in 1..<=4 {
      self.patches[field(body[i + j], "start")] = ""
    }
  }
}

///|
/// A generated top-level helper assigns the module's captured references once.
/// Fold it into the initializer before replacing each private cell by its value.
fn UnitSource::prepare(self : UnitSource, tree : @bridge.V) -> Unit {
  for statement in @bridge.entries(prop(tree, "body")) {
    if kind(statement) != "FunctionDeclaration" {
      continue
    }
    let name = symbol(prop(statement, "id"))
    if self.shared &&
      name.strip_prefix("_M0FP36vectie14moontown_2dweb17equipment__shapes")
      is Some(tag) &&
      adapter(tag.to_owned()) is Some(_) {
      self.patches[field(statement, "start")] = ""
    }
    if name.has_prefix("_M0FP36vectie14moontown_2dweb") &&
      name.contains("equipment__cutaway__") &&
      name.has_suffix("__parts") &&
      name.contains("install__") {
      self.installers[name] = statement
      self.patches[field(statement, "start")] = ""
    }
  }
}

///|
fn UnitSource::special_cell(self : UnitSource, node : @bridge.V) -> String? {
  match kind(node) {
    "Identifier" =>
      if self.shared &&
        symbol(node).strip_prefix(
          "_M0FP36vectie14moontown_2dweb17equipment__shapes",
        )
        is Some(tag) &&
        adapter(tag.to_owned()) is Some(adapter_name) {
        return Some("equipmentRenderer." + adapter_name)
      }
    "ArrowFunctionExpression" => self.defaults(node)
    "MemberExpression" => {
      let receiver = prop(node, "object")
      if self.cells &&
        symbol(receiver).has_prefix("v_") &&
        symbol(prop(node, "property")) == "val" &&
        !@bridge.truth(prop(node, "computed")) {
        return Some(symbol(receiver))
      }
    }
    "VariableDeclaration" => {
      let decl = prop(prop(node, "declarations"), "0")
      let init = prop(decl, "init")
      let name = symbol(prop(decl, "id"))
      if self.cells &&
        name.has_prefix("v_") &&
        symbol(prop(init, "callee")) ==
        "_M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE" {
        return Some(
          "let " +
          name +
          "=" +
          self.rewrite(prop(prop(init, "arguments"), "0")) +
          ";",
        )
      }
      if self.cells &&
        name.has_prefix("v_") &&
        symbol(prop(init, "callee")) ==
        "_M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE" &&
        symbol(prop(prop(init, "arguments"), "0")) ==
        "_M0FP36vectie14moontown_2dweb6bridge7missing" {
        return Some("let " + name + ";")
      }
    }
    "BlockStatement" => self.scan_loops(node)
    "ExpressionStatement" => {
      let call = prop(node, "expression")
      if self.installers.get(symbol(prop(call, "callee"))) is Some(fn_) {
        let args = @bridge.entries(prop(call, "arguments")).map(symbol)
        let params = @bridge.entries(prop(fn_, "params")).map(symbol)
        guard args == params else {
          abort("Equipment installer parameters changed")
        }
        return Some(self.rewrite(prop(fn_, "body")))
      }
    }
    _ => ()
  }
  None
}
