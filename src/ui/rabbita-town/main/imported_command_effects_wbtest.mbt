///|
// Execute local saves against an isolated DOM; never navigate or write a user file.
extern "js" fn imported_capture_downloads(run : () -> Unit) -> Int32 =
  #| run => {
  #|   const doc = document, create = doc.createElement;
  #|   const make = URL.createObjectURL, revoke = URL.revokeObjectURL;
  #|   let count = 0;
  #|   doc.createElement = function(tag, ...args) {
  #|     const node = create.call(this, tag, ...args);
  #|     if (String(tag).toLowerCase() === 'a') node.click = () => { count++; };
  #|     return node;
  #|   };
  #|   URL.createObjectURL = () => 'blob:fixture-download';
  #|   URL.revokeObjectURL = () => {};
  #|   try { run(); return count; }
  #|   finally { doc.createElement = create; URL.createObjectURL = make; URL.revokeObjectURL = revoke; }
  #| }

///|
fn imported_surface_run(
  scheduler : ImportedSurfaceScheduler,
  command : Cmd,
) -> Unit {
  let (host, close) = fixture_command_host()
  defer close()
  scheduler.effects += imported_capture_downloads(() => {
    fixture_run_command(host, command)
  })
}
