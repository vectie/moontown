import * as THREE from 'three';
import {
  materials, point, ease, lerp, group,
  mesh, block, moving, batchRigidParts, drum, rim, conduit,
  railPair, motor, bench, glazing, signalTower, emergencyStop,
  operatorScreen, part, makeInspection,
} from './equipment-cutaway-package-rig.js';

function dfd6363Cover(parent, x) {
  const shell = group(parent, 'DFD6363 cabinet and operator face', x);
  // DISCO DFD6363 published W/D/H (metres). Preserve the vendor cabinet
  // ratios at the inspection cell's display scale. Internals are enlarged.
  const scale = 2.86;
  const width = 1.200*scale, depth = 1.550*scale, roof = 1.800*scale;
  const face = depth/2;
  const bottom = .08, deck = roof*.355;
  const left = -width/2+width*.205;
  const right = width*.205;
  const side = width/2;
  const enclosure = group(shell,'DFD6363 1200×1550×1800 body datum');
  block(enclosure,'white',0,(bottom+deck)/2,-face+.055,width,deck-bottom,.11);
  for (const panel of [-1,1]) {
    block(enclosure,'white',panel*width*.25,(bottom+deck)/2,face-.055,width*.493,deck-bottom,.11);
    block(shell,'steelDark',panel*width*.25,deck-.15,face+.013,.14,.041,.021);
    block(enclosure,'white',panel*(side-.038),(bottom+deck)/2,0,.076,deck-bottom,depth);
    for (const z of [-depth*.395,depth*.395]) {
      drum(enclosure,'steelDark',panel*width*.408,.075,z,.121,.15);
      drum(enclosure,'charcoal',panel*width*.408,.025,z,.213,.050);
    }
  }
  block(enclosure,'white',0,roof-.075,0,width,.15,depth);
  block(enclosure,'white',0,(deck+roof)/2,-face+.045,width,roof-deck-.13,.09);
  const fasciaTop = roof-.151;
  block(shell,'charcoal',left,(deck+fasciaTop)/2,face-.05,width*.365,fasciaTop-deck,.10);
  block(shell,'white',left+width*.213,(deck+fasciaTop)/2,face-.04,width*.055,fasciaTop-deck,.08);
  block(shell,'frame',left,roof*.842,face+.015,width*.377,.092,.05);
  const diagonal = 19*.0254*scale;
  operatorScreen(shell,left,roof*.637,face+.049,diagonal*5/Math.hypot(5,4),diagonal*4/Math.hypot(5,4));
  emergencyStop(shell,left+width*.215,roof*.689,face+.020);
  for (const y of [roof*.625,roof*.585,roof*.548]) {
    drum(shell,'steelDark',left+width*.215,y,face+.019,.057,.023,'z');
  }
  // Depth-set, glazed load area below the grey upper fascia and ahead of the chuck.
  block(shell,'white',right,roof*.849,face-.055,width*.585,roof*.300,.11);
  block(shell,'white',right,deck+.18,face-.057,width*.585,.36,.116);
  block(shell,'steel',right,deck+.334,face+.039,width*.55,.091,.12);
  glazing(shell,right,roof*.546,face-.119,width*.55,roof*.283,.033);
  for (const z of [-face+.062, .12, face-.060]) {
    block(shell,'steel',side-.047,roof*.540,z,.095,roof*.341,.081);
  }
  block(shell,'white',side-.046,roof*.85,0,.093,roof*.294,depth);
  glazing(shell,side-.050,roof*.547,0,.037,roof*.281,depth-.150);
  block(shell,'white',-side+.043,(roof+deck)/2,0,.086,roof-deck,depth);
  signalTower(shell,left,roof,-.43);
}

function ad830PlusCover(parent,x) {
  const envelope=group(parent,'AD830Plus 1740×1240×2080 envelope',x);
  const shell = group(envelope,'AD830Plus angled head cover and side feed');
  const front = 1.78;
  const roof = 2.97;
  block(shell,'white',0,2.235,-1.72,3.35,1.53,.092);
  block(shell,'white',0,.435,-1.72,3.35,.11,.092);
  for(const x of [-1.55,1.55])block(shell,'white',x,.98,-1.72,.25,.98,.092);
  const rearDoor=group(shell,'AD830Plus removable controller access panel',0,.98,-1.72);
  block(rearDoor,'white',0,0,0,2.82,.95,.092);
  block(rearDoor,'steelDark',0,.334,-.052,.267,.047,.026);
  for(const x of [-.86,.86])block(rearDoor,'steel',x,-.476,-.045,.158,.054,.057);
  block(shell,'white',0,roof-.035,-.16,3.35,.10,3.18);
  block(shell,'white',0,.97,front-.03,3.31,1.85,.11);
  block(shell,'white',0,1.968,front-.030,3.31,.152,.11);
  block(shell,'steelDark',0,2.055,front-.036,3.29,.028,.071);
  block(shell,'frame',.16,.97,front+.030,.014,1.71,.023);
  drum(shell,'charcoal',.066,1.34,front+.039,.061,.018,'z');
  for (const side of [-1,1]) {
    block(shell,'white',side*1.625,1.06,-.02,.10,1.99,3.45);
    block(shell,'white',side*1.625,2.58,-.36,.10,.745,2.79);
    block(shell,'blue',side*1.68,1.77,.42,.25,.19,1.71);
    block(shell,'blue',side*1.68,2.29,.42,.25,.15,1.71);
    block(shell,'charcoal',side*1.619,2.02,.48,.024,.35,1.58);
    // The photographed AD830Plus load ends have a blue support tray, four
    // upright guides and a crosshead with a central adjustment knob.
    const loadEnd=group(shell,'AD830Plus magazine guide and crosshead',side*1.668,1.884,.50);
    for(const dx of [-.032,.057])for(const z of [-.20,.20]) {
      block(loadEnd,'steel',side*dx,.44,z,.034,.918,.049);
    }
    block(loadEnd,'steelDark',side*.035,.208,0,.147,.112,.43);
    drum(loadEnd,'charcoal',side*.124,.205,0,.123,.048,'x');
    drum(loadEnd,'steel',side*.024,.179,.145,.032,.38);
  }
  const hood = group(shell,'AD830Plus two sloped window panels',0,2.515,1.61);
  hood.rotation.x = -.42;
  for (const [center, width] of [[-1.10,1.04], [.37,1.84]]) {
    const window = group(hood,'Hinged observation panel',center);
    const lowerSill = -.385;
    block(window,'white',0,.396,0,width,.124,.085);
    block(window,'white',0,lowerSill,0,width,.181,.085);
    for (const side of [-1,1]) {
      block(window,'white',side*(width-.168)/2,0,0,.168,.78,.085);
    }
    glazing(window,0,.045,-.016,width-.319,.595,.031);
    block(window,'charcoal',0,lowerSill,.060,.32,.051,.048);
  }
  block(hood,'white',1.461,0,0,.37,.92,.085);
  block(shell,'blue',1.07,1.743,front+.085,.94,.44,.14);
  emergencyStop(shell,1.41,1.802,front+.165);
  block(shell,'green',1.41,1.661,front+.182,.055,.064,.025);
  operatorScreen(shell,.61,3.231,.92,.73,.45);
  signalTower(shell,.47,3.513,.84);
  for (const y of [.64,.89]) {
    block(shell,'steelDark',-1.686,y,.03,.030,.088,1.52);
  }
  // ASMPT's Chinese product catalog specifies width, depth and height.
  // Fit the complete catalog silhouette, including the operation tower,
  // at this cabinet's display scale. The mechanism views have their own scale.
  const scale=2.04;
  const shape=new THREE.Box3().setFromObject(shell);
  const center=shape.getCenter(point(0,0,0));
  const size=shape.getSize(point(0,0,0));
  shell.scale.set(1.740*scale/size.x,2.080*scale/size.y,1.240*scale/size.z);
  shell.position.set(0,-shape.min.y*shell.scale.y,-center.z*shell.scale.z);
}

