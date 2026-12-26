///|
async fn main {
  println(@runtime.command(@env.args()[1:].to_owned()))
}
