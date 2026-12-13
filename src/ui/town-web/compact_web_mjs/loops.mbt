///|
/// Fold the frontend's counted loop prologue into the increment clause.
/// A continue statement still increments the counter, a break does not.
fn UnitSource::counted(self : UnitSource, body : Array[@bridge.V]) -> Unit {
  for i in 1..<body.length() {
    let loop_ = body[i]
    guard kind(loop_) == "WhileStatement" &&
      self.raw(prop(loop_, "test")) == "true" else {
      continue
    }
    let declaration = body[i - 1]
    let first = prop(prop(declaration, "declarations"), "0")
    let name = symbol(prop(first, "id"))
    guard name.has_prefix("first_") && self.raw(prop(first, "init")) == "true" else {
      continue
    }
    let statements = @bridge.entries(prop(prop(loop_, "body"), "body"))
    guard statements.length() > 2 else { continue }
    let branch = statements[0]
    guard kind(branch) == "IfStatement" && symbol(prop(branch, "test")) == name else {
      continue
    }
    let begin = @bridge.entries(prop(prop(branch, "consequent"), "body"))
    let advance = @bridge.entries(prop(prop(branch, "alternate"), "body"))
    guard begin.length() == 1 &&
      self.raw(begin[0]) == name + " = false;" &&
      advance.length() == 2 else {
      continue
    }
    let step = prop(advance[0], "expression")
    guard kind(step) == "AssignmentExpression" &&
      self.raw(prop(step, "left")) == self.raw(prop(advance[1], "expression")) else {
      continue
    }
    self.patches[field(declaration, "start")] = ""
    self.patches[field(branch, "start")] = ""
    let result = "for (;;" +
      self.rewrite(step) +
      ") " +
      self.rewrite(prop(loop_, "body"))
    self.patches[field(loop_, "start")] = result
  }
}

///|
/// Restore literal default arguments. Moving a nonliteral across a closure
/// could evaluate it at a different time and is deliberately excluded.
fn UnitSource::defaults(self : UnitSource, fn_ : @bridge.V) -> Unit {
  let body = prop(fn_, "body")
  guard kind(body) == "BlockStatement" else { return }
  let parameters = @bridge.entries(prop(fn_, "params"))
  for stmt in @bridge.entries(prop(body, "body")) {
    guard kind(stmt) == "VariableDeclaration" else { break }
    let decl = prop(prop(stmt, "declarations"), "0")
    let init = prop(decl, "init")
    guard symbol(prop(init, "callee")) ==
      "_M0FP36vectie14moontown_2dweb6bridge9defaulted" else {
      continue
    }
    let args = prop(init, "arguments")
    let key = symbol(prop(args, "0"))
    let name = symbol(prop(decl, "id"))
    let value = prop(prop(args, "1"), "body")
    guard key.has_prefix("arg_") &&
      name.has_prefix("v_") &&
      kind(value) == "Literal" else {
      continue
    }
    for p in parameters {
      if symbol(p) == key {
        self.patches[field(p, "start")] = name + "=" + self.raw(value)
        self.patches[field(stmt, "start")] = ""
      }
    }
  }
}