function ad830PlusController(root,x) {
  // The exposed rear compartment of CAE's June 2016 AD830 Plus sets the
  // arrangement. The open comb limits the view of each bundle's next leg.
  const seatedZ=-.685;
  const station=group(root,'AD830Plus visible controller service bay',x,.50,seatedZ);
  const cable=(parent,paint,route,radius)=> {
    const path=new THREE.CatmullRomCurve3(route.map(p=>point(...p)));
    const tube=new THREE.Mesh(new THREE.TubeGeometry(path,18,radius,7,false),materials[paint]);
    parent.add(tube);
    return tube;
  };
  block(station,'steelDark',0,.061,.016,2.43,.127,.70);
  block(station,'white',0,.11,-.115,2.44,.052,.60);

  const supply=group(station,'AD830Plus enclosed dual-fan supply',-.65,.431);
  block(supply,'steel',0,0,0,1.13,.535,.61);
  block(supply,'frame',0,.272,0,1.135,.028,.612);
  block(supply,'amber',-.035,.292,.037,.262,.014,.097);
  const grilleGeometry=new THREE.CylinderGeometry(.107,.107,.015,8);
  for(const xFan of [-.045,.225]) {
    const grille=new THREE.Mesh(grilleGeometry,materials.charcoal);
    grille.rotation.x=Math.PI/2;
    grille.rotation.y=Math.PI/8;
    grille.position.set(xFan,.028,-.314);
    supply.add(grille);
    for(let row=-2;row<=2;row++) {
      block(supply,'steelDark',xFan,.028+row*.031,-.324,.154-.012*Math.abs(row),.006,.012);
    }
    for(const dx of [-.103,.103])for(const dy of [-.097,.097]) {
      drum(supply,'steelDark',xFan+dx,.028+dy,-.315,.022,.017,'z');
    }
  }
  for(const [xVent, count] of [[-.49,12],[-.419,12],[-.305,8],[-.239,8],[-.173,8]]) {
    for(let slot=0;slot<count;slot++) {
      block(supply,'charcoal',xVent,-.085+slot*.017,-.313,.041,.009,.015);
    }
  }
  for(const offset of [-.015,.015]) {
    block(supply,'charcoal',-.364,-.171+offset,-.316,.062,.022,.023);
  }
  for(let i=0;i<4;i++) drum(supply,'steelDark',-.506+i*.035,-.209,-.317,.014,.016,'z');

  const drives=[.036,.191,.346,.594,.754,.914];
  const handles=[[-.65,.29],[.191,.211],[.754,.214]];
  for(const [handleX,span] of handles) {
    cable(station,'steel',[[handleX-span,.205,-.282],[handleX-span,.155,-.358],
      [handleX+span,.155,-.358],[handleX+span,.205,-.282]],.016);
  }
  for(const driveX of drives) {
    const drive=group(station,'AD830Plus slotted vertical drive',driveX,.468);
    block(drive,'steelDark',0,0,0,.139,.593,.451);
    block(drive,'steel',0,0,-.234,.132,.581,.030);
    drum(drive,'charcoal',0,.211,-.254,.112,.016,'z');
    for(let spoke=0;spoke<3;spoke++) {
      const guard=block(drive,'steel',0,.211,-.266,.088,.008,.012);
      guard.rotation.z=spoke*Math.PI/3;
    }
    for(const portY of [-.22,-.145,-.07,.005,.08]) {
      block(drive,'frame',.020,portY,-.255,.085,.048,.016);
      block(drive,'white',.020,portY,-.266,.058,.038,.025);
    }
  }

  const comb=group(station,'AD830Plus open upper wiring comb',.499,.867,-.215);
  block(comb,'frame',0,-.056,.014,1.215,.051,.225);
  for(let slot=0;slot<13;slot++) {
    block(comb,'steelDark',-.57+slot*.094,.013,-.088,.043,.135,.070);
  }
  const harnesses=drives.map((driveX,index)=>{
    const harness=group(station,'AD830Plus service cable bundle '+(index+1));
    const branch=driveX+.019;
    const cross=.023+index*.178;
    const port=[branch,.323,-.275];
    const terminal=[cross,.888,-.267];
    const from=block(harness,'white',...port,.058,.056,.047);
    const to=block(harness,'steel',...terminal,.065,.05,.06);
    from.name='Drive-side plug';
    to.name='Terminal-bank plug';
    const sweep=[port,[branch-.023,.265,-.336],
      [cross+.059,.49,-.412],[cross+.038,.726,-.386],terminal];
    const tube=cable(harness,'white',sweep,.019);
    tube.name='Visible joined wiring bundle';
    for(const side of [-1,1]) {
      const offset=sweep.map(([a,b,c],i)=>[a+side*(i===0||i===4?.008:.024),b,c+.008]);
      cable(harness,'white',offset,.014);
    }
    const curve=tube.geometry.parameters.path;
    for(const phase of [.40,.67]) {
      const tieSpot=curve.getPointAt(phase);
      const tie=mesh(harness,'torus','white',...tieSpot,.076,.054,.076);
      tie.quaternion.setFromUnitVectors(point(0,0,1),curve.getTangentAt(phase));
    }
    return curve;
  });

  const top=group(station,'AD830Plus four upper metal plugs',.56,1.03,-.11);
  block(top,'charcoal',0,.082,0,.64,.328,.118);
  for(const [row,y] of [[0,.025],[1,.175]])for(const offset of [-.133,.030]) {
    block(top,'steel',offset,y,-.079,.122,.104,.073);
    drum(top,'steelDark',offset,y,-.123,.055,.031,'z');
    drum(top,'gold',offset,y+.048,-.106,.025,.024,'z');
    cable(top,'white',[[offset,y,-.136],[offset+.038,y-.040,-.222],
      [.214+row*.076,y-.101,-.228],[.30+row*.045,.272,-.161]],.016);
  }
  for(const [i,paint] of ['steel','blue','cyan','blue'].entries()) {
    cable(station,paint,[[.070+i*.024,1.316,-.138],[.085+i*.024,1.097,-.178],
      [.127+i*.026,.911,-.272],[.256+i*.024,.854,-.261]],.013);
  }
  block(station,'steelDark',.487,.137,-.425,.682,.059,.091);
  for(const shift of [-.021,.021]) {
    cable(station,'copper',[[.076,.236,-.321],[.069,.151,-.443+shift],
      [.192,.123,-.456+shift],[.791,.123,-.456+shift],[.914,.158,-.444+shift],
      [.923,.264,-.307]],.011);
  }

  const witness=moving(drum(station,'amber',0,0,0,.075,.025,'z'));
  witness.name='AD830Plus visible harness inspection mark';
  witness.visible=false;
  return part('AD830 Plus 维修舱',
    '按同型号开舱照片查看双风扇模块、两组抽屉、插头与线槽。标记依次沿六束可见线缆移动。',
    [x,1.16,-1.00],
    (t,_running,selected)=>{
      station.position.z=seatedZ-(selected?.25*(1-t):0);
      witness.visible=false;
      witness.position.set(0,0,0);
    },
    p=>{
      const progress=Math.min(p*6,5.999);
      const index=Math.floor(progress);
      witness.visible=true;
      witness.position.copy(harnesses[index].getPointAt(progress-index));
      witness.position.z-=.043;
    },point(.19,.96,-4.36));
}

function dfdFrameHandling(root, x) {
  // DISCO's DFD6363 operation-flow cutaway shows the cassette elevator,
  // pre-alignment, separate spinner, and the two stacked handling arms.
  const module = group(root,'DFD6363 stacked frame handling',x);
  const cassette = group(module,'DFD6363 cassette elevator',-.55,.73,1.62);
  const align = group(module,'DFD6363 pre-alignment table',.91,.84,1.20);
  const spinner = group(module,'DFD6363 spinner and drain',1.025,1.035,-.73);
  const cut = point(0,1.215,.28);
  // DTF2-12: 400 mm OD, 380 mm across flats, 350 mm ID, 1.5 mm thick.
  // The frame and 300 mm wafer share the handling chapter's display scale.
  const frameOuter = .47;
  const frameFlat = frameOuter*380/400;
  const frameInner = frameOuter*350/400;
  const frameShape = new THREE.Shape(Array.from({length:64},(_,index)=>{
    const a = index/64*2*Math.PI;
    const x = Math.cos(a), z = Math.sin(a);
    const radius = Math.min(frameOuter,frameFlat/Math.max(Math.abs(x),Math.abs(z)));
    return new THREE.Vector2(radius*x,radius*z);
  }));
  frameShape.holes.push(new THREE.Path().absarc(0,0,frameInner,0,Math.PI*2,true));
  const filmFrame = new THREE.ExtrudeGeometry(frameShape,{depth:frameOuter*2*1.5/400,bevelEnabled:false,curveSegments:24});
  function placeFrame(target,y) {
    const frame = new THREE.Mesh(filmFrame,materials.steel);
    frame.rotation.x = -Math.PI/2;
    frame.position.y = y;
    target.add(frame);
  }
  for (const side of [-1,1]) {
    block(module,'frame',cassette.position.x+side*.51,.63,cassette.position.z-.41,.14,.98,.14);
    block(module,'steel',cassette.position.x+side*.51,.69,cassette.position.z-.369,.073,.94,.074);
    block(cassette,'steelDark',side*.51,-.14,0,.15,.22,.91);
    for (let tier=0;tier<5;tier++) {
      block(cassette,'steel',side*.447,-.094-tier*.057,0,.127,.029,.91);
    }
    block(cassette,'steel',side*.444,-.005,0,.084,.029,.91);
  }
  block(cassette,'frame',0,-.398,0,1.11,.105,1.07);
  for (let tier=0;tier<4;tier++) placeFrame(cassette,-.0795-tier*.057);
  block(align,'frame',0,-.22,0,1.13,.37,1.10);
  drum(align,'steelDark',0,-.0525,0,1.05,.09);
  const stops = [-1,1].map(side => {
    const jaw = group(align,'DFD6363 edge-centering finger',side*.53,0,0);
    block(jaw,'steel',0,-.013,0,.105,.09,.27);
    drum(jaw,'charcoal',0,.035,0,.073,.088);
    return jaw;
  });
  drum(spinner,'frame',0,-.24,0,1.17,.40);
  rim(spinner,'steel',0,-.026,0,1.10);
  const spinChuck = group(spinner,'DFD6363 spinner spindle');
  drum(spinChuck,'steelDark',0,-.0485,0,.78,.082);
  block(spinChuck,'cyan',.28,-.009,0,.112,.027,.115);
  conduit(spinner,'blue',[.43,-.27,-.16],[.43,-.67,-.39],.086);
  const pedestal = group(module,'Stacked handling arm pivots',1.49,0,-1.36);
  drum(pedestal,'frame',0,.85,0,.34,1.04);
  const heads = [0,1].map(index => {
    const head = group(module,index ? 'DFD6363 upper frame handling arm' : 'DFD6363 lower frame handling arm');
    const boom = moving(block(head,'steelDark',0,0,0,.19,.10,1));
    const fork = group(head,'Frame support fork');
    block(fork,'steel',0,-.029,.365,.96,.057,.11);
    for (const side of [-1,1]) {
      block(fork,'steel',side*.423,-.035,.065,.13,.056,.60);
      block(fork,'charcoal',side*.423,-.001,-.159,.041,.011,.058);
    }
    return {head,boom,fork};
  });
  const plate = group(module,'DFD6363 handler wafer in film frame');
  placeFrame(plate,-.0075);
  drum(plate,'blue',0,.001,0,frameOuter*2*.975,.006);
  drum(plate,'steel',0,.013,0,frameOuter*2*300/400,.024);
  block(plate,'charcoal',.327,.027,0,.043,.008,.086);

  function placeArm(index, target) {
    const { head, boom, fork } = heads[index];
    head.position.set(pedestal.position.x,target.y-.012,pedestal.position.z);
    const dx = target.x-head.position.x;
    const dz = target.z-head.position.z;
    const distance = Math.hypot(dx,dz);
    head.rotation.y = Math.atan2(-dx,-dz);
    const reach = Math.max(.12,distance-.42);
    boom.position.z = -.5*reach;
    boom.scale.z = reach;
    fork.position.z = -distance;
  }

  function run(p) {
    const elevator = ease(p,.01,.12)-ease(p,.92,1);
    cassette.position.y = .73+.22*elevator;
    const origin = cassette.position.clone().add(point(0,.017,0));
    const at = plate.position.copy(origin);
    const approach = ease(p,.33,.39)-ease(p,.43,.49);
    stops.forEach((jaw,index) => { jaw.position.x = (index ? .543 : -.543)*(1-.11*approach); });
    const spinning = ease(p,.72,.89);
    spinChuck.rotation.y = plate.rotation.y = 0;
    const parked = [point(.90,1.07,-.45),point(.92,1.54,-.49)];
    const steps = [
      [.13,.29,origin,align.position,0],
      [.45,.58,align.position,cut,0],
      [.61,.72,cut,spinner.position,1],
      [.89,.97,spinner.position,origin,0],
    ];
    for (const [start,end,from,to,index] of steps) {
      if (p<start) break;
      const t = ease(p,start,end);
      at.copy(from).lerp(to,t);
      at.y += .25*Math.sin(t*Math.PI);
      if (p<=end) parked[index] = at;
    }
    if (p>=.72 && p<=.89) spinChuck.rotation.y = plate.rotation.y = spinning*Math.PI*6;
    parked.forEach((target,index) => placeArm(index,target));
  }

  return {module,run};
}

