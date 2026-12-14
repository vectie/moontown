///|
async fn main {
  try @headless_cli.run(@env.args()[1:].to_owned()) catch {
    error => {
      @stdio.stderr.write("MoonTown: \{error}\n")
      @env.exit(1)
    }
  } noraise {
    result => println(result)
  }
}
