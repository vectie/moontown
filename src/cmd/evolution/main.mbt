///|
async fn main {
  println(@lab.command(@env.args()[1:].to_owned()).stringify())
}