function dfdRatedAxes(root, shell) {
  // DISCO DFD6363 1.8 kW / 2-inch configuration. All workpiece, wheel
  // and travel dimensions in this measuring view use 4 scene units/metre.
  const station=group(root,'DFD6363 rated axis travel');
  station.visible=false;
  const travel=.310*4, stroke=.0147*4, blade=.0508*4;
  const waferY=.779;
  bench(station,0,0,2.44,2.43);
  railPair(station,0,.58,0,.82,1.88);
  const table=group(station,'DFD6363 X cutting table',0,.704);
  for(const x of [-.41,.41])block(table,'steelDark',x,-.020,0,.213,.067,.44);
  drum(table,'steelDark',0,.019,0,1.31,.073);
  const rotary=group(table,'DFD6363 theta table');
  drum(rotary,'blue',0,.062,0,1.20,.026);
  block(rotary,'steel',.35,.076,0,.155,.007,.048);
  for(const z of [-travel/2,travel/2])block(station,'amber',.66,.539,z,.096,.016,.026);
  for(const x of [-1.05,1.05])block(station,'frame',x,.974,-.31,.123,.79,.89);
  block(station,'frame',0,1.382,-.21,2.22,.138,.747);
  const cutters=[-1,1].map((side,index)=>{
    const stationZ=side*.152;
    railPair(station,0,1.267,stationZ,.174,1.87,'x');
    for(const x of [-travel/2,travel/2])block(station,'amber',x,1.323,stationZ,.022,.018,.079);
    const indexing=group(station,'DFD6363 Y'+(index+1)+' indexing head',0,0,stationZ);
    block(indexing,'steelDark',0,1.204,0,.176,.148,.27);
    for(const x of [-.062,.062])block(indexing,'steel',x,1.063,0,.035,.188,.071);
    const vertical=group(indexing,'DFD6363 Z'+(index+1)+' spindle carriage',0,waferY+blade/2+stroke,0);
    block(vertical,'frame',0,.142,0,.173,.176,.174);
    drum(vertical,'steel',side*.083,0,0,.133,.20,'x');
    const wheel=moving(drum(vertical,'charcoal',side*.206,0,0,blade,.010,'x'));
    wheel.name='DFD6363 2-inch dicing wheel '+(index+1);
    return {indexing,vertical,side};
  });
  const view=point(1.6,2.66,4.50);
  function pose(feed,indexed,penetration,angle,lift=0) {
    table.position.z=lerp(-travel/2,travel/2,feed);
    rotary.rotation.y=angle;
    for(const {indexing,vertical,side} of cutters) {
      indexing.position.x=side*lerp(-travel/2,travel/2,indexed);
      vertical.position.y=waferY+blade/2+stroke*(1-penetration)+lift;
    }
  }
  return part('DFD6363 标称轴行程', '按厂商尺寸比较 300 mm 晶圆、310 mm 切削轴行程和 2 英寸刀轮。双头各自横向走位，Z 轴 14.7 mm 示范从抬起到晶圆面。', [0,.96,0],
    (t,_running,selected)=>{
      station.visible=selected&&!shell.visible;
      pose(.52,.66,0,0,.40*(1-t));
    },p=>{
      const feed=ease(p,.06,.30)-ease(p,.32,.45)*.50;
      const indexed=ease(p,.38,.59)-ease(p,.61,.72)*.50;
      const penetration=ease(p,.73,.89);
      const turn=ease(p,.45,.69)*380*Math.PI/180;
      pose(feed,indexed,penetration,turn);
    },view);
}

function makeBladeChanger(parent) {
  const station = group(parent,'DFD6363 ABC one-axis cutaway');
  // DISCO DFD6363 feature photograph and 2023 Tech Briefing p.18 show the
  // vertical hub-blade stocker beside the upper exchange head. Travel and
  // mounting dimensions in this local cutaway are illustrative.
  const homeX = -.77, spindleY = 1.82, radius = .52;
  const stockerX = .26, pocketX = -.13, step = Math.PI/3;
  const thickness = .026, hole = .064;
  const bladeRadius = 50.8 * .008 / 2;
  bench(station,-.26,.08,2.88,2.32);
  const holder = group(station,'ABC spindle guide and guard',-.82,spindleY,-.25);
  block(holder,'frame',-.32,-.56,-.29,.25,1.48,.58);
  block(holder,'steel',-.22,.25,-.17,.93,.15,.60);
  for (const y of [-.22,.22]) block(holder,'steelDark',-.03,y,0,1.34,.046,.073);
  const spindle = group(station,'ABC exchange spindle',homeX,spindleY,0);
  block(spindle,'frame',-.43,0,-.16,.28,.44,.28);
  drum(spindle,'steel',-.34,0,0,.33,.57,'x');
  drum(spindle,'steelDark',-.128,0,0,.27,.12,'x');
  spindleRing(spindle,'steel',-.037,.074,hole,.173,0,2*Math.PI).name = 'ABC spindle seating face';
  drum(spindle,'steelDark',.036,0,0,.119,.13,'x');
  for (let i=0;i<3;i++) {
    const tab = group(spindle,'ABC exchange head tab');
    tab.rotation.x = i*2*step;
    block(tab,'steel',-.09,.126,0,.19,.058,.084);
  }

  const side = group(station,'ABC side panel and stocker bracket',.48,.515,1.02);
  block(side,'steel',.08,.89,.20,.72,1.78,.13);
  block(side,'frame',.33,.76,.01,.22,1.51,.33);
  block(side,'steelDark',.04,.38,-.43,.30,.24,.80);
  drum(side,'charcoal',-.291,1.21,.21,.10,.023,'x');
  drum(side,'amber',-.307,1.21,.21,.067,.024,'x');
  const lowerFixture = group(side,'ABC lower flanged fixture',-.19,.22,-.06);
  block(lowerFixture,'steel',.03,0,0,.27,.36,.31);
  block(lowerFixture,'steelDark',-.08,-.167,0,.34,.056,.36);
  drum(lowerFixture,'steelDark',-.16,0,0,.186,.18,'x');
  for (const x of [-.149,-.181,-.213]) {
    spindleRing(lowerFixture,'steel',x,.024,.061,.139,0,2*Math.PI);
  }
  drum(lowerFixture,'steel',-.259,0,0,.077,.075,'x');

  const stockerY = spindleY-radius;
  block(station,'steelDark',.72,stockerY,.49,.22,.22,1.01);
  drum(station,'steelDark',.53,stockerY,0,.24,.17,'x');
  const indexer = group(station,'ABC six-position hub-blade stocker',stockerX,stockerY,0);
  drum(indexer,'frame',.19,0,0,1.30,.084,'x');
  drum(indexer,'charcoal',.139,0,0,.48,.028,'x');
  spindleRing(indexer,'steelDark',.122,.019,.181,.216,0,2*Math.PI);
  for (const y of [-.059,.059]) for (const z of [-.059,.059]) {
    drum(indexer,'steel',.09,y,z,.045,.056,'x');
  }

  function makeBlade(name,color) {
    const blade = group(station,name);
    spindleRing(blade,'charcoal',0,thickness,.184,bladeRadius,0,2*Math.PI).name = 'ABC blade edge';
    spindleRing(blade,'steel',0,thickness,.118,.184,0,2*Math.PI);
    spindleRing(blade,color,0,thickness,hole,.118,0,2*Math.PI);
    for (const [y,z] of [[.14,.055],[-.06,.14]]) {
      for (const [row,bits] of ['1110','1011','1110','0101'].entries()) {
        for (const [col,bit] of [...bits].entries()) {
          if (bit==='1') block(blade,'charcoal',-.013,y+row*.004,z+col*.004,.001,.0036,.0036);
        }
      }
    }
    return blade;
  }
  const pockets = [];
  for (let i=0;i<6;i++) {
    const spoke = group(indexer,'ABC stocker mount '+(i+1));
    spoke.rotation.x = i*step;
    block(spoke,'steelDark',.089,.373,0,.105,.32,.16);
    const pocket = group(spoke,'ABC spare blade nest',pocketX,radius,0);
    drum(pocket,'steelDark',.158,0,0,.19,.156,'x');
    spindleRing(pocket,'steel',.058,.115,.069,.178,0,2*Math.PI);
    spindleRing(pocket,'steel',.012,.024,.154,.178,0,2*Math.PI).name = 'ABC stocker face '+(i+1);
    spindleRing(pocket,'charcoal',.044,.031,.061,.075,0,2*Math.PI);
    spindleRing(pocket,'steelDark',-.012,.098,.060,.063,0,2*Math.PI);
    pockets.push(pocket);
    if (i>=2) seat(makeBlade('ABC stocked blade '+(i+1),'steelDark'),pocket,-thickness/2);
  }
  const used = makeBlade('ABC tracked used blade','copper');
  const fresh = makeBlade('ABC tracked replacement blade','green');

  const beamY = spindleY-bladeRadius+.018;
  const beamX = homeX+thickness/2;
  const toolCheck = group(station,'Post-exchange optical tool check');
  const postHeight = beamY-.061-.515;
  for (const z of [-.265,.265]) {
    block(toolCheck,'frame',beamX,.515+postHeight/2,z,.10,postHeight,.075);
    block(toolCheck,'steelDark',beamX,beamY,z,.11,.125,.07);
    drum(toolCheck,'amber',beamX,beamY,z-Math.sign(z)*.041,.032,.014,'z');
  }
  const edge = Math.sqrt(bladeRadius**2-(bladeRadius-.018)**2);
  const beam = moving(conduit(toolCheck,'amber',[beamX,beamY,-.22],[beamX,beamY,-edge],.010));
  beam.name = 'ABC tool-check blocked ray';
  function seat(blade,host,x) {
    if (blade.parent!==host) host.add(blade);
    blade.position.set(x,0,0);
  }
  function pose(p,disassembly=0) {
    const travel = ease(p,.04,.18)-ease(p,.26,.36)+ease(p,.57,.69)-ease(p,.77,.89);
    spindle.position.x = lerp(homeX,stockerX+pocketX-thickness,travel)-.16*disassembly;
    indexer.rotation.x = -step*ease(p,.39,.56);
    seat(used,p<.22?spindle:pockets[0],p<.22?thickness/2:-thickness/2);
    seat(fresh,p<.73?pockets[1]:spindle,p<.73?-thickness/2:thickness/2);
    beam.visible = p>=.96;
  }
  batchRigidParts(station);
  return {station,pose};
}

