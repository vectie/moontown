///|
/// Required object access on typed model inputs. Keep get for optional chains.
pub fn required(target : @bridge.V, key : String) -> @bridge.V {
  target.get_with_string(key)
}
