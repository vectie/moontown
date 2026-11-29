// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn vitality_dashboard_points_flow_label(model : Model) -> String {
  ignore(model)
  "积分服务未接入"
}

///|
fn vitality_dashboard_broadcast_label(model : Model) -> String {
  ignore(model)
  "暂无已发布成果记录"
}
