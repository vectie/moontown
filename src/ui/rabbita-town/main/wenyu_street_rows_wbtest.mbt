///|
test "installation filtering preserves snapshot identity and refreshes district readiness" {
  let items : Array[@energy_valley_contract.Installation] = []
  let calls = Ref(0)
  let filter = fn() {
    calls.val += 1
    []
  }
  let first = wenyu_visible_installations(items, false, filter)
  let second = wenyu_visible_installations(items, false, filter)
  assert_eq(calls.val, 1)
  assert_true(physical_equal(first, second))
  ignore(wenyu_visible_installations(items, true, filter))
  assert_eq(calls.val, 2)
  ignore(wenyu_visible_installations(items.copy(), true, filter))
  assert_eq(calls.val, 3)
}
