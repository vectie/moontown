///|
/// src/ui/rabbita-town/account_demo_fixtures.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__b_a_s_e : @bridge.V = @bridge.list([
    @bridge.value("town.public.explore"),
    @bridge.value("town.public.discover"),
  ])
  let v__p_a_i_d : @bridge.V = @bridge.list(
    @bridge.spread([
      @bridge.call(@bridge.global("Array"), "from", [v__b_a_s_e]),
      @bridge.list([@bridge.value("agent.personal.use")]),
      @bridge.list([@bridge.value("workspace.personal.manage")]),
      @bridge.list([@bridge.value("marketplace.action.use")]),
      @bridge.list([@bridge.value("billing.personal.manage")]),
    ]),
  )
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("account previews preserve canonical identity invariants"),
    @bridge.value(() => {
      let group_419 : @bridge.V = @bridge.get(bindings, "ACCOUNT_DEMO_FIXTURES")
      let v_visitor : @bridge.V = @bridge.get(group_419, "visitor")
      let v_paid : @bridge.V = @bridge.get(group_419, "paid")
      let v_enterprise : @bridge.V = @bridge.get(group_419, "enterprise")
      let v_admin : @bridge.V = @bridge.get(group_419, "admin")
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_visitor, "entitlements"),
        v__b_a_s_e,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_paid, "entitlements"),
        v__p_a_i_d,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_visitor, "visitor"),
        @bridge.value(true),
      ])
      |> ignore
      for
        item_611 in @bridge.entries(
          @bridge.list([v_paid, v_enterprise, v_admin]),
        ) {
        let v_account : @bridge.V = item_611
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_account, "visitor"),
          @bridge.value(false),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_enterprise, "tenant_choices"), "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_enterprise, "tenant_choices"),
            @bridge.text(@bridge.value(0)),
          ),
          "tenant_id",
        ),
        @bridge.get(v_enterprise, "active_tenant_id"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_admin, "plan"),
        @bridge.value("paid"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_admin, "active_tenant_id"),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_admin, "tenant_choices"),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "enterprise and admin previews include policy-derived entitlements",
    ),
    @bridge.value(() => {
      let group_1075 : @bridge.V = @bridge.get(
        bindings, "ACCOUNT_DEMO_FIXTURES",
      )
      let v_enterprise : @bridge.V = @bridge.get(group_1075, "enterprise")
      let v_admin : @bridge.V = @bridge.get(group_1075, "admin")
      for item_1123 in @bridge.entries(v__p_a_i_d) {
        let v_entitlement : @bridge.V = item_1123
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(@bridge.get(v_enterprise, "entitlements"), "includes", [
            v_entitlement,
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(@bridge.get(v_admin, "entitlements"), "includes", [
            v_entitlement,
          ]),
        ])
        |> ignore
      }
      for
        item_1280 in @bridge.entries(
          @bridge.list([
            @bridge.value("workspace.team.use"),
            @bridge.value("agent.shared.use"),
            @bridge.value("organization.members.manage"),
          ]),
        ) {
        let v_entitlement : @bridge.V = item_1280
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(@bridge.get(v_enterprise, "entitlements"), "includes", [
            v_entitlement,
          ]),
        ])
        |> ignore
      }
      for
        item_1467 in @bridge.entries(
          @bridge.list([
            @bridge.value("platform.admin.access"),
            @bridge.value("platform.users.manage"),
            @bridge.value("platform.health.manage"),
          ]),
        ) {
        let v_entitlement : @bridge.V = item_1467
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(@bridge.get(v_admin, "entitlements"), "includes", [
            v_entitlement,
          ]),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
