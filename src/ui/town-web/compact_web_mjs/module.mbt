///|
/// The browser-only visitor specializes calls generated for the bridge package.
/// It never scans strings, comments, HTML or user-supplied code for expressions.
priv struct UnitSource {
  code : String
  cells : Bool
  shared : Bool
  equipment : Bool
  field_keys : Map[Int32, String]
  field_values : Map[Int32, @bridge.V]
  patches : Map[Int32, String]
  installers : Map[String, @bridge.V]
}

///|
fn prop(node : @bridge.V, key : String) -> @bridge.V {
  @bridge.get(node, key)
}

///|
fn kind(node : @bridge.V) -> String {
  @bridge.text(prop(node, "type"))
}

///|
fn symbol(node : @bridge.V) -> String {
  @bridge.text(prop(node, "name"))
}

///|
fn field(node : @bridge.V, key : String) -> Int32 {
  @bridge.number(prop(node, key)).to_int()
}

///|
fn UnitSource::raw(self : UnitSource, node : @bridge.V) -> String {
  self.code[field(node, "start"):field(node, "end")].to_owned()
}

///|
fn UnitSource::literal(self : UnitSource, node : @bridge.V) -> String? {
  guard kind(node) == "NewExpression" &&
    symbol(prop(node, "callee")).has_prefix(
      "_M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE",
    ) else {
    return None
  }
  let array = prop(prop(node, "arguments"), "0")
  guard kind(array) == "ArrayExpression" else { return None }
  let fields = []
  for field in @bridge.entries(prop(array, "elements")) {
    if self.equipment && kind(field) == "Identifier" {
      let binding = symbol(field)
      if self.field_keys.get(@bridge.number(prop(field, "start")).to_int())
        is Some(key) {
        fields.push(key + ":" + binding)
      } else {
        fields.push("[" + binding + "._0]:" + binding + "._1")
      }
      continue
    }
    guard kind(field) == "ObjectExpression" else { return None }
    let pair = prop(field, "properties")
    guard @bridge.number(prop(pair, "length")).to_int() == 2 &&
      symbol(prop(prop(pair, "0"), "key")) == "_0" &&
      symbol(prop(prop(pair, "1"), "key")) == "_1" else {
      return None
    }
    let key = prop(prop(pair, "0"), "value")
    guard kind(key) == "Literal" &&
      @bridge.text(prop(key, "value")) != "__proto__" else {
      return None
    }
    fields.push(
      self.raw(key) + ":" + self.rewrite(prop(prop(pair, "1"), "value")),
    )
  }
  Some("({" + fields.join(",") + "})")
}

///|
fn arguments(text : String) -> String {
  if text.has_prefix("[") && text.has_suffix("]") {
    text[1:text.length() - 1].to_owned()
  } else {
    "..." + text
  }
}

