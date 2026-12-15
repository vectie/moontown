///|
test "examples are strictly trailing and anonymous" {
  let rows : Array[Json] = Array::makei(25, i => {
    (
      {
        "bars": {
          "600002.SH": [i],
          "600001.SH": [i],
          "600000.SH": [i],
          "000001.SZ": [i],
        },
      } : Json)
  })
  guard examples(rows, 24, 0) is Array(sample) else { fail("No sample") }
  assert_eq(sample.length(), 24)
  assert_true(sample[0] is [0] && sample[23] is [23])
  assert_false(
    character_question(Json::array(sample), Json::null()).contains("600002"),
  )
  rows[24] = { "bars": {} }
  assert_eq(examples(rows, 24, 0), Json::array(sample))
}

///|
test "only matured feedback is visible to the next generation" {
  let item : Json = {
    "last_mark": "2026-11-12",
    "evidence": Array::make(
      5,
      ({ "scores": { "n": 3, "kept": 1, "correct": 2 } } : Json),
    ),
    "summary": {
      "age": {},
      "period": {},
      "cells": [],
      "day3": {},
      "chosen": {},
      "first_opposite": [],
      "active": 1,
      "eligible": 1,
    },
  }
  let r : Json = {
    "blocks": [item, item, { "secret": "later" }, { "secret": "later" }],
  }
  let value = character_feedback(Json::null(), r, { "day": "2026-11-13" })
  assert_true(value is { "control": 0, "variant": 10, .. })
  assert_false(value.stringify().contains("secret"))
  assert_true(
    (Some(character_feedback(Json::null(), r, { "day": "2026-11-11" })) catch {
      _ => None
    })
    is None,
  )
}

///|
test "renaming or swapping formula components cannot generate another reward" {
  let first : Json = {
    "program": [
      ["x", "lag", "c", 3],
      ["a", "gt", "c", "x"],
      ["b", "lt", "c", "o"],
    ],
  }
  let second : Json = {
    "program": [
      ["renamed", "lag", "c", 3],
      ["b", "gt", "c", "renamed"],
      ["a", "lt", "c", "o"],
    ],
  }
  assert_eq(character_pair(first), character_pair(second))
  assert_eq(stock_accuracy(0, 0), "—")
  assert_eq(stock_accuracy(2, 3), "66.67%")
}

///|
test "interaction review removes outcomes crossing the next signal window" {
  let flags : Json = {
    "a": false,
    "b": true,
    "up": true,
    "longer": false,
    "older": false,
    "rise": true,
    "rising5": true,
    "volume": true,
    "gap": false,
    "move": false,
  }
  let event : Json = { "sh": { "flags": flags, "win": true } }
  let report : Json = {
    "h": 3,
    "blocks": Array::make(4, ({ "evidence": Array::make(5, event) } : Json)),
  }
  assert_eq(stock_test_window([report, report], "sh", purge=true).size, 36)
  assert_eq(stock_test_window([report, report], "sh", purge=false).size, 40)
}

///|
test "an abstention has no claimed cycle or reversal forecast" {
  let a : Json = { "600001.SH": [0, 0, 0, 0] }
  let b : Json = { "600001.SH": [1, 6, 2, 0] }
  let c : Json = { "600001.SH": [-1, 10, 3, 1] }
  assert_true(
    character_csv("2026-12-11", [a, b, c]).contains(
      "600001.SH,未判断,,,,向上,6,2,否,向下,10,3,是",
    ),
  )
}
