///|
/// Protect a browser operation with no result, forwarding any host exception
/// exactly once. The caller decides whether to report it or use local state.
pub fn protect(action : () -> Unit, failed : (@bridge.V) -> Unit) -> Unit {
  let _ : @bridge.V = @js.Error_::wrap(() => {
    action()
    @bridge.missing
  }) catch {
    @js.Error_(cause) => return failed(cause)
  }
}
