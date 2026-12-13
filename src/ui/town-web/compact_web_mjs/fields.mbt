///|
/// The compiler lifts individual (key, value) pairs out of object literals
/// when a later field contains a callback or a conditional. Keep the value's
/// original evaluation point. Only its constant key moves into the literal.
fn UnitSource::prepare_fields(self : UnitSource, tree : @bridge.V) -> Unit {
  fn key(pair : @bridge.V) -> @bridge.V? {
    guard kind(pair) == "ObjectExpression" else { return None }
    let props = prop(pair, "properties")
    guard @bridge.number(prop(props, "length")) == 2.0 &&
      symbol(prop(prop(props, "0"), "key")) == "_0" &&
      symbol(prop(prop(props, "1"), "key")) == "_1" else {
      return None
    }
    let name = prop(prop(props, "0"), "value")
    guard kind(name) == "Literal" &&
      self.raw(name).has_prefix("\"") &&
      @bridge.text(prop(name, "value")) != "__proto__" else {
      return None
    }
    Some(name)
  }
  fn scan(block : @bridge.V) -> Unit {
    let declarations : Map[String, @bridge.V] = Map([])
    let counts : Map[String, Int32] = Map([])
    let uses : Map[String, @bridge.V] = Map([])
    fn visit(node : @bridge.V) -> Unit {
      match kind(node) {
        "BlockStatement" => {
          scan(node)
          return
        }
        "Identifier" => {
          let name = symbol(node)
          if name.has_prefix("_tmp$") {
            counts[name] = counts.get(name).unwrap_or(0) + 1
          }
        }
        "VariableDeclarator" => {
          let name = symbol(prop(node, "id"))
          let init = prop(node, "init")
          if name.has_prefix("_tmp$") && key(init) is Some(_) {
            declarations[name] = init
          }
        }
        "CallExpression" =>
          if symbol(prop(node, "callee")) ==
            "_M0FP36vectie14moontown_2dweb6bridge6object" {
            let arg = prop(prop(node, "arguments"), "0")
            if kind(arg) == "NewExpression" &&
              symbol(prop(arg, "callee")).has_prefix(
                "_M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE",
              ) {
              let items = prop(prop(arg, "arguments"), "0")
              if kind(items) == "ArrayExpression" {
                let entries = @bridge.entries(prop(items, "elements"))
                if entries.all(v => kind(v) == "Identifier" || key(v) is Some(_)) {
                  for v in entries {
                    if kind(v) == "Identifier" {
                      uses[symbol(v)] = v
                    }
                  }
                }
              }
            }
          }
        _ => ()
      }
      for child in nodes(node) {
        visit(child)
      }
    }
    for statement in @bridge.entries(prop(block, "body")) {
      visit(statement)
    }
    for name, pair in declarations {
      guard counts.get(name) == Some(2) &&
        uses.get(name) is Some(use_site) &&
        key(pair) is Some(label) else {
        continue
      }
      self.field_keys[field(use_site, "start")] = self.raw(label)
      self.field_values[field(pair, "start")] = prop(
        prop(prop(pair, "properties"), "1"),
        "value",
      )
    }
  }
  scan(tree)
}