function dfdBladeChanger(root,shell) {
  let model;
  return part('DFD6363 自动换刀', '六个备刀位围绕水平轴排列。剖视示意刀片沿主轴退出、换位、回装和透射光检查。', [0,1.23,0],
    (t,_running,selected)=>{
      const show=selected&&!shell.visible;
      if(show) model ??=makeBladeChanger(root);
      if(!model) return;
      model.station.visible=show;
      if(show) model.pose(0,1-t);
    },p=>{ if(model?.station.visible) model.pose(p); },point(-3.40,2.64,3.76));
}

function dieTape(parent, height, radii=[.045,.085,.10,.118,.144,.205,.275,.345,.39], name='Flexible dicing tape') {
  const sectors = 40;
  const positions = [0,height,0];
  const weights = [1];
  const indices = [];
  for (const [i,r] of radii.entries()) {
    const weight = 1-ease(r,.085,.118);
    for (let j=0;j<sectors;j++) {
      const angle = 2*Math.PI*j/sectors;
      positions.push(r*Math.cos(angle),height,r*Math.sin(angle));
      weights.push(weight);
      const current = 1+i*sectors+j;
      const next = 1+i*sectors+(j+1)%sectors;
      if (i === 0) indices.push(0,next,current);
      else indices.push(current-sectors,next,current,next-sectors,next,current-sectors);
    }
  }
  const surfaceGeometry = new THREE.BufferGeometry();
  const vertices = new THREE.Float32BufferAttribute(positions,3);
  vertices.setUsage(THREE.DynamicDrawUsage);
  surfaceGeometry.setAttribute('position',vertices);
  surfaceGeometry.setIndex(indices);
  surfaceGeometry.computeVertexNormals();
  const material = materials.blue.clone();
  material.side = THREE.DoubleSide;
  material.transparent = true;
  material.opacity = .79;
  material.depthWrite = false;
  const tape = new THREE.Mesh(surfaceGeometry,material);
  tape.name = name;
  parent.add(tape);
  let last = 0;
  return lift => {
    if (lift === last) return;
    last = lift;
    for (const [index,weight] of weights.entries()) vertices.setY(index,height+lift*weight);
    vertices.needsUpdate = true;
    surfaceGeometry.computeVertexNormals();
  };
}

const bladeRadius = .36;
const bladeFace = .018;
const bladeOffset = .54;
const spindleSpacing = .78;

function spindleRing(parent, material, x, width, inner, outer, start = 0, sweep = 1.5*Math.PI) {
  const profile = [[inner,x-width/2],[outer,x-width/2],[outer,x+width/2],
    [inner,x+width/2],[inner,x-width/2]].map(pair => new THREE.Vector2(...pair));
  const ring = new THREE.Mesh(new THREE.LatheGeometry(profile,32,start,sweep),materials[material]);
  ring.rotation.z = -Math.PI/2;
  parent.add(ring);
  if (sweep < 2*Math.PI) {
    for (const edge of [start,start+sweep]) {
      const cap = block(parent,material,x,-(inner+outer)/2*Math.sin(edge),
        (inner+outer)/2*Math.cos(edge),width,.002,outer-inner);
      cap.rotation.x = edge;
    }
  }
  return ring;
}

function dicingSpindle(parent, side) {
  const barrel = group(parent,'Dicing spindle stationary hardware '+side);
  barrel.scale.x = side;
  spindleRing(barrel,'frame',.085,.87,.228,.256);
  for (const x of [-.265,.389]) {
    spindleRing(barrel,'steelDark',x,.126,.092,.226).name = 'Dicing radial bearing '+side+' '+x;
    spindleRing(barrel,'cyan',x,.112,.085,.091);
  }
  for (const x of [-.143,-.042]) {
    spindleRing(barrel,'steel',x,.025,.091,.225);
  }
  spindleRing(barrel,'charcoal',.157,.252,.145,.223).name = 'Dicing motor stator '+side;
  for (const x of [.020,.294]) spindleRing(barrel,'copper',x,.034,.143,.217);
  spindleRing(barrel,'blue',-.345,.037,.096,.226);
  for (const [x,angle] of [[-.265,2.4],[.389,2.4],[-.345,1.24]]) {
    const y = -.256*Math.sin(angle), z = .256*Math.cos(angle);
    conduit(barrel,'blue',[x,y,z],[x,y*1.30,z*1.30],.046);
    conduit(barrel,'cyan',[x,y*1.30,z*1.30],[.54,y*1.30,z*1.30],.022);
  }

  const spindle = group(barrel,'Dicing rotating shaft '+side);
  drum(spindle,'steel',-.045,0,0,.164,1.02,'x');
  drum(spindle,'purple',.155,0,0,.267,.285,'x');
  drum(spindle,'steel',-.094,0,0,.308,.052,'x');
  for (const sign of [-1,1]) {
    block(spindle,'gold',.101,sign*.102,.055,.238,.024,.036);
  }
  const bladeX = -bladeOffset;
  const blade = group(spindle,'Dicing blade '+side,bladeX,0,0);
  spindleRing(blade,'steel',0,bladeFace*2,.147,.336,0,Math.PI*2);
  const cuttingRim=spindleRing(blade,'steelDark',0,bladeFace*2,.336,bladeRadius,0,Math.PI*2);
  cuttingRim.name = 'Dicing cutting rim '+side;
  drum(blade,'charcoal',.043,0,0,.344,.050,'x');
  drum(blade,'steel',-.041,0,0,.327,.048,'x');
  drum(blade,'gold',-.078,0,0,.143,.047,'x');
  for (let i=0;i<6;i++) {
    const a = i*Math.PI/3;
    drum(blade,'charcoal',-.068,.105*Math.sin(a),.105*Math.cos(a),.026,.008,'x');
  }
  spindleRing(barrel,'steelDark',bladeX,.219,.369,.406,Math.PI*1.04,Math.PI*.53);

  const flow = group(barrel,'Dicing coolant jets '+side,bladeX,0,0);
  block(barrel,'copper',.425,.105,.271,.133,.135,.10);
  const destinations = [
    [[-.172,-.095,.384],[-bladeFace,-.26,.176]],
    [[.150,-.083,.401],[bladeFace,-.26,.176]],
    [[0,-.135,.456],[0,-.278,Math.sqrt(bladeRadius**2-.278**2)]],
  ];
  const tracer = destinations.map(([from,to],i) => {
    const inlet = [from[0]+bladeX,.026,from[2]+.049];
    conduit(barrel,'blue',[.422,.145-i*.037,.321],inlet,.028);
    conduit(barrel,'steel',inlet,[from[0]+bladeX,from[1],from[2]],.043);
    moving(conduit(flow,'cyan',from,to,.014)).name = 'Dicing coolant stream '+side+' '+i;
    const drop = moving(drum(flow,'white',...from,.024,.026,'x'));
    drop.name = 'Dicing coolant tracer '+side+' '+i;
    return {drop,from:point(...from),to:point(...to)};
  });
  flow.visible = false;
  return {spindle,blade,cuttingRim,flow,tracer};
}

function bladeSetup(stage, side, z) {
  const x = side*(spindleSpacing-bladeOffset);
  const setup = group(stage,'Non-contact blade tip setup '+side,x,.36,z);
  const beamHeight = .014;
  block(stage,'frame',x,-.048,z-.236,.56,.12,.64);
  block(setup,'charcoal',0,-.32,0,.49,.11,.25);
  block(setup,'steelDark',0,-.259,0,.47,.028,.23);
  for (const direction of [-1,1]) {
    block(setup,'steel',direction*.19,-.15,0,.109,.28,.094);
    block(setup,'frame',direction*.188,beamHeight,0,.095,.13,.15);
    drum(setup,'steelDark',direction*.135,beamHeight,0,.075,.025,'x');
    drum(setup,direction<0?'amber':'cyan',direction*.119,beamHeight,0,.048,.019,'x');
    conduit(setup,'blue',[direction*.246,-.249,-.07],[direction*.181,-.026,.050],.026);
    conduit(setup,'cyan',[direction*.211,-.249,.085],[direction*.133,.064,.048],.021);
    conduit(setup,'steel',[direction*.187,-.085,.056],[direction*.145,-.018,.010],.025);
  }
  const suffix = side<0?'':' right';
  const sent = moving(block(setup,'gold',-.061,beamHeight,0,.116,.011,.015));
  sent.name = 'Blade setup emitter path'+suffix;
  const received = moving(block(setup,'gold',.061,beamHeight,0,.116,.011,.015));
  received.name = 'Blade setup receiver path'+suffix;
  const signal = moving(block(setup,'green',.20,.087,.025,.054,.026,.066));
  signal.name = 'Blade setup receiver indicator'+suffix;
  return {setup,beamHeight,sent,received,signal};
}

