///|
/// Gateway-only classic script. The gateway replaces one JSON string
/// literal after identity verification. The static client remains unscoped.
#export_name("initialize")
pub fn initialize(_bindings : @js.Value) -> Unit {
  @js.globalThis.set_with_string(
    "__MOONTOWN_PUBLIC_PLATFORM",
    @js.Value::cast_from(true),
  )
  @js.globalThis.set_with_string(
    "__MOONTOWN_ACCOUNT_SCOPE",
    @js.Value::cast_from("__MOONTOWN_SCOPE_JSON__"),
  )
}
