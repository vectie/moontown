///|
/// Reserve room for the whole label, not just a point or the collapsed icon.
/// Group all five destinations if one would be unreachable. This also keeps
/// focus order stable as a visitor walks between two nearby props.
fn street_needs_dock(
  points : FixedArray[Double],
  width : Double,
  height : Double,
) -> Bool {
  for i in 0..<5 {
    let x = points[i * 2]
    let y = points[i * 2 + 1]
    let half = if i < 3 { 44.0 } else { 22.0 }
    if x < half + 12 || x > width - half - 12 || y < 100 || y > height - 114 {
      return true
    }
    for j in 0..<i {
      let peer = if j < 3 { 44.0 } else { 22.0 }
      if (points[j * 2] - x).abs() < half + peer + 8 &&
        (points[j * 2 + 1] - y).abs() < 52 {
        return true
      }
    }
  }
  false
}

///|
fn street_project_entries(width : Int32, height : Int32) -> Unit {
  let names = ["interior", "events", "stories", "seat", "cafe"]
  let points = FixedArray::make(10, 0.0)
  for i, name in names {
    guard street_courtyard_point(name) is Some(p) else { return }
    points[2 * i] = golden_screen_x(p.0, p.1, width)
    points[2 * i + 1] = golden_screen_y(p.0, p.1, height)
  }
  street_place_entries(points, width, height, street_needs_dock)
}

///|
/// Browser projection and DOM writes only. The dock is also the CSS fallback
/// while the world or its navigation graph is loading. No forced layout reads.
extern "js" fn street_place_entries(
  points : FixedArray[Double],
  width : Int32,
  height : Int32,
  crowded : (FixedArray[Double], Double, Double) -> Bool,
) -> Unit =
  #| (points,w,h,crowded) => {
  #|   const nav = document.querySelector('.street-destinations');
  #|   if (!nav || nav.children.length !== 5) return;
  #|   const display=document.getElementById('energy-valley-canvas')?.townProjection;
  #|   const camera=globalThis.__moontownGoldenValleyCamera;
  #|   const pos=document.getElementById('street-walk-status')?.dataset.position?.split(',').map(Number);
  #|   const visitor=pos&&camera?[w/2+((pos[0]-pos[1])*32-camera.x)*camera.z,h/2+((pos[0]+pos[1])*16-camera.y)*camera.z]:null;
  #|   h=display?.height??h;
  #|   if(visitor&&display) visitor[1]=display.screenY(visitor[0],visitor[1]+(display.h-h)/2);
  #|   let closest=-1, distance=150;
  #|   for(let i=0;i<5;i++){
  #|     const x=points[2*i], y=display?display.screenY(x,points[2*i+1]):points[2*i+1];
  #|     if(visitor && i<3){
  #|       const d=Math.hypot(visitor[0]-x,visitor[1]-y);
  #|       if(d<distance) { distance=d; closest=i; }
  #|     }
  #|     points[2*i]=Math.round(x);
  #|     points[2*i+1]=Math.round(y-52);
  #|   }
  #|   const mode = camera?.streetOverview || crowded(points,w,h) ? 'dock' : 'pins';
  #|   if(mode==='dock' && nav.dataset.layout==='dock') return;
  #|   if(nav.dataset.layout!==mode) nav.dataset.layout=mode;
  #|   for(let i=0;i<5;i++){
  #|     const el=nav.children[i];
  #|     const transform=mode==='dock'?'':'translate('+points[2*i]+'px,'+points[2*i+1]+'px) translate(-50%,-50%)';
  #|     if(el.style.transform!==transform) el.style.transform=transform;
  #|     const near=String(mode==='pins' && closest===i);
  #|     if(el.dataset.near!==near) el.dataset.near=near;
  #|   }
  #| }