function dicingChuck(stage, waferRadius, apertureX) {
  const turn = Math.PI*2;
  function section(parent, name, color, profile, start = 0, length = turn) {
    const material = materials[color].clone();
    material.side = THREE.DoubleSide;
    const piece = new THREE.Mesh(new THREE.LatheGeometry(
      profile.map(([r,y])=>new THREE.Vector2(r,y)),48,start,length,
    ),material);
    piece.name = name;
    parent.add(piece);
    return piece;
  }
  function ring(parent,name,color,inner,outer,lower,upper,start,length) {
    return section(parent,name,color,[[inner,lower],[outer,lower],[outer,upper],[inner,upper],[inner,lower]],start,length);
  }
  const stationary = group(stage,'Dicing stationary vacuum shaft');
  ring(stationary,'Bored fixed vacuum shaft','steel',.041,.126,.045,.217);
  ring(stationary,'Fixed shaft support flange','frame',.041,.176,.047,.070);
  ring(stationary,'Fixed bearing inner race','charcoal',.126,.165,.119,.191);
  const seal = rim(stationary,'charcoal',0,.218,0,.188);
  seal.name = 'Rotary face seal on fixed shaft';
  const bearing = group(stage,'Dicing rotary bearing cage');
  const steelBall = new THREE.SphereGeometry(.021,10,8);
  for (let i=0;i<16;i++) {
    const angle = i*turn/16;
    const ball = new THREE.Mesh(steelBall,materials.steel);
    ball.position.set(.185*Math.sin(angle),.155,.185*Math.cos(angle));
    bearing.add(ball);
  }
  const rotor = group(stage,'Dicing theta rotor');
  ring(rotor,'Dicing outer bearing race','steelDark',.206,.230,.119,.191);
  ring(rotor,'Sectioned rotary sleeve','frame',.230,.325,.088,.226,Math.PI*.29,Math.PI*1.42);
  const shield = group(rotor,'Dicing sightline cover');
  ring(shield,'Service cover segment','frame',.230,.325,.088,.226,-Math.PI*.29,Math.PI*.58);
  const stator = group(stationary,'Dicing stationary torque motor stator');
  const magnets = group(rotor,'Dicing rotating torque motor magnets');
  ring(stator,'Torque motor stator core','steelDark',.126,.174,.073,.115);
  for (let i=0;i<16;i++) {
    const angle = i*turn/16;
    const coil = block(stator,'copper',.195*Math.sin(angle),.093,.195*Math.cos(angle),.045,.038,.045);
    coil.rotation.y = angle;
    const magnet = block(magnets,i%2?'purple':'cyan',.238*Math.sin(angle),.093,.238*Math.cos(angle),.053,.040,.026);
    magnet.rotation.y = angle;
  }
  const cap = group(rotor,'Removable rotary seal plate');
  ring(cap,'Seal plate through port','steel',.041,.360,.223,.256);
  for (let i=0;i<8;i++) {
    const angle = i*turn/8;
    drum(cap,'frame',.319*Math.cos(angle),.260,.319*Math.sin(angle),.046,.019);
  }
  const plenum = group(rotor,'Dicing vacuum plenum');
  ring(plenum,'Manifold floor with shaft port','steelDark',.041,.633,.258,.283);
  ring(plenum,'Machined porous plate recess','steel',.598,.638,.283,.360);
  for (let i=0;i<6;i++) {
    const support = group(plenum,'Vacuum plenum support rib');
    support.rotation.y = (i+.5)*turn/6;
    block(support,'frame',0,.296,.355,.048,.026,.45);
  }
  const ceramic = group(rotor,'Dicing porous ceramic insert');
  const faceY = .360;
  const face = new THREE.Shape().absarc(0,0,.598,0,turn);
  const sites = [];
  for (const [radius,count] of [[0,1],[.18,6],[.34,12],[.51,18]]) {
    for (let i=0;i<count;i++) {
      const angle = i*turn/count;
      const x = radius*Math.sin(angle), z = radius*Math.cos(angle);
      face.holes.push(new THREE.Path().absarc(x,-z,.012,0,turn,true));
      if (radius === .51 && i%3 === 0) sites.push([x,z]);
    }
  }
  const plate = new THREE.Mesh(new THREE.ExtrudeGeometry(face,{
    depth:.054,bevelEnabled:false,curveSegments:14,
  }),materials.skin);
  plate.rotation.x = -Math.PI/2;
  plate.position.y = faceY-.054;
  plate.name = 'Dicing ceramic face with open pores';
  ceramic.add(plate);

  const carrier = group(rotor,'Dicing film-frame carrier');
  ring(carrier,'Stainless dicing frame','steel',.699,.804,.306,.344);
  const film = section(carrier,'Dicing tape on frame','cyan',[
    [0,.360],[.596,.360],[.704,.326],[.704,.337],[.598,.373],[0,.373],[0,.360],
  ]);
  const waferShape = new THREE.Shape().absarc(0,0,waferRadius,-Math.PI/2+.04,Math.PI*1.5-.04)
    .lineTo(0,-waferRadius+.020).closePath();
  waferShape.holes.push(new THREE.Path().moveTo(apertureX-.063,-.063)
    .lineTo(apertureX+.063,-.063).lineTo(apertureX+.063,.063).lineTo(apertureX-.063,.063).closePath());
  const aperture = group(carrier,'PK-11 reference die aperture',apertureX,.373,0);
  const deformWitnessTape = dieTape(aperture,.0004,[.045,.063,.085,.10,.118],'PK-11 tracked wafer tape window');
  const sample = new THREE.Mesh(new THREE.ExtrudeGeometry(waferShape,{
    depth:.038,bevelEnabled:false,curveSegments:36,
  }),materials.blue);
  sample.rotation.x = -Math.PI/2;
  sample.position.y = .373;
  sample.name = 'Dicing indexed wafer';
  carrier.add(sample);
  const waferGrid = group(carrier,'Dicing street grid');
  for (let i=-4;i<=4;i++) {
    const offset = i*.12;
    const chord = 2*Math.sqrt(.54**2-offset**2);
    const street = block(waferGrid,'steel',offset,.413,0,.009,.004,chord);
    if (Math.abs(i)===2) moving(street).name = 'Dicing coupon street '+Math.sign(i);
    if(i) block(waferGrid,'steel',0,.413,offset,chord,.004,.009);
  }
  const traceable = (material,opacity) => {
    const tint = material.clone();
    tint.transparent = true;
    tint.opacity = opacity;
    tint.depthWrite = false;
    return tint;
  };
  const clearSample = traceable(sample.material,.33);
  const clearFilm = traceable(film.material,.47);
  const filmMaterial = film.material;
  const pickupDatum = group(carrier,'PK-11 film-frame transfer datum',0,.344,0);
  for (const side of [-1,1]) moving(block(pickupDatum,'gold',side*.752,.002,0,.071,.015,.095)).name='PK-11 frame handling lug '+side;
  const clamps = [-1,1].map(side => {
    block(rotor,'steelDark',side*.526,.200,0,.447,.058,.194);
    for (const z of [-.063,.063]) drum(rotor,'steel',side*.435,.234,z,.046,.016);
    const base = group(rotor,'Pneumatic dicing clamp '+side,side*.895,.272,0);
    base.rotation.y = side === 1 ? 0 : Math.PI;
    block(base,'frame',-.075,-.083,0,.36,.065,.218);
    block(base,'steel',-.130,.0225,0,.084,.023,.180);
    ring(base,'Clamp actuator wall','steelDark',.026,.078,-.051,.045);
    drum(base,'copper',.063,-.026,.074,.062,.051,'z');
    const jaw = group(base,'Swing clamp jaw '+side);
    drum(jaw,'steel',0,.050,0,.048,.135);
    block(jaw,'gold',-.083,.091,0,.218,.028,.079);
    const foot = moving(block(jaw,'charcoal',-.170,.083,0,.063,.022,.084));
    foot.name = 'Dicing frame contact pad '+side;
    return jaw;
  });

  const valve = group(stage,'Fixed rotary vacuum feed',.58,.111,.68);
  block(valve,'charcoal',.068,-.025,0,.196,.106,.166);
  drum(valve,'steel',0,0,0,.104,.084,'x');
  const state = moving(block(valve,'green',.093,.037,.079,.057,.024,.016));
  const corners = [[0,.074,0],[0,.030,0],[0,.030,.56],[.23,.030,.66],[.54,.111,.68]];
  const routes = corners.slice(1).map((end,i)=>[corners[i],end]);
  const air = new THREE.MeshBasicMaterial({color:0x9eeef3});
  const pipe = traceable(materials.blue,.42);
  routes.forEach(([start,end])=>{conduit(stage,'blue',start,end,.038).material=pipe;});
  const markers = group(stage,'Dicing suction paths');
  const flow = new THREE.BufferGeometry().setFromPoints(corners.map(coordinates=>point(...coordinates)));
  markers.add(new THREE.Line(flow,new THREE.LineBasicMaterial({color:air.color})));
  const linePath = coordinates => {
    const path = new THREE.CurvePath();
    coordinates.slice(1).forEach((end,i)=>path.add(new THREE.LineCurve3(point(...coordinates[i]),point(...end))));
    return path;
  };
  const porosity = group(rotor,'Dicing rotating suction paths');
  const traces = sites.map(([x,z]) => {
    const dots = [
      moving(drum(porosity,'cyan',0,0,0,.022,.016)),
      moving(drum(porosity,'cyan',0,0,0,.022,.016)),
    ];
    dots.forEach(dot=>{dot.material=air;dot.name='Dicing suction tracer';});
    return {dots,path:linePath([[x,.360,z],[x,.291,z],[0,.291,0],[0,.074,0]])};
  });
  const fixedDots = Array.from({length:7},()=>{
    const dot = moving(drum(markers,'cyan',0,0,0,.025,.025));
    dot.material=air;
    dot.name='Dicing fixed suction tracer';
    return dot;
  });
  const hose = linePath(corners);
  function showSuction(active,p) {
    porosity.visible = markers.visible = state.visible = active;
    traces.forEach(({dots,path},i)=>dots.forEach((dot,j)=>{
      if (active) path.getPoint((p*2.8+(i+j*3)/6)%1,dot.position);
      else dot.position.set(0,0,0);
    }));
    fixedDots.forEach((dot,i)=>{
      if (active) hose.getPoint((p*3.3+i/fixedDots.length)%1,dot.position);
      else dot.position.set(0,0,0);
    });
  }
  function lock(swing,pressure) {
    for (const jaw of clamps) {
      jaw.rotation.y = 1.52*(1-swing);
      jaw.position.y = .072*(1-pressure);
    }
  }
  return {
    carrier,aperture,pickupDatum,deformWitnessTape,
    mount(t, selected) {
      const gap = 1-t;
      rotor.rotation.y = bearing.rotation.y = 0;
      shield.visible = !selected;
      cap.position.y = .102*gap;
      plenum.position.y = .228*gap;
      ceramic.position.y = .406*gap;
      carrier.position.set(0,.622*(1-ease(t,0,.73)),0);
      deformWitnessTape(0);
      sample.material = materials.blue;
      film.material = filmMaterial;
      lock(ease(t,.73,.90),ease(t,.90,1));
      showSuction(false,0);
    },
    run(p) {
      const sweep = (start,peak,back,end) => ease(p,start,peak)-ease(p,back,end);
      const hold = p > .225 && p < .858;
      const rotation = ease(p,.468,.565);
      rotor.rotation.y = Math.PI/2*rotation;
      bearing.rotation.y = rotor.rotation.y/2;
      const travel = .58*(sweep(.25,.34,.38,.452)+sweep(.59,.69,.734,.82));
      stage.position.z = .28+travel;
      carrier.position.y = .079*(1-ease(p,.014,.113)+ease(p,.949,1));
      lock(ease(p,.113,.172)-ease(p,.907,.946),ease(p,.174,.219)-ease(p,.862,.903));
      sample.material = hold ? clearSample : materials.blue;
      film.material = hold ? clearFilm : filmMaterial;
      showSuction(hold,p);
    },
  };
}

