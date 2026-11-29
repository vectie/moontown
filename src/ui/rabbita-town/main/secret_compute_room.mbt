///|
#derive(Debug, Eq, FromJson)
priv struct SecretComputeAuthority {
  agent_boundary : String
  local_control_plane : String
  claim : String
}

///|
#derive(Debug, Eq, FromJson)
priv struct SecretComputeActiveTarget {
  app_type : String
  provider_label : String
}

///|
#derive(Debug, Eq, FromJson)
priv struct SecretComputeGateway {
  state : String
  active_targets : Array[SecretComputeActiveTarget]
  model_count : Int32
}

///|
#derive(Debug, Eq, FromJson)
priv struct SecretComputeMachine {
  id : String
  label : String
  state : String
  architecture : String
  accelerator_count : Int32
  memory_total_mib : Int32
  memory_free_mib : Int32
  healthy : Bool
  running_workloads : Int32
  observed_at_unix_ms : String
  metrics_reported : Bool?
}

///|
#derive(Debug, Eq, FromJson)
priv struct SecretComputeLocalCluster {
  configured : Bool
  state : String
  machines : Array[SecretComputeMachine]
}

///|
#derive(Debug, Eq, FromJson)
priv struct SecretComputeRemoteRoute {
  id : String
  label : String
  state : String
  evidence : String
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_value")
#derive(Debug, Eq, FromJson)
priv struct SecretComputeRoomProjection {
  schema : String
  mode : String
  observed_at : String
  authority : SecretComputeAuthority
  gateway : SecretComputeGateway
  local_cluster : SecretComputeLocalCluster
  remote_routes : Array[SecretComputeRemoteRoute]
  scope : SecretComputeAccountScope?
}

///|
#derive(Debug, Eq, FromJson)
priv struct SecretComputeOrganization {
  id : String
  label : String
}

///|
#derive(Debug, Eq, FromJson)
priv struct SecretComputeAccountScope {
  state : String
  audience : String?
  account : SecretComputeAccount?
  organizations : Array[SecretComputeOrganization]
}

///|
#derive(Debug, Eq, FromJson)
priv struct SecretComputeAccount {
  user_id : String
  display_name : String
}

///|
fn secret_compute_room_fallback() -> SecretComputeRoomProjection {
  {
    schema: "moontown.secret-compute-room.v1",
    mode: "unavailable",
    observed_at: "",
    scope: None,
    authority: {
      agent_boundary: "MoonGate",
      local_control_plane: "LunaNexa",
      claim: "read-only redacted projection",
    },
    gateway: { state: "not-observed", active_targets: [], model_count: 0, },
    local_cluster: { configured: false, state: "not-configured", machines: [], },
    remote_routes: [],
  }
}

///|
fn secret_compute_room_projection_valid(
  projection : SecretComputeRoomProjection,
) -> Bool {
  projection.schema == "moontown.secret-compute-room.v1" &&
  projection.authority.agent_boundary == "MoonGate" &&
  projection.authority.local_control_plane == "LunaNexa" &&
  projection.local_cluster.machines.length() <= 64 &&
  projection.remote_routes.length() <= 16 &&
  projection.local_cluster.machines.all(machine => {
    !machine.id.trim().is_empty() &&
    !machine.label.trim().is_empty() &&
    machine.accelerator_count >= 0 &&
    machine.memory_total_mib >= 0 &&
    machine.memory_free_mib >= 0 &&
    machine.memory_free_mib <= machine.memory_total_mib
  }) &&
  projection.remote_routes.all(route => {
    !route.id.trim().is_empty() && !route.label.trim().is_empty()
  })
}

///|
fn parse_secret_compute_room_projection_text(
  text : String,
) -> SecretComputeRoomProjection {
  if text.is_empty() {
    return secret_compute_room_fallback()
  }
  let json = @json.parse(text) catch {
    _ => return secret_compute_room_fallback()
  }
  let projection : SecretComputeRoomProjection = @json.from_json(json) catch {
    _ => return secret_compute_room_fallback()
  }
  if secret_compute_room_projection_valid(projection) {
    projection
  } else {
    secret_compute_room_fallback()
  }
}

///|
fn parse_bootstrap_secret_compute_room_projection() -> SecretComputeRoomProjection {
  let projection = parse_secret_compute_room_projection_text(
    load_bootstrap_secret_compute_room_json(),
  )
  // An older server's host-wide inventory is not account-owned compute.
  if projection.scope is None {
    secret_compute_room_fallback()
  } else {
    projection
  }
}

///|
fn render_compute_account_scope(
  projection : SecretComputeRoomProjection,
) -> @rabbita.Html {
  let state = projection.scope.map(s => s.state).unwrap_or("not-configured")
  let account = match projection.scope {
    Some(scope) => scope.account
    None => None
  }
  let audience = projection.scope
    .map(s => s.audience.unwrap_or("personal"))
    .unwrap_or("personal")
  let title = match audience {
    "public" => "公共小镇 · Trial"
    "admin" => "全部算力"
    _ =>
      account
      .map(a => a.display_name + " · 我的算力")
      .unwrap_or("我的算力")
  }
  let message = match state {
    "public-demo" => "2 台 Trial · 非实时数据"
    "bound" =>
      if projection.local_cluster.machines.is_empty() {
        "暂无授权机器"
      } else if audience == "admin" {
        "\{projection.local_cluster.machines.length()} 台平台机器"
      } else {
        "\{projection.local_cluster.machines.length()} 台授权机器"
      }
    "sign-in-required" => "登录后查看算力"
    "select-organization" => "选择要查看的组织。"
    "access-denied" => "当前账户没有此组织的机器访问权限。"
    "not-configured" => "统一账户尚未接入。"
    _ => "暂时无法同步账户算力，稍后自动重试。"
  }
  let choices = projection.scope.map(s => s.organizations).unwrap_or([])
  section(class="building-interior-panel compute-account-scope", [
    h2(title),
    p(message),
    render_shared_account_entry(state),
    div(
      class="compute-account-organizations",
      choices.map(choice => {
        a(
          class="building-interior-exit",
          href="./index.html?layer=compute&compute-organization=" + choice.id,
          choice.label,
        )
      }),
    ),
    if current_browser_query_param("compute-organization") != "" {
      a(
        class="building-interior-exit",
        href="./index.html?layer=compute",
        "切换组织",
      )
    } else {
      @html.nothing
    },
  ])
}

///|
fn secret_compute_state_class(state : String) -> String {
  match state.to_lower() {
    "reachable" | "observed" | "active" | "ready" => " is-ready"
    "unreachable" | "unavailable" | "retired" => " is-offline"
    "unhealthy" => " is-offline"
    _ => " is-unknown"
  }
}

///|
fn secret_compute_state_label(state : String) -> String {
  match state.to_lower() {
    "public-demo" => "公共展示"
    "reachable" => "可达"
    "observed" => "已观测"
    "active" => "活跃"
    "ready" => "就绪"
    "not-observed" => "未观测"
    "not-configured" => "待接入"
    "unreachable" => "不可达"
    "unavailable" => "不可用"
    "unhealthy" => "不健康"
    "bound" => "已绑定"
    "sign-in-required" => "请登录"
    "identity-unavailable" => "账户暂不可用"
    "select-organization" => "选择组织"
    "access-denied" => "无算力授权"
    "unknown" => "状态未上报"
    "delayed" => "心跳延迟"
    "provisioning" => "准备中"
    "completed" | "cancelled" => "已结束"
    other => other
  }
}

///|
fn render_secret_compute_status(state : String) -> @rabbita.Html {
  span(class="compute-room-state" + secret_compute_state_class(state), [
    span(
      class="compute-room-state-dot",
      attrs=@html.Attrs::build().aria_hidden("true"),
      "",
    ),
    span(secret_compute_state_label(state)),
  ])
}

///|
fn secret_compute_memory_label(machine : SecretComputeMachine) -> String {
  if machine.memory_total_mib <= 0 {
    "显存未上报"
  } else {
    "\{machine.memory_free_mib / 1024} / \{machine.memory_total_mib / 1024} GiB 空闲"
  }
}

///|
fn secret_compute_workload_label(machine : SecretComputeMachine) -> String {
  if machine.metrics_reported == Some(false) {
    "工作负载未上报"
  } else {
    "已上报工作负载：\{machine.running_workloads}"
  }
}

///|
fn secret_compute_machine_by_id(
  machines : Array[SecretComputeMachine],
  id : String,
) -> SecretComputeMachine? {
  for machine in machines {
    if machine.id == id {
      return Some(machine)
    }
  }
  None
}

///|
fn secret_compute_route_by_id(
  routes : Array[SecretComputeRemoteRoute],
  id : String,
) -> SecretComputeRemoteRoute? {
  for route in routes {
    if route.id == id {
      return Some(route)
    }
  }
  None
}

///|
fn render_secret_compute_evidence(
  projection : SecretComputeRoomProjection,
  selected : String,
) -> @rabbita.Html {
  let selected_machine = secret_compute_machine_by_id(
    projection.local_cluster.machines,
    selected,
  )
  let selected_route = secret_compute_route_by_id(
    projection.remote_routes,
    selected,
  )
  let title = if selected == "moongate" {
    "MoonGate 连接网关"
  } else {
    match selected_machine {
      Some(machine) => machine.label
      None =>
        selected_route.map(route => route.label).unwrap_or("选择连接对象")
    }
  }
  let detail = if selected == "moongate" {
    "本地机器 / 远程模型"
  } else {
    match selected_machine {
      Some(machine) =>
        if machine.metrics_reported == Some(false) {
          machine.architecture
        } else {
          "\{machine.architecture} · \{machine.accelerator_count} 个加速器"
        }
      None => if selected_route is Some(_) { "远程模型路由" } else { "" }
    }
  }
  aside(
    class="compute-evidence-panel",
    attrs=@html.Attrs::build().aria_live("polite"),
    [
      div(class="compute-evidence-copy", [
        h2(title),
        render_secret_compute_status(
          if selected == "moongate" {
            projection.gateway.state
          } else {
            selected_machine
            .map(machine => machine.state)
            .unwrap_or(
              selected_route.map(route => route.state).unwrap_or("not-observed"),
            )
          },
        ),
        if detail.is_empty() {
          @html.nothing
        } else {
          p(detail)
        },
        if selected_machine is Some(_) {
          p(class="spatial-data-badge", "物理位置未绑定")
        } else if selected_route is Some(_) {
          p(class="spatial-data-badge", "外部服务")
        } else {
          @html.nothing
        },
        match selected_machine {
          Some(machine) =>
            div(class="compute-key-facts", [
              p("显存：\{secret_compute_memory_label(machine)}"),
              p(secret_compute_workload_label(machine)),
              if machine.metrics_reported == Some(false) {
                p("健康状态未上报")
              } else if !machine.healthy {
                p(class="spatial-work-warning", "健康检查异常")
              } else {
                @html.nothing
              },
            ])
          None => @html.nothing
        },
        p(
          class="compute-observation-time",
          if projection.observed_at.is_empty() {
            "尚无观测快照"
          } else {
            "快照时间：\{projection.observed_at}"
          },
        ),
      ]),
      render_advanced_details("连接与观测详情", [
        match selected_route {
          Some(route) => p(route.evidence)
          None => @html.nothing
        },
        p(
          "提供方选择、绑定验证和执行授权分别记录；连接可用不代表工作已执行。",
        ),
        @html.dl(class="compute-evidence-facts", [
          div([
            @html.dt("代理网关"),
            @html.dd(projection.authority.agent_boundary),
          ]),
          div([
            @html.dt("集群管理"),
            @html.dd(projection.authority.local_control_plane),
          ]),
          div([@html.dt("数据范围"), @html.dd(projection.authority.claim)]),
          div([
            @html.dt("观测时间"),
            @html.dd(
              if projection.observed_at.is_empty() {
                "No fresh snapshot"
              } else {
                projection.observed_at
              },
            ),
          ]),
        ]),
      ]),
    ],
  )
}

///|
fn render_secret_compute_room(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  let projection = parse_bootstrap_secret_compute_room_projection()
  let return_label = if model.spatial_compute_return_reference {
    "↑ 返回未来中心"
  } else {
    match model.town_spatial_layer {
      Underground(Some(building)) => "↑ 返回 \{building.name}"
      _ => "↑ 返回小镇"
    }
  }
  @html.main_(class="secret-compute-room", [
    div(class="compute-room-ambient ambient-a", ""),
    div(class="compute-room-ambient ambient-b", ""),
    header(class="compute-room-header", [
      div(class="compute-room-title", [
        p(class="compute-kicker", "小镇 / 地下"),
        h1("算力中心"),
        p(class="spatial-data-badge", "只读"),
      ]),
      div(class="compute-room-header-actions", [
        render_secret_compute_status(
          projection.scope.map(s => s.state).unwrap_or("not-configured"),
        ),
        button(
          class="compute-room-exit",
          title=return_label,
          on_click=dispatch(CloseSecretComputeRoom),
          attrs=@html.Attrs::build().aria_label(return_label),
          town_ui_label("back", "返回"),
        ),
      ]),
    ]),
    div(class="compute-room-content", [
      render_compute_spatial_stage(model, projection),
      div(class="compute-room-sidebar", [
        render_compute_account_scope(projection),
        if spatial_scene_selected(model) is Some({ scope: "design", .. }) {
          render_spatial_design_inspector(model)
        } else {
          render_secret_compute_evidence(
            projection,
            model.secret_compute_room_selected_id,
          )
        },
        render_spatial_work_journey(dispatch, model),
        render_advanced_details(
          "基础设施权限说明",
          compact_label="权限说明",
          [
            div(class="compute-room-boundary-note", [
              @html.strong("机密边界"),
              span(
                "仅展示统一账户获授权的资源；机器归属由 LunaNexa 校验。尚无账户级 MoonGate 路由接口时不展示宿主机模型。物理机柜位置与未提供的监控指标保持未绑定。",
              ),
            ]),
          ],
        ),
      ]),
    ]),
    render_spatial_overlays(dispatch, model),
  ])
}
