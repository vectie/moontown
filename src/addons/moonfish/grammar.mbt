///|
/// Grammar constrains wire format only. The model still selects both legs,
/// horizons, paper and hypothesis. The executable validates dimensions,
/// chronology and evidence independently of the inference server.
fn structured(prompt : String, arm : Int32, papers : Int32) -> String raise {
  guard @json.parse(prompt) is Object(fields) else { fail("Bad request") }
  let binary : Json = { "type": "integer", "enum": [0, 1] }
  let signal : Json = { "type": "string", "enum": signals }
  let props : Map[String, Json] = {
    "a": if arm == 0 {
      signal
    } else {
      { "type": "string", "enum": ["new"] }
    },
    "b": signal,
    "x": binary,
    "y": binary,
    "exit": { "type": "string", "enum": ["1330", "1430"] },
    "metric": { "type": "string", "enum": ["win", "loss", "stress"] },
    "direction": { "type": "integer", "enum": [1, -1] },
  }
  if arm == 1 {
    props["paper"] = {
      "type": "integer",
      "enum": Array::makei(papers, i => i + 1),
    }
    props["gap"] = { "type": "string" }
    props["formula"] = {
      "type": "array",
      "minItems": 4,
      "maxItems": 4,
      "items": {
        "type": "string",
        "enum": [
          "O", "H", "L", "C", "V", "PO", "PH", "PL", "PC", "PV", "D", "T",
        ],
      },
    }
    props["lookback"] = {
      "type": "integer",
      "enum": Array::makei(16, i => 5 + i),
    }
    props["percentile"] = {
      "type": "integer",
      "enum": Array::makei(51, i => 25 + i),
    }
  }
  props["reason"] = { "type": "string" }
  fields["response_format"] = {
    "type": "json_schema",
    "json_schema": {
      "name": "market_hypothesis",
      "strict": true,
      "schema": {
        "type": "object",
        "properties": Json::object(props),
        "required": props.keys().collect(),
        "additionalProperties": false,
      },
    },
  }
  Json::object(fields).stringify() + "\n"
}
