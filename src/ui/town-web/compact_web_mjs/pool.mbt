///|
/// Repeated material names, dimension labels, and math functions can occupy
/// several kilobytes per model. Deduplicate only literal *values* and pure
/// Math properties in compiled modules, never object keys or import paths.
fn pool_literals(code : String, parse : @bridge.V) -> String {
  let tree = @bridge.invoke(parse, [
    @bridge.value(code),
    @bridge.object([
      ("sourceType", @bridge.value("module")),
      ("ecmaVersion", @bridge.value("latest")),
    ]),
  ])
  let counts : Map[String, Int32] = Map([])
  let positions : Array[(Int32, Int32, String)] = []
  fn visit(node : @bridge.V, parent : String) -> Unit {
    let type_ = kind(node)
    let text = type_ == "Literal" &&
      @bridge.kind(prop(node, "value")) == "string" &&
      [
        "ArrayExpression", "ConditionalExpression", "CallExpression", "AssignmentExpression",
        "VariableDeclarator", "BinaryExpression", "NewExpression", "ReturnStatement",
      ].contains(parent)
    let math = type_ == "MemberExpression" &&
      !@bridge.truth(prop(node, "computed")) &&
      symbol(prop(node, "object")) == "Math"
    if text || math {
      let start = field(node, "start")
      let end = field(node, "end")
      if end - start >= 5 {
        let source = code[start:end].to_owned()
        counts[source] = counts.get(source).unwrap_or(0) + 1
        positions.push((start, end, source))
      }
    } else {
      for child in nodes(node) {
        visit(child, type_)
      }
    }
  }
  visit(tree, "")
  let names : Map[String, String] = Map([])
  let declarations = []
  let output = StringBuilder()
  let mut offset = 0
  for (start, end, source) in positions {
    let uses = counts[source]
    // Short-lived aliases compete with geometry variables for short names.
    // Reserve them for frequently repeated values to keep gzip sizes bounded.
    if uses >= 7 && (source.length() - 2) * (uses - 1) > 6 {
      if !names.contains(source) {
        let id = "__town_constant_" + names.length().to_string()
        declarations.push(id + "=" + source)
        names[source] = id
      }
      output.write_string(code[offset:start].to_owned())
      output.write_string(names[source])
      offset = end
    }
  }
  if declarations.is_empty() {
    return code
  }
  output.write_string(code[offset:].to_owned())
  "var " + declarations.join(",") + ";" + output.to_string()
}

///|
/// Share the most frequent public property names without changing them.
/// The property is still read from its original receiver on each access.
fn pool_properties(code : String, parse : @bridge.V) -> String {
  let tree = @bridge.invoke(parse, [
    @bridge.value(code),
    @bridge.object([
      ("sourceType", @bridge.value("module")),
      ("ecmaVersion", @bridge.value("latest")),
    ]),
  ])
  let counts : Map[String, Int32] = Map([])
  let offsets : Array[(Int32, String)] = []
  fn visit(node : @bridge.V) -> Unit {
    for child in nodes(node) {
      visit(child)
    }
    if kind(node) == "MemberExpression" &&
      !@bridge.truth(prop(node, "computed")) &&
      !@bridge.truth(prop(node, "optional")) {
      let property = prop(node, "property")
      let name = symbol(property)
      if kind(property) == "Identifier" && name.length() > 4 {
        let start = field(property, "start") - 1
        if code[start] == b'.'.to_uint16() {
          offsets.push((start, name))
          counts[name] = counts.get(name).unwrap_or(0) + 1
        }
      }
    }
  }
  visit(tree)
  let names : Map[String, String] = Map([])
  let declarations = []
  for i = offsets.length() - 1; i >= 0; i = i - 1 {
    let (_, name) = offsets[i]
    if !names.contains(name) && (name.length() - 4) * counts[name] > 28 {
      let variable = "__prop_" + name
      names[name] = variable
      declarations.push(variable + "=\"" + name + "\"")
    }
  }
  if names.is_empty() {
    return code
  }
  let output = StringBuilder()
  output.write_string("var " + declarations.join(",") + ";")
  let mut cursor = 0
  for (start, name) in offsets {
    if names.get(name) is Some(variable) {
      output.write_string(code[cursor:start].to_owned())
      output.write_string("[" + variable + "]")
      cursor = start + 1 + name.length()
    }
  }
  output.write_string(code[cursor:].to_owned())
  output.to_string()
}