function frameTransfer(root,left,right,z,seatHeight) {
  const bridge = group(root,'PK-11 film-frame transfer bridge');
  const beamY = 3.24;
  for (const trackZ of [.24, .89]) {
    block(bridge,'frame',(left+right)/2,beamY,trackZ,right-left+.78,.13,.12);
    block(bridge,'steel',(left+right)/2,beamY+.083,trackZ,right-left+.68,.045,.055);
  }
  for (const x of [left-.36,right+.39]) block(bridge,'frame',x,1.89,-.07,.14,2.81,.18);
  const trolley = group(bridge,'PK-11 bridge carriage');
  block(trolley,'steelDark',0,beamY,.54,.43,.19,.86);
  for (const trackZ of [.24,.89]) drum(trolley,'steel',0,beamY+.09,trackZ,.13,.26,'z');
  const grip = group(trolley,'PK-11 frame gripper');
  const stem = moving(drum(grip,'steel',0,0,0,.11,1));
  block(grip,'frame',0,.18,0,1.65,.086,.23);
  const jaws = [-1,1].map(side=>{
    const jaw=group(grip,'PK-11 gripping pad '+side,side*.752,.020,0);
    block(jaw,'amber',0,.063,0,.10,.126,.105);
    block(jaw,'steel',0,0,0,.095,.021,.095).name='PK-11 grip shoe '+side;
    block(jaw,'steelDark',0,-.063,0,.095,.010,.095);
    return jaw;
  });
  const seat = group(bridge,'PK-11 frame receiver socket',right,seatHeight,z);
  for (const side of [-1,1]) {
    block(seat,'frame',side*.752,-.087,0,.14,.15,.14);
    for (const offset of [-.125,.125]) block(seat,'steel',side*.752,-.013,offset,.128,.026,.090);
    block(seat,'gold',side*.806,.017,0,.026,.061,.126);
  }
  return {bridge,seat,grip,mount(t){
    trolley.position.y=.35*(1-t);
    trolley.position.z=-.32*(1-t);
  },run(x,y,z,clamp,park){
    trolley.position.x=x;
    grip.position.set(0,y+.344+.31*park,z);
    stem.position.y=(beamY-grip.position.y)/2;
    stem.scale.y=beamY-grip.position.y;
    jaws.forEach((jaw,i)=>{jaw.position.x=(i===0?-1:1)*(.752+.16*(1-clamp));});
  }};
}

function grooveProfiler(root,carrier,left) {
  const rootGauge = group(root,'PK-11 groove inspection microscope',left,0,0);
  for (const x of [-.93,.93]) block(rootGauge,'frame',x,1.56,.68,.15,1.99,.18);
  block(rootGauge,'steelDark',0,2.46,.68,2.13,.23,.20);
  const optics = group(rootGauge,'PK-11 groove profiler head',0,2.15,.68);
  block(optics,'steel',0,.24,0,.38,.25,.31);
  drum(optics,'charcoal',0,0,0,.22,.37);
  drum(optics,'cyan',0,-.201,0,.14,.042);
  const beam=block(optics,'cyan',0,-.56,0,.019,.70,.019);
  beam.material=new THREE.MeshBasicMaterial({color:0x76f5df, transparent:true, opacity:.55});
  const readings = group(carrier,'PK-11 cut profiles');
  const sites=[-1,1].map(side=>[-.20,0,.20].map((z,i)=>{
    const slice=group(readings,'PK-11 cut section '+side+' '+i,side*.24,.411,z);
    const walls=[-1,1].map(direction=>group(slice,'PK-11 groove wall '+side+' '+i+' '+direction));
    const floor=group(slice,'PK-11 groove floor '+side+' '+i);
    const chip=group(walls[1],'PK-11 chip boundary '+side+' '+i,.0025,0,0);
    for (const wall of walls) block(wall,'gold',0,-.004,0,.005,.007,.026);
    block(floor,'purple',0,0,0,.025,.002,.021);
    const notch=new THREE.Shape().moveTo(0,0).lineTo(.007,.008).lineTo(0,.015).closePath();
    const edge=new THREE.Mesh(new THREE.ExtrudeGeometry(notch,{depth:.002,bevelEnabled:false}),materials.charcoal);
    edge.rotation.x=-Math.PI/2;
    chip.add(edge);
    return {slice,walls,floor};
  }));
  return {rootGauge,optics,readings,sites};
}

