///|
using @html {
  article,
  aside,
  button,
  canvas,
  div,
  h1,
  h2,
  h3,
  header,
  img,
  input,
  p,
  section,
  span,
  textarea,
}

///|
/// Town uses document routes. Rabbita's default links dispatch a URL request
/// to an SPA router which this application does not install. Keep browser
/// navigation, keyboard activation, history and target=_blank intact.
fn[C : @html.IsChildren] a(
  href~ : String,
  id? : String,
  class? : String,
  title? : String,
  target~ : @html.Target = Self,
  rel? : String,
  attrs? : @html.Attrs,
  children : C,
) -> @rabbita.Html {
  @html.a(
    href~,
    id?,
    class?,
    title?,
    target~,
    rel?,
    attrs?,
    escape=true,
    children,
  )
}

///|
using @rabbita {type Cmd, type Emit}

///|
type Dispatch[A] = Emit[A]
