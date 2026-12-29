///|
test "economic criteria require real conjuncts and cannot encode stock codes" {
  assert_true(
    econ_conditions_valid({
      "all": [["中标", "订单"], ["生效"]],
      "reason": "待核对",
      "unit": "skip",
    }),
  )
  assert_false(
    econ_conditions_valid({
      "all": [[]],
      "reason": "需订单",
      "unit": "above",
    }),
  )
  assert_false(
    econ_conditions_valid({
      "all": [["600001"]],
      "reason": "指定个股",
      "unit": "below",
    }),
  )
  assert_false(
    econ_conditions_valid({
      "all": [["销售"]],
      "reason": "待核对",
      "unit": "tomorrow",
    }),
  )
  assert_false(
    econ_valid({ "idea": "只凭标题", "weights": [1], "refute": "未知" }),
  )
}