function dicing(root, shell) {
  // DFD6363 and AD830Plus are separate reference enclosures in the same cell.
  const left = -1.96;
  const right = 1.96;
  const waferRadius = .575;
  const apertureX = .40;
  let inspectingChuck = false;
  bench(root, left, 0, 3.35, 3.65);
  bench(root, right, 0, 3.35, 2.13);
  dfd6363Cover(shell,left);
  ad830PlusCover(shell,right);
  const controllerInspection=ad830PlusController(root,right);

  const stage = group(root, '真空走台', left, .8, .28);
  railPair(root, left, .62, .02, 1.13, 3.65);
  for (const side of [-1,1]) block(stage,'steelDark',side*.477,0,-.07,.48,.14,1.30);
  block(stage,'frame',0,.019,-.190,.67,.096,.141);
  for (const x of [-.565,.565]) for (const z of [-.51,.51]) {
    block(stage,'frame',x,-.062,z,.171,.037,.28);
  }
  const chuck = dicingChuck(stage,waferRadius,apertureX);
  const profiler = grooveProfiler(root,chuck.carrier,left);
  const cutLength = Math.sqrt(waferRadius**2-(spindleSpacing-bladeOffset)**2);
  const kerfs = [-1,1].map(side => {
    const mark = moving(block(chuck.carrier,'charcoal',side*(spindleSpacing-bladeOffset),.416,0,bladeFace*2,.006,1));
    mark.name = 'Dicing kerf witness '+side;
    return mark;
  });
  // The more offset spindle still has to traverse the entire witness street.
  const stageAt = p => .28+setupTravel*(ease(p,.01,.085)-ease(p,.23,.31))+
    Math.sin(ease(p,.36,.98)*Math.PI*2)*.98;
  const lowered = (p,offset) => (ease(p,.355,.42)-ease(p,.92,.97))*(1-ease(offset,cutLength+.024,cutLength+.15));

  for (const x of [-1.35, 1.35]) {
    block(root, 'frame', left + x, 1.5, -.80, .25, 2, .31);
  }
  block(root, 'steelDark', left, 2.35, -.81, 2.64, .28, .28);
  const saws = [];
  for (const side of [-1, 1]) {
    const saw = group(root, 'Dicing opposed spindle '+side, left + side * spindleSpacing, 1.56, side * .16);
    saws.push({ saw, side, ...dicingSpindle(saw,side), sensor:bladeSetup(stage,side,1.226+side*.16) });
  }
  const handler = dfdFrameHandling(root,left);
  const setupTravel = saws[0].saw.position.z-saws[0].sensor.setup.position.z-.28;

  const frame = group(root, '供料转盘', right - .58, .99, .63);
  const tapeHeight = .120;
  const tapeY = frame.position.y+tapeHeight;
  const receiverX = right-.58-apertureX;
  const receiverY = tapeY-.373;
  const transfer = frameTransfer(root,left,receiverX,.63,receiverY+.306);
  const ringProfile = [[.386,.073],[.454,.073],[.454,.124],[.386,.124],[.386,.073]]
    .map(([r,y]) => new THREE.Vector2(r,y));
  frame.add(new THREE.Mesh(new THREE.LatheGeometry(ringProfile,48),materials.steelDark));
  rim(frame, 'steel', 0, .124, 0, .864);
  const deformTape = dieTape(frame,tapeHeight);
  for (let x = -2; x <= 2; x++) {
    for (let z = -2; z <= 2; z++) {
      if (Math.abs(x) + Math.abs(z) > 3 || (x === 0 && z === 0)) continue;
      block(frame, 'gold', x * .153, tapeHeight+.011, z * .153, .066, .022, .066);
    }
  }
  const dieY = tapeY+.020;
  const die = moving(block(root, 'gold', right - .58, dieY, .63, .12, .04, .12));
  die.name = 'Tracked picked bare die';
  const receiverCorners = [-1,1].map((side,index)=>{
    const fiducial = moving(block(die,'white',side*.365,.515,side*.365,.10,.03,.10));
    fiducial.name = 'PK-11 die corner '+index;
    return [side,index];
  });
  const ejector = group(root,'Tape underside ejector',right-.58,.84,.63);
  const barrelProfile = [[.122,-.17],[.182,-.17],[.182,.202],[.122,.202],[.122,-.17]]
    .map(([r,y]) => new THREE.Vector2(r,y));
  const barrelMaterial = materials.charcoal.clone();
  barrelMaterial.side = THREE.DoubleSide;
  ejector.add(new THREE.Mesh(new THREE.LatheGeometry(barrelProfile,26,Math.PI*.44,Math.PI*1.12),barrelMaterial));
  drum(ejector,'steel',0,-.17,0,.365,.043);
  const capShape = new THREE.Shape().absarc(0,0,.178,0,Math.PI*2,false);
  const pinPositions = [-.041,.041].flatMap(x => [-.041,.041].map(z => [x,z]));
  for (const [x,z] of pinPositions) capShape.holes.push(new THREE.Path().absarc(x,-z,.014,0,Math.PI*2,true));
  for (let i=0;i<12;i++) {
    const a = i*Math.PI/6;
    capShape.holes.push(new THREE.Path().absarc(.132*Math.cos(a),.132*Math.sin(a),.009,0,Math.PI*2,true));
  }
  const cap = new THREE.Mesh(new THREE.ExtrudeGeometry(capShape,{depth:.036,bevelEnabled:false,curveSegments:8}),materials.steel);
  cap.rotation.x = -Math.PI/2;
  cap.position.y = .233;
  cap.name = 'Vacuum ejector cap with real bores';
  ejector.add(cap);
  rim(ejector,'cyan',0,.265,0,.267);
  conduit(ejector,'blue',[.145,.154,.04],[.335,.075,.23],.055);
  conduit(ejector,'blue',[.335,.075,.23],[.50,-.18,.39],.055);
  const needle = group(ejector,'Ejector pin carrier',0,.19,0);
  drum(needle,'copper',0,-.096,0,.173,.064);
  drum(needle,'steelDark',0,-.183,0,.075,.154);
  const sleeve = new THREE.LatheGeometry([
    [.0094,.138],[.0145,.138],[.0145,.182],[.0094,.182],[.0094,.138],
  ].map(([radius,y])=>new THREE.Vector2(radius,y)),16);
  for (const [i,[x,z]] of pinPositions.entries()) {
    moving(drum(needle,'steel',x,-.018,z,.018,.178)).name = 'Tape ejector pin '+i;
    drum(needle,'gold',x,-.061,z,.033,.038);
    const guide = new THREE.Mesh(sleeve,materials.steelDark);
    guide.position.set(x,0,z);
    ejector.add(guide);
  }
  const substrate = group(root, '封装基板导轨', right + .68, 1.11, .63);
  // HITSZZB230018 documents this AD830Plus configuration. Choose the largest
  // documented substrate as the local rail and support witness.
  const specimenScale=.31/.102;
  const leadframeWidth=.102*specimenScale;
  const leadframeLength=.300*specimenScale;
  const leadframeThickness=.00076*specimenScale;
  const leadframeBottom=.04-leadframeThickness;
  const guideOffset=leadframeWidth/2+.027;
  const substrateGuides=group(root,'AD830Plus leadframe guide rails');
  railPair(substrateGuides, right + .46, .71, .63, 2*guideOffset, 1.58, 'x');
  const anvil=group(substrate,'AD830Plus magnetic anvil support');
  const insert=group(anvil,'AD830Plus replaceable anvil insert');
  const bearingFace=moving(block(insert,'steelDark',0,leadframeBottom-.056,0,leadframeLength*.87,.112,leadframeWidth));
  bearingFace.name='AD830Plus anvil bearing face';
  const insertBottom=leadframeBottom-.112;
  const halfLength=leadframeLength*.46, halfWidth=leadframeWidth*.5;
  const cradleOutline=new THREE.Shape([[-halfLength,-halfWidth],[halfLength,-halfWidth],
    [halfLength,halfWidth],[-halfLength,halfWidth]].map(([x,z])=>new THREE.Vector2(x,z)));
  for(const x of [-.182,.182])for(const z of [-.072,.072]){
    cradleOutline.holes.push(new THREE.Path().absarc(x,z,.031,0,Math.PI*2,true));
  }
  const cradle=new THREE.Mesh(new THREE.ExtrudeGeometry(cradleOutline,{depth:.048,bevelEnabled:false,curveSegments:16}),materials.steel);
  cradle.rotation.x=-Math.PI/2;
  cradle.position.y=insertBottom-.048;
  cradle.name='AD830Plus insert receiving face';
  anvil.add(cradle);
  const guideTop=.71+.08+.045/2-substrate.position.y;
  for(const x of [-.182,.182]) for(const side of [-1,1]) {
    const shoe=group(anvil,'AD830Plus rail contact shoe',x,guideTop,side*guideOffset);
    const shoeHeight=insertBottom-.048-guideTop;
    block(shoe,'steel',0,shoeHeight/2,0,.095,shoeHeight,.082);
    drum(anvil,'charcoal',x,insertBottom-.008,side*.072,.062,.016);
    block(anvil,'steel',x,.011,side*(leadframeWidth/2+.015),.11,.071,.030);
  }
  const leadframeAssembly=group(substrate,'AD830Plus removable leadframe witness assembly');
  const leadframe=moving(block(leadframeAssembly,'board',0,.04-leadframeThickness/2,0,leadframeLength,leadframeThickness,leadframeWidth));
  leadframe.name='AD830Plus 300×102×0.76 leadframe';
  for (let x = -2; x <= 2; x++) {
    const pad = block(leadframeAssembly, 'gold', x * .081, .047, 0, .065, .015, .121);
    if (x===0) moving(pad).name = 'Die attach witness pad';
  }
  for (const [side,index] of receiverCorners) {
    const target = moving(block(leadframeAssembly,'copper',side*.0438,.0545,side*.0438,.018,.005,.018));
    target.name = 'PK-11 placement fiducial '+index;
  }
  const alignment = group(root, '视觉定位模组', right + .52, 2.23, -.49);
  const visionBackplate=moving(block(root,'frame',right,1.92,-.88,2.68,.80,.43));
  for(const side of [-1,1])block(root,'frame',right+side*1.29,1.005,-.88,.13,1.03,.43);
  block(alignment, 'charcoal', 0, 0, 0, .47, .34, .43);
  drum(alignment, 'steel', 0, -.25, .09, .31, .17);
  drum(alignment, 'cyan', 0, -.345, .09, .22, .045);
  for (let i = 0; i < 5; i++) block(alignment, 'blue', -.16 + i * .08, .185, .03, .04, .04, .26);
  block(alignment,'frame',-.46,.048,.61,1.56,.128,.093);
  for (const [x,name] of [[-1.10,'pre-bond'],[.16,'post-bond']]) {
    const relay=group(alignment,'AD830Plus fixed '+name+' optical port',x,.022,1.12);
    block(alignment,'steelDark',x,.062,.766,.082,.083,.66);
    drum(relay,'steelDark',0,0,0,.168,.094);
    drum(relay,'cyan',0,-.056,0,.128,.027);
  }
  const dispenser=group(root,'AD830Plus dual dispense heads',right,1.32,-.31);
  for (const x of [-.275,.275]) {
    block(dispenser,'frame',x,.51,-.062,.164,.60,.19);
    drum(dispenser,'steel',x,.408,0,.12,.29);
    drum(dispenser,'charcoal',x,.218,0,.072,.11);
    drum(dispenser,'gold',x,.155,0,.026,.055);
    conduit(dispenser,'blue',[x,.54,0],[x,.67,-.19],.026);
  }

  const arm = group(root, '旋转吸嘴臂', right + .05, 1.81, .63);
  motor(root, right + .05, 1.31, .63, .33, .99, 'y');
  drum(arm, 'steel', 0, .022, 0, .45, .17);
  block(arm,'steelDark',.32,.04,0,.64,.14,.29);
  block(arm,'steel',.58,.036,0,.32,.128,.27);
  for(const x of [.485,.710])for(const z of [-.098,.098])drum(arm,'charcoal',x,.105,z,.044,.014);
  // The vendor specifies a double decoupled bond head and a rotary collet.
  // ASM's patent shows separate coarse approach and force-axis motion.
  const approach=group(arm,'AD830Plus approach axis carriage',.63,.082);
  for(const x of [-.120,.120]) {
    block(arm,'steel',.63+x,.088,.029,.029,.37,.052);
    block(approach,'steelDark',x,-.019,.029,.067,.107,.113);
  }
  block(approach,'frame',0,.015,.122,.259,.132,.068);
  const nozzle = group(arm, '真空吸针', .63, -.11, 0);
  nozzle.userData.angularBias=0;
  const force=group(arm,'AD830Plus independent load shaft collar',.63,.206);
  rim(force,'copper',0,0,0,.123);
  block(force,'amber',0,.013,-.040,.065,.036,.064);
  // The published close-up shows the stepped tool and its narrow collar.
  // Tool radii are representative; the unchanged witness datum is exact.
  const colletFace=-.285;
  const profile=[[.010,colletFace],[.034,colletFace],[.034,-.258],[.021,-.230],
    [.021,-.167],[.037,-.144],[.037,-.086],[.054,-.076],[.054,-.031],
    [.036,-.024],[.036,.267],[.010,.267],[.010,colletFace]];
  const collet=new THREE.Mesh(new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),32),materials.steel);
  collet.name='AD830Plus through-bored rotary collet';
  nozzle.add(collet);
  rim(nozzle,'gold',0,-.133,0,.08);
  const suction = moving(drum(nozzle,'cyan',0,-.164,0,.012,.18));
  suction.name = 'Die pickup vacuum witness';
  conduit(arm, 'blue', [.04, .145, .04], [.54, .145, .04], .035);
  conduit(arm, 'blue', [.54, .145, .04], [.64, .047, .04], .035);
  const vacuum = group(root, '真空歧管', right + 1.17, .79, -.40);
  block(vacuum, 'steel', 0, 0, 0, .60, .18, .29);
  for (let i = 0; i < 4; i++) drum(vacuum, 'copper', -.21 + i * .14, .12, 0, .075, .11);
  conduit(root, 'blue', [right + .05, .92, .60], [right + 1.17, .9, -.40], .055);

  function followCoupon() {
    die.position.copy(root.worldToLocal(chuck.aperture.localToWorld(point(0,.020,0))));
    die.rotation.y=chuck.carrier.parent.rotation.y;
  }

  const parts = [
    part('真空走台与旋转接头', '压爪锁住贴膜框架，多孔陶瓷盘吸住贴膜。走台回到导轨起点后转 90°，固定气路继续保持吸附。', [left, 1.05, .44],
      (t,_running,selected) => {
        inspectingChuck = selected;
        stage.position.z = .28+.46*(1-t);
        chuck.mount(t,selected);
      },
      p=>{chuck.run(p);followCoupon();},point(1.47,1.87,4.52)),
    part('相向气浮主轴与刀片', '两刀分别通过对射测高。抬刀回位后开启主轴和供液，再沿切割道进给。停液前先让刀刃退出晶圆。', [left, 1.38, -.10],
      t => {
        for (const {saw,side,spindle,flow,tracer,sensor} of saws) {
          const height = inspectingChuck ? 2.26 : 1.74 + .38 * (1 - t);
          saw.position.set(left + side * (spindleSpacing + .65 * (1 - t)), height, side * .16);
          spindle.position.x = -.70*(1-t);
          spindle.rotation.x = 0;
          flow.visible = false;
          sensor.sent.visible = sensor.received.visible = sensor.signal.visible = false;
          sensor.signal.material = materials.green;
          for (const {drop,from} of tracer) drop.position.copy(from);
        }
        for (const mark of kerfs) {
          mark.visible = false;
          mark.position.z = 0;
          mark.scale.z = 1;
        }
      },
      p => {
        const plunge = ease(p,.106,.169)-ease(p,.185,.223);
        const measuring = ease(p,.075,.098)-ease(p,.212,.230);
        stage.position.z = stageAt(p);
        for (const [index,{saw,side,spindle,blade,cuttingRim,flow,tracer,sensor}] of saws.entries()) {
          const offset = Math.abs(saw.position.z-stage.position.z);
          const pass = lowered(p,offset);
          const radius=Math.max(...cuttingRim.geometry.parameters.points.map(({x})=>x))*cuttingRim.scale.x;
          // The rim radius is the blade zero used in the following Z feed.
          const correction=radius-bladeRadius;
          cuttingRim.userData.appliedZeroOffset=ease(p,.23,.31)*correction;
          saw.position.y = 1.74-.18*pass-.18*measuring-.065*plunge+ease(p,.23,.31)*correction;
          spindle.rotation.x = side*Math.PI*12*ease(p,.30,.99);
          flow.visible = p > .32 && p < .975 && (p < .43 || offset < cutLength+.075);
          if (flow.visible) {
            tracer.forEach(({drop,from,to},i) => drop.position.copy(from).lerp(to,(p*10+i/3)%1));
          }
          const mark = kerfs[index];
          const bladeX = saw.position.x+side*(spindle.position.x+blade.position.x);
          mark.position.x = bladeX-stage.position.x;
          const profiles=profiler.sites[index];
          if(profiler.readings.visible) {
            const axial=cuttingRim.geometry.parameters.points.map(({y})=>y);
            profiles.forEach(({slice,walls,floor})=>{
              slice.position.x=mark.position.x;
              walls[0].position.x=Math.min(...axial);
              walls[1].position.x=Math.max(...axial);
              floor.position.y=0;
            });
          }
          if (p > .355) {
            let first = cutLength, last = -cutLength;
            // Fixed phase steps keep every earlier cut in the witness when seeking forwards.
            const samples = Math.floor((Math.min(p,.97)-.355)*200);
            for (let i=0;i<=samples;i++) {
              const at = .355+i/200;
              const z = saw.position.z-stageAt(at);
              const centerY=1.74-.18*lowered(at,Math.abs(z))+correction;
              if (Math.abs(z)<cutLength && centerY-radius<1.211) {
                first = Math.min(first,z-.009);
                last = Math.max(last,z+.009);
                if(profiler.readings.visible) for(const {slice,floor} of profiles) {
                  const offsetZ=Math.abs(z-slice.position.z);
                  if(offsetZ>=radius)continue;
                  const bottom=centerY-Math.sqrt(radius**2-offsetZ**2)-1.211;
                  floor.position.y=Math.min(bottom,floor.position.y);
                }
              }
            }
            mark.visible = last > first;
            if (mark.visible) {
              mark.scale.z = last-first;
              mark.position.z = (first+last)/2;
            }
          }
          const {setup,beamHeight,sent,received,signal} = sensor;
          const dy = saw.position.y-(stage.position.y+setup.position.y+beamHeight);
          const dz = saw.position.z-(stage.position.z+setup.position.z);
          const centered = Math.abs(bladeX-stage.position.x-setup.position.x)<.115;
          const blocked = centered && Math.hypot(dy,dz)<=radius;
          sent.visible = signal.visible = p>.086 && p<.225;
          received.visible = sent.visible && !blocked;
          signal.material = blocked ? materials.amber : materials.green;
        }
        followCoupon();
      },point(.74,1.95,5.35)),
    part('固定镜组与基板定位', '双视口固定在机架上。可换磁吸砧块独立落入砧座，滑靴留在导轨上。300 × 102 × 0.76 mm 引线框在砧块就位后落座。', [right + .14, 1.37, .45],
      t => {
        alignment.position.set(right + .52, 2.23 + (1 - t) * .75, -.49);
        insert.position.y=.20*(1-t);
        leadframeAssembly.position.y=.52*(1-t);
        frame.position.set(right - .58, .99 + .16 * (1 - t), .63 + .68 * (1 - t));
        frame.rotation.y = 0;
        substrate.position.x = right + .68 + .60 * (1 - t);
        die.position.set(right - .58, dieY + .16 * (1 - t), .63 + .68 * (1 - t));
        die.rotation.y = 0;
      },
      p => {
        frame.rotation.y = p * Math.PI;
        substrate.position.x = right + .68 + ease(p, .30, .74) * .36;
      }),
    part('胶带分离与贴装头', '真空把胶带外圈压在托台上。四角顶针顶起裸片下的胶带，吸嘴接走同一颗裸片，再转向基板。', [right-.14,1.23,.69],
      (t,running) => {
        arm.position.y = 1.81 + .65 * (1 - t);
        arm.rotation.y = Math.PI;
        nozzle.rotation.y = 0;
        nozzle.position.y = -.11 - .32 * (1 - t);
        approach.position.y = .082+.33*(1-t);
        force.position.y = .206-.32*(1-t);
        ejector.position.set(right-.58,.84-.33*(1-t),.63+.35*(1-t));
        cap.position.y = .233+.19*(1-t);
        needle.position.y = .19-.13*(1-t);
        suction.visible = false;
        if (!running) deformTape(0);
      },
      p => {
        const sweep = ease(p,.38,.66);
        const pinTravel = .095*(ease(p,.035,.15)-ease(p,.245,.36));
        needle.position.y = .19+pinTravel;
        const pinTop = ejector.position.y+needle.position.y+.071;
        const filmLift = Math.max(0,pinTop-tapeY);
        deformTape(filmLift);
        const raisedY = dieY+filmLift;
        const holdY = tapeY+.020+.086;
        const seated = substrate.position.y+.047+.0075+.020;
        const nozzleDieY = arm.position.y-.11+colletFace-.020;
        const pickup = ease(p,.092,.225)-ease(p,.225,.36);
        const place = ease(p,.68,.80)-ease(p,.83,.97);
        const pickupStroke=(nozzleDieY-holdY)*pickup;
        const seatStroke=nozzleDieY-seated;
        const pressing=seatStroke*place;
        const dip=pickupStroke+pressing;
        arm.rotation.y = Math.PI * (1 - sweep);
        nozzle.position.y = -.11 - dip;
        approach.position.y=.082-pickupStroke-Math.min(pressing,Math.max(0,seatStroke-.038));
        force.position.y=.206-dip;
        nozzle.rotation.y = (Math.PI-arm.rotation.y+nozzle.userData.angularBias)*ease(p,.60,.74);
        die.position.set(right-.58,raisedY,.63);
        suction.visible = p >= .225 && p < .82;
        if (suction.visible) {
          die.position.set(right + .05 + Math.cos(arm.rotation.y) * .63,
            nozzleDieY-dip,
            .63 - Math.sin(arm.rotation.y) * .63);
          die.rotation.y = arm.rotation.y+nozzle.rotation.y-Math.PI;
        } else if (p >= .82) {
          die.position.set(right+.68,seated,.63);
          die.rotation.y=nozzle.userData.angularBias;
        }
        return filmLift;
      },point(.20,2.15,4.15)),
  ];

  parts.push(part('同框转运与落片', '同一贴膜框携带见证晶圆和已分离的参考裸片。搬运夹具先抬离走台，再送往贴装座，吸嘴从同框取片并校正方向。', [0,1.92,.49],
    (t,_running,selected)=>{
      transfer.bridge.visible=selected;
      frame.visible=!selected;
      transfer.mount(t);
      transfer.run(left,.8,.28,0,1);
    },
    p=>{
      parts[1].run(.94);
      stage.position.z=.28;
      const sideways=ease(p,.28,.52);
      const lift=ease(p,.11,.25)-ease(p,.52,.66);
      const x=lerp(left,receiverX,sideways);
      const y=lerp(stage.position.y,receiverY,sideways)+1.85*lift;
      const z=lerp(stage.position.z,.63,sideways);
      const clamp=ease(p,.03,.10)-ease(p,.66,.71);
      const park=ease(p,.67,.73);
      transfer.run(x,y,z,clamp,park);
      chuck.carrier.position.copy(chuck.carrier.parent.worldToLocal(root.localToWorld(point(x,y,z))));
      if(p<.68) followCoupon();
      else chuck.deformWitnessTape(parts[3].run((p-.68)/.32));
    },point(.6,3.30,9.2)));
  parts.push(part('切槽轮廓与崩边', '光学头移到两条试切切槽上方，分别检查三处槽截面。读出实际切槽的开口、槽底、边缘和崩口位置。', [left,1.47,.44],
    (t,_running,selected)=>{
      profiler.rootGauge.visible=profiler.readings.visible=selected;
      profiler.optics.position.x=-.24;
      profiler.optics.position.y=2.15+.46*(1-t);
    },
    p=>{
      parts[1].run(.94);
      stage.position.z=.28;
      const side=p>=.5?1:-1;
      const travel=(2*p)%1;
      const along=lerp(-.20,.20,ease(travel,.20,.80));
      profiler.optics.position.x=.24*side;
      profiler.optics.position.z=.28+along;
      profiler.optics.userData.activeSide=side;
      profiler.optics.userData.activeSection=Math.round((along+.20)/.20);
    },point(.44,1.95,4.62)));
  parts.push(part('料匣升降与上下搬送臂', '实机剖视图中的升降料匣、预对准台、洗片转台和上下搬送臂各自展开。双臂按各自高度接触和托住贴膜框。', [left+.1,1.17,.70],
    (t,_running,selected)=>{
      handler.module.visible=selected;
      handler.module.position.z=.44*(1-t);
      handler.run(0);
      if (selected) {
        die.visible=false;
        chuck.carrier.visible=false;
        for (const {saw} of saws) saw.position.y=2.26;
      } else {
        die.visible=true;
        chuck.carrier.visible=true;
      }
    },handler.run,point(1.14,2.58,5.95)));
  parts.push({
    ...controllerInspection,
    mount(t,running,selected) {
      visionBackplate.visible=!selected;
      controllerInspection.mount(t,running,selected);
    },
  });
  return parts;
}

export function buildCutaway(id) {
  const root = new THREE.Group();
  root.name = id;
  const shell = group(root, '面板和上盖');
  shell.visible = false;
  const trainer = group(root, 'PK-11 dicer and bonder trainer');
  const parts = dicing(trainer, shell);
  const precisionStart = parts.length;
  parts.push(dfdRatedAxes(root,shell),dfdBladeChanger(root,shell));
  return makeInspection(root, shell, parts, index => {
    trainer.visible = shell.visible || index < precisionStart;
  });
}