///|
fn UnitSource::specialize(
  self : UnitSource,
  node : @bridge.V,
  parts : Array[String],
) -> String? {
  let name = symbol(prop(node, "callee"))
  let tag = match name.strip_prefix("_M0FP36vectie14moontown_2dweb6bridge") {
    Some(_) as tag => tag
    None =>
      name.strip_prefix("_M0FP36vectie14moontown_2dweb18equipment__support")
  }
  guard tag is Some(op) else { return None }
  let args = prop(node, "arguments")
  let first = prop(args, "0")
  let second = prop(args, "1")
  let a = parts.get(1).unwrap_or("")
  let b = parts.get(2).unwrap_or("")
  let c = parts.get(3).unwrap_or("")
  if self.equipment {
    match op.to_owned() {
      "3get" | "8required" if a == "bindings" &&
        b == "\"Rend\"" &&
        self.code.contains("\"Rend\": townImport0") =>
        return Some("townImport0")
      "3get" | "8required" => {
        let key = if symbol(prop(second, "callee")) ==
          "_M0FP36vectie14moontown_2dweb6bridge4text" {
          self.rewrite(prop(prop(second, "arguments"), "0"))
        } else {
          b
        }
        let access = if op == "8required" ||
          a == "Math" ||
          a == "townImport0" ||
          a == "bindings" {
          "["
        } else {
          "?.["
        }
        return Some("(" + a + access + key + "])")
      }
      "7protect" if kind(first) == "ArrowFunctionExpression" &&
        kind(second) == "ArrowFunctionExpression" =>
        return Some(
          "(()=>{try{(" + a + ")()}catch(cause){(" + b + ")(cause)}})()",
        )
      "4kind" => return Some("(typeof " + a + ")")
      "6spread" if kind(first) == "ArrayExpression" => {
        let pieces : Array[String] = []
        for chunk in @bridge.entries(prop(first, "elements")) {
          let expr = self.rewrite(chunk)
          if symbol(prop(chunk, "callee")) ==
            "_M0FP36vectie14moontown_2dweb6bridge4list" &&
            expr.has_prefix("[") {
            if expr != "[]" {
              pieces.push(arguments(expr))
            }
          } else if expr.has_prefix("(Array)[\"from\"](") &&
            expr.has_suffix(")") {
            pieces.push("...(" + expr[16:expr.length() - 1].to_owned() + ")")
          } else {
            pieces.push("...(" + expr + ")")
          }
        }
        return Some("[" + pieces.join(",") + "]")
      }
      "9defaulted" if kind(first) == "Identifier" =>
        return Some("(" + a + "===void 0?(" + b + ")():" + a + ")")
      "4text" if kind(first) == "Literal" =>
        return Some(
          @bridge.text(
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.value(@bridge.text(prop(first, "value"))),
            ]),
          ),
        )
      _ => ()
    }
  }
  match op.to_owned() {
    "3get" if kind(second) == "Literal" || kind(second) == "Identifier" =>
      Some("(" + a + "?.[" + b + "])")
    "3put" => Some("(" + a + "[" + b + "]=" + c + ")")
    "4call" => Some("(" + a + ")[" + b + "](" + arguments(c) + ")")
    "6invoke" => {
      let fn_ref = if kind(first) == "Identifier" { a } else { "(0," + a + ")" }
      Some(fn_ref + "(" + arguments(b) + ")")
    }
    "9construct" => Some("new (" + a + ")(" + arguments(b) + ")")
    "6global" if kind(first) == "Literal" => {
      let key = @bridge.text(prop(first, "value"))
      if [
          "undefined", "String", "Number", "Boolean", "Object", "Array", "Promise",
          "Error", "Proxy", "Reflect", "JSON", "Set", "Math", "Map", "Infinity",
          "RegExp", "Int32Array", "Float64Array", "Uint8Array", "Float32Array", "Date",
          "Blob", "URL", "URLSearchParams", "window", "document", "requestAnimationFrame",
          "setTimeout", "clearTimeout", "performance",
        ].contains(key) {
        Some(key)
      } else {
        None
      }
    }
    "6number" => Some("(+" + a + ")")
    "5truth" => Some("(!!" + a + ")")
    "4text" => Some("String(" + a + ")")
    "4list" => Some(a)
    "6object" => self.literal(first)
    "7compare" if ["\"<\"", "\">\"", "\"<=\"", "\">=\""].contains(c) =>
      Some("(" + a + c[1:c.length() - 1].to_owned() + b + ")")
    "5equal" => Some("(" + a + "===" + b + ")")
    "3add" => Some("(" + a + " + " + b + ")")
    "11alternative" => Some("(" + a + "||(" + b + ")())")
    "8or__else" => Some("(" + a + "??(" + b + ")())")
    "9and__then" => Some("(" + a + "&&(" + b + ")())")
    _ => None
  }
}

///|
fn nodes(node : @bridge.V) -> Array[@bridge.V] {
  let children : Array[@bridge.V] = []
  for
    part in @bridge.entries(
      @bridge.call(@bridge.global("Object"), "values", [node]),
    ) {
    if @bridge.truth(@bridge.call(@bridge.global("Array"), "isArray", [part])) {
      for item in @bridge.entries(part) {
        if @bridge.present(prop(item, "type")) {
          children.push(item)
        }
      }
    } else if @bridge.present(prop(part, "type")) {
      children.push(part)
    }
  }
  children
}

