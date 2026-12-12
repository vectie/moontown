///|
/// Each prop owns its hit area. A crowded or off-screen prop remains in the
/// location list without changing any other prop into a toolbar action.
fn street_place_hit(
  points : FixedArray[Double],
  i : Int32,
  width : Double,
  height : Double,
) -> Bool {
  let x = points[i * 2]
  let y = points[i * 2 + 1]
  guard x >= 24 && x <= width - 24 && y >= 84 && y <= height - 38 else {
    return false
  }
  for prev in 0..<i {
    if (points[prev * 2] - x).abs() < 46 &&
      (points[prev * 2 + 1] - y).abs() < 46 {
      return false
    }
  }
  true
}

///|
fn street_project_entries(width : Int32, height : Int32) -> Unit {
  let names = ["cafe", "events", "interior", "seat", "stories"]
  let points = FixedArray::make(10, 0.0)
  for i, name in names {
    guard street_courtyard_point(name) is Some(p) else { return }
    points[2 * i] = golden_screen_x(p.0, p.1, width)
    points[2 * i + 1] = golden_screen_y(p.0, p.1, height)
  }
  street_place_entries(points, width, height, street_place_hit)
}

///|
/// Browser-only conversion through the same shear as canvas drawing. No
/// layout measurements in the frame loop; writes only when positions change.
extern "js" fn street_place_entries(
  points : FixedArray[Double],
  width : Int32,
  height : Int32,
  fits : (FixedArray[Double], Int32, Double, Double) -> Bool,
) -> Unit =
  #| (points,w,h,fits) => {
  #|   const nav=document.querySelector('.street-destinations');
  #|   if(!nav)return;
  #|   const camera=globalThis.__moontownGoldenValleyCamera;
  #|   const display=document.getElementById('energy-valley-canvas')?.townProjection;
  #|   h=display?.height??h;
  #|   const zoom=camera?.z||1;
  #|   const onStreet=!camera?.streetOverview && zoom>=1.35;
  #|   const size=Math.round(Math.min(zoom*24, w*.45, h*.39));
  #|   const ids=['street-cafe','street-events','street-interior','street-seat','street-stories'];
  #|   // While the camera is compositing a zoom, transform the two scaled
  #|   // props with it. Reflow the final hit areas only at rest.
  #|   const oldSize=Number(nav.dataset.size);
  #|   const preview=oldSize>0 && globalThis.__moontownGoldenValleyCanvasLifecycle?.zoomPresented;
  #|   const place=(el,x,y,show,scaled=false)=>{
  #|     if(!el)return;
  #|     if(el.hidden===show)el.hidden=!show;
  #|     if(!show)return;
  #|     const t='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-50%)'+
  #|       (scaled && preview?' scale('+(size/oldSize)+')':'');
  #|     if(el.style.transform!==t)el.style.transform=t;
  #|     if(!el.dataset.anchored)el.dataset.anchored='true';
  #|   };
  #|   if(!preview && oldSize!==size){
  #|     nav.style.setProperty('--booth',size+'px');
  #|     nav.dataset.size=String(size);
  #|   }
  #|   for(let i=0;i<ids.length;i++){
  #|     const x=Math.round(points[i*2]),raw=points[i*2+1];
  #|     const foot=display?display.screenY(x,raw):raw;
  #|     const y=Math.round(foot-(i===0?size*.51:i===2?72:14));
  #|     points[i*2]=x;points[i*2+1]=y;
  #|     const el=document.getElementById(ids[i]);
  #|     let show=onStreet && fits(points,i,w,h);
  #|     if(!show && onStreet && i>0 && x>24 && x<w-24 && y>84 && y<h-38){
  #|       // Displace only a conflicting sign, by a single hit area at most.
  #|       for(const [dx,dy] of [[46,0],[-46,0],[0,46],[0,-46]]){
  #|         points[i*2]=x+dx;points[i*2+1]=y+dy;
  #|         if(fits(points,i,w,h)){show=true;break}
  #|       }
  #|     }
  #|     place(el,points[i*2],points[i*2+1],show,i===0);
  #|     if(!show)points[i*2]=-1000;
  #|     if(i===0){
  #|       const frame=document.getElementById('street-window');
  #|       if(frame)place(frame,x+(x>size*.85+16?-1:1)*size*.55,foot-size*.36,show,true);
  #|     }
  #|   }
  #|   if(!nav.dataset.layout)nav.dataset.layout='world';
  #| }
