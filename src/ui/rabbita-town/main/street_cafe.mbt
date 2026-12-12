///|
/// A return link identifies a public place. Neither the work nor its owner is
/// carried in the link. The creative service resolves both on demand.
fn street_return_motion() -> PlayerMotion? {
  guard current_browser_query_param("place") == "cafe" &&
    initial_street_living_room() else {
    return None
  }
  town_landmarks_init()
  guard street_courtyard_point("cafe") is Some(p) else { return None }
  Some({
    from_x: p.0,
    from_y: p.1,
    to_x: p.0,
    to_y: p.1,
    started_seconds: 0.0,
    path: [p],
  })
}

///|
extern "js" fn street_cafe_scope() -> String =
  #| () => {
  #|   const p=new URLSearchParams(globalThis.location?.search || '');
  #|   return ['venue','series'].flatMap(k=>p.getAll(k).map(v=>'&'+k+'='+encodeURIComponent(v))).join('');
  #| }

///|
fn street_cafe_source() -> String {
  "./coffee-contest.html?source=street-cafe" + street_cafe_scope()
}

///|
fn render_street_cafe() -> @rabbita.Html {
  let source = street_cafe_source()
  @html.dialog(
    id="street-shop",
    class="street-shop",
    closedby="any",
    attrs=@html.Attrs::build().aria_labelledby("street-shop-title"),
    [
      header(class="nh-header", [
        h2(id="street-shop-title", town_ui_label("coffee", "咖啡亭")),
        button(
          type_="button",
          class="town-ui-icon-button",
          title="回到街区",
          id="street-shop-close",
          attrs=@html.Attrs::build().aria_label("回到街区"),
          town_ui_icon("close"),
        ),
      ]),
      p(
        id="street-shop-topic",
        attrs=@html.Attrs::build().role("status"),
        "正在查看活动…",
      ),
      div(id="street-shop-art", hidden=true, no_children()),
      div(class="nh-actions", [
        a(
          id="street-shop-entry",
          class="nh-button nh-button-primary",
          href=source,
          "查看活动",
        ),
        a(class="nh-button", href=source + "&wall=mine#gallery", "我的作品"),
      ]),
    ],
  )
}

///|
/// The sheet owns its public subscription. Walking by never starts a request.
extern "js" fn street_cafe_open() -> Unit =
  #| () => {
  #|   const sheet=globalThis.document?.getElementById('street-shop');
  #|   if (!sheet || sheet.open) return;
  #|   const topic=sheet.querySelector('#street-shop-topic');
  #|   const link=sheet.querySelector('#street-shop-entry');
  #|   topic.textContent='正在查看活动…';
  #|   link.hidden=true;
  #|   sheet.querySelector('a[href*="wall=mine"]').hidden=true;
  #|   sheet.querySelector('#street-shop-close').onclick=()=>sheet.close();
  #|   sheet.showModal();
  #|   import(new URL('./coffee-entry.js',document.baseURI).href).then(({connectShop})=>{
  #|     if (sheet.open && sheet.isConnected) connectShop(sheet);
  #|   }).catch(()=>{topic.textContent='活动暂未连接，请关闭后重试'});
  #| }