///|
fn UnitSource::rewrite(self : UnitSource, node : @bridge.V) -> String {
  if self.equipment {
    if self.field_values.get(field(node, "start")) is Some(value) {
      return self.rewrite(value)
    }
    if self.patches.get(field(node, "start")) is Some(code) {
      return code
    }
    if self.special_cell(node) is Some(code) {
      return code
    }
  }
  if kind(node) == "NewExpression" {
    let ctor = symbol(prop(node, "callee"))
    if ctor.has_prefix("_M0TP36vectie14moontown_2dweb") &&
      (ctor.has_suffix("9HallState") || ctor.has_suffix("9TourState")) &&
      @bridge.entries(prop(node, "arguments")).all(v => {
        symbol(v) == "_M0FP36vectie14moontown_2dweb6bridge7missing"
      }) {
      return "({})"
    }
  }
  let children = nodes(node)
  let output = StringBuilder()
  let parts = []
  let mut cursor = field(node, "start")
  for item in children {
    let start = field(item, "start")
    if start < cursor {
      continue
    }
    let raw = if self.equipment &&
      (kind(node) == "BinaryExpression" || kind(node) == "UnaryExpression") &&
      ["-", "*", "/", "%", "**"].contains(@bridge.text(prop(node, "operator"))) &&
      symbol(prop(item, "callee")) ==
      "_M0FP36vectie14moontown_2dweb6bridge6number" {
      "(" + self.rewrite(prop(prop(item, "arguments"), "0")) + ")"
    } else {
      self.rewrite(item)
    }
    let next = if [
        "ConditionalExpression", "LogicalExpression", "AssignmentExpression", "BinaryExpression",
        "SequenceExpression",
      ].contains(kind(item)) &&
      kind(node) == "CallExpression" {
      "(" + raw + ")"
    } else {
      raw
    }
    output.write_string(self.code[cursor:start].to_owned())
    output.write_string(next)
    if kind(node) == "CallExpression" {
      parts.push(next)
    }
    cursor = field(item, "end")
  }
  if kind(node) == "CallExpression" &&
    self.specialize(node, parts) is Some(value) {
    return value
  }
  output.write_string(self.code[cursor:field(node, "end")].to_owned())
  output.to_string()
}

///|
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let compact = (code : String) => {
    guard code.has_prefix("// Generated from src/ui/town-web/") else {
      abort("Expected linked MoonBit browser entry")
    }
    let tree = @bridge.invoke(prop(bindings, "parse"), [
      @bridge.value(code),
      @bridge.object([
        ("sourceType", @bridge.value("module")),
        ("ecmaVersion", @bridge.value("latest")),
      ]),
    ])
    let equipment = code.has_prefix(
      "// Generated from src/ui/town-web/equipment_",
    )
    let shared = equipment &&
      !code.has_prefix(
        "// Generated from src/ui/town-web/equipment_rendering_js/",
      ) &&
      code.contains("_M0FP36vectie14moontown_2dweb17equipment__shapes")
    let src : UnitSource = {
      code,
      equipment,
      shared,
      cells: !code.contains("_State_0"),
      field_keys: {},
      field_values: {},
      patches: {},
      installers: {},
    }
    if equipment {
      src.prepare_fields(tree)
      src.prepare(tree)
    }
    let prefix = if shared {
      "import * as equipmentRenderer from './equipment-rendering.js'\n"
    } else {
      ""
    }
    let result = @bridge.invoke(prop(bindings, "transformSync"), [
      @bridge.value(prefix + src.rewrite(tree)),
      @bridge.object([
        (
          "mangleProps",
          @bridge.construct(@bridge.global("RegExp"), [@bridge.value("^slot_")]),
        ),
        ("minify", @bridge.value(true)),
        ("treeShaking", @bridge.value(true)),
        ("charset", @bridge.value("utf8")),
        ("target", @bridge.value("es2022")),
        ("format", @bridge.value("esm")),
        ("legalComments", @bridge.value("none")),
      ]),
    ])
    if equipment {
      let minified = @bridge.invoke(prop(bindings, "minify_sync"), [
        @bridge.value(
          pool_literals(
            @bridge.text(prop(result, "code")),
            prop(bindings, "parse"),
          ),
        ),
        @bridge.object([
          ("module", @bridge.value(true)),
          ("ecma", @bridge.value(2022)),
          ("compress", @bridge.object([("passes", @bridge.value(3))])),
        ]),
      ])
      let compacted = @bridge.text(prop(minified, "code"))
      if compacted.length() < 3000 {
        return compacted + "\n"
      }
      let pooled = pool_properties(compacted, prop(bindings, "parse"))
      if pooled == compacted {
        return compacted + "\n"
      }
      let final_form = @bridge.invoke(prop(bindings, "minify_sync"), [
        @bridge.value(pooled),
        @bridge.object([
          ("module", @bridge.value(true)),
          ("ecma", @bridge.value(2022)),
          ("compress", @bridge.object([("passes", @bridge.value(3))])),
        ]),
      ])
      return @bridge.text(prop(final_form, "code")) + "\n"
    }
    @bridge.text(prop(result, "code"))
  }
  @bridge.object([("compact", @bridge.value(compact))])
}
