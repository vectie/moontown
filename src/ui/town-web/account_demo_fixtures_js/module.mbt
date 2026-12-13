///|
/// src/ui/rabbita-town/account_demo_fixtures.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__a_c_c_o_u_n_t__d_e_m_o__f_i_x_t_u_r_e_s : @bridge.V = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.object([
        (
          "visitor",
          @bridge.object([
            ("contract_id", @bridge.value("moontown.account-context.v1")),
            ("user_id", @bridge.value("visitor-preview")),
            ("display_name", @bridge.value("Visitor")),
            ("account_kind", @bridge.value("visitor")),
            ("plan", @bridge.value("visitor")),
            ("roles", @bridge.list([@bridge.value("member")])),
            (
              "entitlements",
              @bridge.list([
                @bridge.value("town.public.explore"),
                @bridge.value("town.public.discover"),
              ]),
            ),
            ("active_tenant_id", @bridge.null_value),
            ("active_tenant_name", @bridge.null_value),
            ("tenant_choices", @bridge.list([])),
            ("home_surface", @bridge.value("public-town")),
            ("visitor", @bridge.value(true)),
          ]),
        ),
        (
          "paid",
          @bridge.object([
            ("contract_id", @bridge.value("moontown.account-context.v1")),
            ("user_id", @bridge.value("paid-preview")),
            ("display_name", @bridge.value("MoonTown Member")),
            ("account_kind", @bridge.value("paid-user")),
            ("plan", @bridge.value("paid")),
            ("roles", @bridge.list([@bridge.value("member")])),
            (
              "entitlements",
              @bridge.list([
                @bridge.value("town.public.explore"),
                @bridge.value("town.public.discover"),
                @bridge.value("agent.personal.use"),
                @bridge.value("workspace.personal.manage"),
                @bridge.value("marketplace.action.use"),
                @bridge.value("billing.personal.manage"),
              ]),
            ),
            ("active_tenant_id", @bridge.null_value),
            ("active_tenant_name", @bridge.null_value),
            ("tenant_choices", @bridge.list([])),
            ("home_surface", @bridge.value("personal-town")),
            ("visitor", @bridge.value(false)),
          ]),
        ),
        (
          "enterprise",
          @bridge.object([
            ("contract_id", @bridge.value("moontown.account-context.v1")),
            ("user_id", @bridge.value("enterprise-preview")),
            ("display_name", @bridge.value("Enterprise Member")),
            ("account_kind", @bridge.value("enterprise")),
            ("plan", @bridge.value("enterprise")),
            (
              "roles",
              @bridge.list([
                @bridge.value("member"),
                @bridge.value("organization-admin"),
              ]),
            ),
            (
              "entitlements",
              @bridge.list([
                @bridge.value("town.public.explore"),
                @bridge.value("town.public.discover"),
                @bridge.value("agent.personal.use"),
                @bridge.value("workspace.personal.manage"),
                @bridge.value("marketplace.action.use"),
                @bridge.value("billing.personal.manage"),
                @bridge.value("workspace.team.use"),
                @bridge.value("agent.shared.use"),
                @bridge.value("organization.members.view"),
                @bridge.value("organization.usage.view"),
                @bridge.value("organization.compliance.view"),
                @bridge.value("town.content.publish"),
                @bridge.value("organization.manage"),
                @bridge.value("organization.members.manage"),
                @bridge.value("organization.billing.manage"),
              ]),
            ),
            ("active_tenant_id", @bridge.value("energy-labs")),
            ("active_tenant_name", @bridge.value("Energy Labs")),
            (
              "tenant_choices",
              @bridge.list([
                @bridge.object([
                  ("tenant_id", @bridge.value("energy-labs")),
                  ("tenant_name", @bridge.value("Energy Labs")),
                  ("plan", @bridge.value("enterprise")),
                  (
                    "roles",
                    @bridge.list([
                      @bridge.value("member"),
                      @bridge.value("organization-admin"),
                    ]),
                  ),
                ]),
              ]),
            ),
            ("home_surface", @bridge.value("enterprise-town")),
            ("visitor", @bridge.value(false)),
          ]),
        ),
        (
          "admin",
          @bridge.object([
            ("contract_id", @bridge.value("moontown.account-context.v1")),
            ("user_id", @bridge.value("admin-preview")),
            ("display_name", @bridge.value("District Operator")),
            ("account_kind", @bridge.value("admin")),
            ("plan", @bridge.value("paid")),
            (
              "roles",
              @bridge.list([
                @bridge.value("member"),
                @bridge.value("platform-admin"),
              ]),
            ),
            (
              "entitlements",
              @bridge.list([
                @bridge.value("town.public.explore"),
                @bridge.value("town.public.discover"),
                @bridge.value("agent.personal.use"),
                @bridge.value("workspace.personal.manage"),
                @bridge.value("marketplace.action.use"),
                @bridge.value("billing.personal.manage"),
                @bridge.value("town.content.publish"),
                @bridge.value("organization.manage"),
                @bridge.value("organization.members.manage"),
                @bridge.value("organization.billing.manage"),
                @bridge.value("platform.admin.access"),
                @bridge.value("platform.users.manage"),
                @bridge.value("platform.tenants.manage"),
                @bridge.value("platform.content.moderate"),
                @bridge.value("platform.analytics.view"),
                @bridge.value("platform.audit.view"),
                @bridge.value("platform.health.manage"),
              ]),
            ),
            ("active_tenant_id", @bridge.null_value),
            ("active_tenant_name", @bridge.null_value),
            ("tenant_choices", @bridge.list([])),
            ("home_surface", @bridge.value("admin-console")),
            ("visitor", @bridge.value(false)),
          ]),
        ),
      ]),
    ],
  )
  @bridge.object([
    ("ACCOUNT_DEMO_FIXTURES", v__a_c_c_o_u_n_t__d_e_m_o__f_i_x_t_u_r_e_s),
  ])
}
