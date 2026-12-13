import * as THREE from 'three';
import {
  geometry, materials, point, ease, lerp, group, block,
  moving, drum, rim, conduit, railPair, motor, bench,
  glazing, signalTower, emergencyStop, operatorScreen, vents, part, makeInspection,
} from './equipment-cutaway-package-rig.js';

function m4871Cover(parent,x) {
  const shell = group(parent,'M4871 handler inspection windows and service doors',x,0,-.05);
  const face = 1.827;
  block(shell,'skin',0,1.575,-1.751,4.59,3.0,.11);
  block(shell,'skin',0,3.04,0,4.59,.15,3.62);
  for (const side of [-1,1]) {
    block(shell,'skin',side*2.249,1.562,0,.097,2.94,3.612);
    block(shell,'skin',side*1.147,.413,face,2.251,.65,.10);
    block(shell,'skin',side*1.147,1.093,face,2.251,.64,.10);
    vents(shell,side*1.147,1.093,face+.061,1.835,.41);
    vents(shell,side*1.147,.561,face+.062,1.85,.11);
    block(shell,'charcoal',side*.088,1.389,face+.067,.11,.029,.040);
  }
  block(shell,'skin',0,1.583,face,4.57,.325,.102);
  for (let i=0; i<11; i++) block(shell,'frame',-1.96+i*.385,1.615,face+.062,.050,.052,.027);
  block(shell,'skin',-1.64,2.351,face,1.273,1.209,.105);
  operatorScreen(shell,-1.65,2.188,face+.067,.76,.49);
  emergencyStop(shell,-2.10,2.573,face+.055);
  for (const x of [-.30,1.265]) {
    for (const side of [-1,1]) {
      block(shell,'steelDark',x+side*.744,2.373,face,.083,1.214,.080);
      block(shell,'steelDark',x,2.373+side*.565,face,1.57,.084,.080);
    }
    glazing(shell,x,2.373,face+.022,1.438,1.092,.020);
  }
  block(shell,'steel',.483,2.421,face+.098,.084,.51,.075);
  signalTower(shell,1.98,3.108,1.23);
}

function testerCover(parent,x) {
  const shell = group(parent,'Water-cooled tester service enclosure',x,0,-.05);
  for (const side of [-1,1]) {
    block(shell,'white',side*.872,1.66,0,.112,2.39,3.11);
    block(shell,'steelDark',side*.879,.405,0,.126,.201,3.16);
  }
  block(shell,'white',0,1.66,-1.567,1.851,2.39,.113);
  block(shell,'white',0,2.894,0,1.95,.112,3.18);
  block(shell,'frame',0,1.63,1.55,1.80,2.3,.083);
  for (let index=0;index<4;index++) {
    const y = .74+index*.47;
    block(shell,'steel',0,y,1.605,1.66,.429,.06);
    block(shell,'charcoal',-.51,y,1.652,.168,.064,.072);
    block(shell,'green',.655,y,1.654,.068,.058,.035);
  }
  block(shell,'white',0,2.721,1.618,1.79,.254,.099);
  block(shell,'red',0,2.746,1.677,1.19,.054,.024);
}

function traySingulator(root,tray) {
  const {x,y:feedY,z:feedZ} = tray.position;
  const magazineZ = .23;
  const stackY = 1.417;
  const pitch = .154;
  const trayBottom = .055;
  const fingerY = stackY-trayBottom-.023;
  const machine = group(root,'Input tray singulator',x,0,magazineZ);
  const rack = group(machine,'Sectioned JEDEC magazine');
  for (const side of [-1,1]) {
    for (const z of [-.36,.36]) {
      block(rack,'frame',side*.50,1.58,z,.066,.76,.12);
      block(rack,'steel',side*.466,1.59,z,.027,.76,.066);
    }
    block(rack,'frame',side*.514,1.875,-.045,.061,.092,.74);
    block(rack,'steel',side*.523,1.226,-.04,.096,.09,.79);
  }
  block(rack,'steel',0,1.944,-.39,1.06,.088,.079);
  const loaded = group(machine,'Retained device trays');
  for (let i=1;i<=3;i++) {
    const level = group(loaded,'Upper JEDEC tray',0,stackY+i*pitch,0);
    block(level,'blue',0,0,0,.87,.110,.74);
    for (const side of [-1,1]) {
      block(level,'steelDark',side*.389,.038,0,.077,.052,.70);
      block(level,'charcoal',0,.062,side*.328,.67,.037,.054);
    }
    for (let row=-1;row<=1;row++) for (let col=-1;col<=1;col++) {
      block(level,'charcoal',col*.228,.064,row*.204,.136,.034,.139);
      block(level,'board',col*.228,.092,row*.204,.115,.029,.111);
    }
  }
  const fingers = [];
  for (const side of [-1,1]) for (const z of [-.25,.25]) {
    block(machine,'steelDark',side*.584,fingerY,z,.164,.114,.145);
    const slide = group(machine,'Tray singulator finger',side*.507,fingerY,z);
    block(slide,'amber',-side*.042,0,0,.166,.046,.102);
    drum(slide,'steel',side*.10,0,0,.045,.152,'x');
    fingers.push({side,slide});
  }
  const elevator = group(machine,'Input tray elevator');
  block(elevator,'steel',0,-.034,0,.522,.068,.60);
  block(elevator,'charcoal',0,-.112,0,.29,.10,.46);
  for (const z of [-.26,.26]) {
    drum(machine,'steel',0,.971,z,.047,.72);
    block(elevator,'frame',0,-.091,z,.139,.12,.114);
  }
  drum(machine,'copper',0,.91,0,.063,.68);
  motor(machine,0,.533,0,.145,.179,'y');
  const conveyor = group(root,'Infeed rollers',x,0,magazineZ);
  for (const side of [-1,1]) {
    const xRail = side*.35;
    const length = feedZ-magazineZ+.67;
    block(conveyor,'charcoal',xRail,.855,(feedZ-magazineZ)/2,.078,.081,length);
    block(conveyor,'frame',xRail,.66,feedZ-magazineZ,.105,.33,.21);
    for (let i=0;i<=10;i++) {
      drum(conveyor,'steel',xRail,feedY-trayBottom-.026,-.30+(length-.056)*i/10,.052,.079,'x');
    }
  }
  return (phase,seated,selected) => {
    machine.visible = selected;
    rack.position.y = .38*(1-seated);
    const catchStack = ease(phase,.04,.19);
    const indexStack = ease(phase,.34,.49);
    const release = ease(phase,.24,.32)-ease(phase,.51,.62);
    const descend = ease(phase,.65,.79);
    const feed = ease(phase,.83,.995);
    loaded.position.y = -pitch*indexStack+.38*(1-seated);
    const separation = stackY-pitch-feedY;
    const magazineHeight = stackY-pitch*indexStack-separation*descend;
    tray.position.y = selected ? magazineHeight : feedY;
    tray.position.z = selected ? lerp(magazineZ,feedZ,feed) : feedZ;
    elevator.position.y = magazineHeight-trayBottom-.11*(1-catchStack)-.055*feed;
    for (const {side,slide} of fingers) slide.position.x = side*(.507+.188*release);
  };
}

function thermalPusher(lid) {
  const shoe = group(lid,'Thermal contact shoe');
  block(shoe,'copper',0,-.054,0,.177,.022,.177);
  const rtd=group(shoe,'FT-12 RTD sensor',.054,-.065,.049);
  rtd.userData.offsetC=0;
  block(rtd,'purple',0,.006,0,.036,.012,.022);
  conduit(shoe,'purple',[.054,-.059,.055],[.109,-.031,.113],.008);
  const heater = group(lid,'Ceramic heater and RTD');
  block(heater,'skin',0,-.037,0,.204,.012,.188);
  for (let i=0;i<7;i++) {
    const z = (i-3)*.020;
    block(heater,'copper',0,-.043,z,.149,.003,.006);
    if (i<6) block(heater,'copper',i%2 ? -.073 : .073,-.043,z+.010,.006,.003,.020);
  }
  block(heater,'gold',.083,-.043,.07,.017,.004,.024);
  conduit(heater,'purple',[.083,-.045,.073],[.135,-.029,.115],.009);

  const core = group(lid,'Counterflow cold block');
  const floor = new THREE.Shape().moveTo(-.184,-.141).lineTo(.184,-.141)
    .lineTo(.184,.141).lineTo(-.184,.141).closePath();
  const channelPitch = .032;
  const channelHeight = .070;
  for (let i=0;i<=8;i++) block(core,'copper',0,.058,(i-4)*channelPitch,.352,.047,.009);
  for (const x of [-.168,.168]) block(core,'copper',x,.058,0,.024,.047,.265);
  block(core,'copper',0,.005,0,.155,.072,.183);

  const tracers = ['cyan','purple'].flatMap((color,index) => {
    const circuit = group(core,'Independent coolant circuit '+index);
    const direction = index === 0 ? 1 : -1;
    const inlet = -.147*direction;
    const outlet = .106*direction;
    for (const x of [inlet,outlet]) {
      conduit(circuit,'frame',[x,.012,-.128],[x,.012,.159],.028);
      drum(circuit,'steel',x,.012,.155,.040,.032,'z');
      drum(circuit,color,x,.012,.174,.022,.009,'z');
    }
    return Array.from({length:4},(_,i)=>{
      const z = (i*2+index-3.5)*channelPitch;
      for (const x of [inlet,outlet]) {
        floor.holes.push(new THREE.Path().absarc(x,-z,.009,0,Math.PI*2,true));
        conduit(circuit,color,[x,.018,z],[x,channelHeight,z],.015);
      }
      conduit(circuit,color,[inlet,channelHeight,z],[outlet,channelHeight,z],.017);
      const drop = moving(drum(circuit,index === 0 ? 'white' : 'gold',inlet,.012,.159,.021,.018));
      drop.name = 'Counterflow tracer '+index+' '+i;
      const route = new THREE.CurvePath();
      const points = [[inlet,.012,.159],[inlet,.012,z],[inlet,channelHeight,z],
        [outlet,channelHeight,z],[outlet,.012,z],[outlet,.012,.159]].map(v=>point(...v));
      for (let j=1;j<points.length;j++) route.add(new THREE.LineCurve3(points[j-1],points[j]));
      return {drop,route,home:points[0]};
    });
  });
  const channelFloor = new THREE.Mesh(new THREE.ExtrudeGeometry(floor,{
    depth:.016,steps:1,curveSegments:8,bevelEnabled:false,
  }),materials.copper);
  channelFloor.name = 'Perforated cold block floor';
  channelFloor.rotation.x = -Math.PI/2;
  channelFloor.position.y = .019;
  core.add(channelFloor);
  const cover = group(lid,'Sealed coolant cover');
  const window = new THREE.Mesh(geometry.box,new THREE.MeshStandardMaterial({
    color:0x86b6b7,transparent:true,opacity:.16,roughness:.29,depthWrite:false,
  }));
  window.scale.set(.354,.018,.258);
  window.position.y = .0905;
  cover.add(window);
  for (const z of [-.132,.132]) block(cover,'steel',0,.092,z,.369,.021,.013);
  for (const x of [-.177,.177]) {
    block(cover,'steel',x,.092,0,.017,.021,.264);
    for (const z of [-.116,.116]) drum(cover,'steelDark',x,.108,z,.028,.015);
  }
  for (const x of [-.227,.227]) drum(lid,'steel',x,.064,0,.059,.231);

  return {
    rtd,
    mount(t) {
      cover.position.set(0,.26*(1-t),.11*(1-t));
      heater.position.y = -.092*(1-t);
      shoe.position.y = -.168*(1-t);
      for (const {drop,home} of tracers) {
        drop.position.copy(home);
        drop.visible = false;
      }
    },
    run(p,inContact) {
      for (const [i,{drop,route}] of tracers.entries()) {
        drop.visible = inContact;
        if (inContact) drop.position.copy(route.getPoint((p*4+i*.027)%1));
      }
    },
  };
}

function instrumentRack(root, rackX, socket, ball, pinY) {
  const rack = group(root,'FT-12 automatic test instrument rack',rackX);
  const seated = -.46;
  const mate = -1.044;
  const capture = .088;
  const travel = 1.24;
  const slot = 1.75;
  const cutMetal = materials.steel.clone();
  cutMetal.side = THREE.DoubleSide;
  const window = materials.cyan.clone();
  window.transparent = true;
  window.opacity = .29;
  window.depthWrite = false;
  const pipe = materials.blue.clone();
  pipe.transparent = true;
  pipe.opacity = .40;
  pipe.depthWrite = false;
  const springShape = new THREE.CatmullRomCurve3(Array.from({length:31},(_,i)=>{
    const angle = i*Math.PI/3;
    return point(.022*Math.cos(angle),i*.0026,.022*Math.sin(angle));
  }));
  const springMesh = new THREE.TubeGeometry(springShape,30,.0032,5,false);
  function coupling(parent,x,y,z,rear,name) {
    const fitting = group(parent,name,x,y,z);
    fitting.rotation.x = rear ? -Math.PI/2 : Math.PI/2;
    const profile = rear
      ? [[.049,-.063],[.075,-.063],[.075,.093],[.062,.126],[.039,.126],[.049,-.063]]
      : [[.035,-.055],[.046,-.055],[.046,.039],[.062,.047],[.062,.136],[.044,.136],[.035,-.055]];
    fitting.add(new THREE.Mesh(new THREE.LatheGeometry(
      profile.map(([r,h])=>new THREE.Vector2(r,h)),32,Math.PI*.30,Math.PI*1.40,
    ),cutMetal));
    rim(fitting,'charcoal',0,rear ? -.034 : .019,0,rear ? .094 : .074);
    const seal = rim(fitting,'steelDark',0,.009,0,.065);
    seal.name = name+' valve seat';
    const poppet = group(fitting,name+' poppet');
    drum(poppet,'gold',0,0,0,.062,.018);
    drum(poppet,'steelDark',0,.037,0,.024,.073);
    drum(poppet,'steel',0,-.0275,0,.018,.055).name = name+' pusher';
    const spring = moving(new THREE.Mesh(springMesh,materials.steel));
    fitting.add(spring);
    return lift => {
      poppet.position.y = .011+lift;
      spring.position.y = .028+lift;
      spring.scale.y = 1-lift/.078;
    };
  }
  function joinPath(points) {
    const route = new THREE.CurvePath();
    points.slice(1).forEach((end,i)=>route.add(new THREE.LineCurve3(point(...points[i]),point(...end))));
    return route;
  }
  for (const x of [-.76,.76]) {
    for (const z of [-1.10,.20]) block(rack,'frame',x,1.78,z,.085,2.48,.085);
    conduit(rack,'steel',[x,.57,-1.09],[x,2.94,.20],.041);
  }
  block(rack,'steelDark',0,.57,-.44,1.59,.085,1.45);
  block(rack,'frame',0,3.03,-.44,1.58,.09,1.47);
  block(rack,'board',0,1.65,-1.197,.70,2.11,.075);
  for (const [side,color] of [[-1,'blue'],[1,'copper']]) {
    conduit(rack,color,[side*.489,.56,-1.302],[side*.489,2.49,-1.302],.11);
    for (const at of [.64,1.44,2.39]) block(rack,'steelDark',side*.489,at,-1.311,.169,.065,.18);
  }
  const deck = group(rack,'FT-12 instrument card guide');
  const trays = Array.from({length:4},(_,i)=>{
    const y = .79+i*.48;
    for (const x of [-.648,.648]) {
      block(deck,'steel',x,y-.032,-.44,.079,.046,1.34);
      block(deck,'charcoal',x*1.065,y+.012,-.44,.027,.066,1.34);
    }
    const receiver = group(rack,'FT-12 fixed electrical socket '+i,0,y+.018,mate);
    block(receiver,'charcoal',0,.010,-.041,.57,.097,.084);
    for (const side of [-1,1]) block(receiver,'steelDark',side*.285,.012,.009,.056,.079,.087);
    for (let j=0;j<12;j++) block(receiver,'gold',-.236+j*.043,.030,.007,.018,.012,.057);
    const board = group(rack,i===2?'FT-12 service cassette':'FT-12 seated cassette',0,y,seated);
    block(board,'board',0,0,-.007,1.25,.043,1.019);
    block(board,'steelDark',0,-.005,.520,1.40,.276,.086);
    for (let j=0;j<12;j++) block(board,'gold',-.236+j*.043,.029,-.561,.016,.019,.111);
    for (const side of [-1,1]) block(board,'steel',side*.613,-.004,-.016,.038,.048,1.034);
    const cover = group(board,i===2 ? 'FT-12 cassette cold plate lid' : 'Installed cold plate lid');
    const cap = moving(block(cover,'steel',0,.162,-.022,1.08,.031,.71));
    for (const x of [-.49,.49]) for (const z of [-.34,.30]) {
      drum(cover,'steelDark',x,.178,z,.057,.026);
    }
    for (const x of [-.322,0,.322]) {
      block(board,'charcoal',x,.058,-.035,.224,.072,.24);
      block(board,'copper',x,.102,-.035,.231,.016,.248);
    }
    block(board,'steelDark',0,.112,-.020,1.04,.018,.70);
    const handle = group(board,i===2 ? 'FT-12 cassette retaining lever' : 'Installed retaining lever',-.487,-.037,.575);
    drum(handle,'steel',0,0,0,.070,.078,'x');
    block(handle,'steel',0,-.027,.053,.086,.062,.156);
    block(handle,'charcoal',0,-.027,.139,.100,.080,.056);
    const led = moving(block(board,'green',.482,.035,.569,.063,.047,.030));
    led.name = i===2?'FT-12 cassette link witness':'FT-12 slot witness';
    return {board,cover,cap,handle,led};
  });
  const active = trays[2];
  const slides = group(rack,'FT-12 telescopic service guides',0,slot-.060,seated);
  for (const x of [-.65,.65]) block(slides,'steel',x,0,0,.042,.035,1.29);
  const valves = [-.489,.489].flatMap((x,i)=>[
    coupling(rack,x,slot+.115,mate,true,i?'FT-12 rack return':'FT-12 rack supply'),
    coupling(active.board,x,.115,mate-seated,false,i?'FT-12 card return':'FT-12 card supply'),
  ]);
  for (const side of [-1,1]) {
    for (const y of [.79,1.27,2.23]) {
      drum(rack,'steel',side*.489,y+.115,-1.171,.102,.211,'z');
      drum(rack,'steelDark',side*.489,y+.115,mate,.082,.084,'z');
    }
  }
  const waterLocal = [[-.489,.115,-.448],[-.489,.132,-.333],[-.379,.132,-.268],
    [-.379,.132,.255],[-.218,.132,.255],[-.218,.132,-.255],
    [.004,.132,-.255],[.004,.132,.255],[.226,.132,.255],[.226,.132,-.255],
    [.489,.132,-.255],[.489,.115,-.448]];
  waterLocal.slice(1).forEach((end,i)=>{
    conduit(active.board,'blue',waterLocal[i],end,.024).material=pipe;
  });
  const coolPoints = [[-.489,slot+.115,-1.304],[-.489,slot+.115,-1.169],
    [-.451,slot+.115,-1.135],[-.451,slot+.115,-.953],...waterLocal.map(([x,y,z])=>[x,slot+y,seated+z]),
    [.527,slot+.115,-.953],[.527,slot+.115,-1.135],[.489,slot+.115,-1.169],[.489,slot+.115,-1.304]];
  const coolantPath = joinPath(coolPoints);
  const coolant = Array.from({length:14},()=>{
    const dot = moving(drum(rack,'cyan',0,0,0,.025,.030));
    dot.name = 'FT-12 instrument coolant tracer';
    return dot;
  });
  const pcb = socket.position;
  const terminal = [pcb.x-rackX+ball,pcb.y+pinY,pcb.z+ball];
  const signalPoints = [[-.236,slot+.034,-.24],[-.236,slot+.034,-.544],[-.236,slot+.031,mate-.049],
    [-.236,slot+.031,-1.360],[.742,slot+.031,-1.36],[1.12,slot-.07,-1.49],
    [pcb.x-rackX-.34,pcb.y-.060,-1.49],[pcb.x-rackX-.34,pcb.y+.020,pcb.z-.267],
    [terminal[0],pcb.y+.020,terminal[2]],terminal];
  const route = joinPath(signalPoints);
  for (let i=3;i<signalPoints.length-2;i++) {
    conduit(rack,'blue',signalPoints[i],signalPoints[i+1],.053);
  }
  conduit(active.board,'gold',[-.236,.034,.22],[-.236,.034,-.124],.018);
  conduit(rack,'gold',signalPoints.at(-3),signalPoints.at(-2),.015);
  const trace = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(signalPoints.map(coordinates=>point(...coordinates))),
    new THREE.LineBasicMaterial({color:0xffd988,transparent:true,opacity:.48,depthTest:false}),
  );
  rack.add(trace);
  const pulse = moving(drum(rack,'gold',0,0,0,.066,.066));
  pulse.name = 'FT-12 BGA test pulse';
  pulse.material = new THREE.MeshBasicMaterial({color:0xffcf56});
  function connect(offset, locked) {
    active.board.position.z = seated+offset;
    slides.position.z = seated+offset/2;
    active.handle.rotation.x = -.88*(1-locked);
    valves.forEach(move=>move(Math.max(0,(capture-offset)/2)));
  }
  function activity(flowing,p,signal) {
    active.led.material = flowing ? materials.green : materials.amber;
    coolant.forEach((dot,i)=>{
      dot.visible = flowing;
      if (flowing) coolantPath.getPoint((p*3.5+i/coolant.length)%1,dot.position);
      else dot.position.set(0,0,0);
      const bore = dot.position.z > -1.136 && dot.position.z < -.951;
      dot.scale.set(bore ? .007 : .025,bore ? .012 : .030,bore ? .007 : .025);
    });
    trace.visible = pulse.visible = signal;
    if (signal) route.getPoint(ease(p,.555,.655)-ease(p,.674,.780),pulse.position);
    else pulse.position.set(0,0,0);
  }
  return {
    mount(t,_running,selected) {
      const offset = travel*(1-t);
      connect(offset,t);
      const lidGap = ease(offset,.61,travel);
      active.cover.position.set(0,.17*lidGap,-.15*lidGap);
      trays[3].board.visible = !selected;
      active.cap.material = materials.steel;
      activity(false,0,false);
    },
    run(p,contact) {
      const offset = travel*(1-ease(p,.06,.31)+ease(p,.884,.997));
      connect(offset,ease(p,.289,.343)-ease(p,.818,.875));
      const flowing = offset < .002 && p > .347 && p < .815;
      active.cap.material = flowing ? window : materials.steel;
      activity(flowing,p,flowing && contact && p>.555 && p<.78);
    },
    test(p,contact) {
      const cycle = .555 + .225*ease(p,.605,.638);
      activity(contact,cycle,contact && p>=.605 && p<=.638);
    },
  };
}

function alignmentCamera(root,x,z,ball) {
  const station = group(root,'FT-12 upward alignment camera',x,.98,z);
  block(station,'frame',0,-.139,0,.32,.277,.28);
  block(station,'steelDark',0,.029,0,.29,.124,.247);
  drum(station,'steel',0,.115,0,.178,.057);
  drum(station,'charcoal',0,.145,0,.102,.025);
  drum(station,'cyan',0,.159,0,.066,.014);
  rim(station,'steel',0,.133,0,.194);
  for (const side of [-1,1]) {
    block(station,'amber',side*.109,.103,0,.018,.018,.173);
    conduit(station,'blue',[side*.10,-.099,-.106],[side*.109,-.109,-.199],.027);
  }
  const reticle = group(station,'FT-12 package alignment reticle',0,.542,0);
  const light = new THREE.MeshBasicMaterial({color:0x88e9fb});
  const axis = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([
    point(0,-.344,0),point(0,-.060,0),
    point(-.123,0,0),point(.123,0,0),point(0,0,-.123),point(0,0,.123),
  ]),new THREE.LineBasicMaterial({color:0x88e9fb,transparent:true,opacity:.72}));
  reticle.add(axis);
  for (const side of [-1,1]) {
    const target = group(reticle,'FT-12 fiducial '+side,side*ball,0,side*ball);
    rim(target,'cyan',0,0,0,.038).material = light;
  }
  reticle.visible = false;
  return {station,reticle};
}

function kelvinFixture(socket,channels) {
  const board=group(socket,'FT-12 Kelvin reference load board');
  block(board,'board',0,-.05,-.37,.69,.068,.28);
  const source=group(board,'FT-12 Kelvin force source',-.19,.012,-.43);
  source.userData.current=.010;
  block(source,'charcoal',0,-.028,0,.18,.062,.09);
  const sense=group(board,'FT-12 Kelvin sense amplifier',.19,.012,-.43);
  sense.userData.gain=1;
  block(sense,'steelDark',0,-.028,0,.18,.062,.09);
  const force=group(board,'FT-12 contact force bridge',0,-.131,.36);
  force.userData.offsetN=0;
  block(force,'steelDark',0,-.044,0,.36,.071,.25);
  const loadPlate=group(force,'FT-12 press force witness plate',0,.018,0);
  block(loadPlate,'steel',0,0,0,.34,.038,.23);
  for(const x of [-.103,.103]) {
    block(force,'gold',x,-.014,0,.070,.015,.21);
    block(loadPlate,'copper',x,-.027,0,.045,.014,.091);
  }
  conduit(force,'purple',[.142,-.022,.091],[.24,-.022,.156],.015);
  const leads=channels.map(({tip,kind},index)=>{
    const from=kind==='force'?source:sense;
    const x=tip.position.x;
    const z=tip.position.z;
    const color=kind==='force'?'copper':'cyan';
    const path=[point(from.position.x+(index%2?.055:-.055),.012,-.385),point(x*2.4,.017,-.32),point(x,.022,z),point(x,.175,z)];
    for(let i=1;i<path.length;i++)conduit(board,color,path[i-1].toArray(),path[i].toArray(),.012);
    const pulse=moving(drum(board,color,0,0,0,.024,.021));
    pulse.material=new THREE.MeshBasicMaterial({color:kind==='force'?0xffb96d:0x6ce6fa});
    const route=new THREE.CurvePath();
    for(let i=1;i<path.length;i++)route.add(new THREE.LineCurve3(path[i-1],path[i]));
    return {pulse,route,kind};
  });
  return {board,force,loadPlate,trace(p,contact){
    for(const {pulse,route,kind} of leads){
      pulse.visible=contact;
      if(contact)route.getPoint(kind==='force'?(p*4)%1:1-(p*4)%1,pulse.position);
    }
  }};
}

function at93000Dock(root, teachingModel, shell) {
  const station = group(root,'AT93000 CTH docking station');
  station.visible = false;
  const matingY = .93;
  // MultiLane Site Preparation p. 7. Only the card cage carries the
  // published 520 × 380 × 160 mm dimensions, enlarged at 4 units/m.
  const width = 2.08, depth = 1.52, height = .64;
  const testhead = group(station,'V93000 CTH testhead docking surface');
  block(testhead,'frame',0,.24,.18,1.82,.48,1.93);
  block(testhead,'white',0,.63,0,2.55,.53,1.81);
  block(testhead,'blue',0,.56,.917,2.40,.24,.044);
  const landing = moving(block(testhead,'steel',0,matingY-.014,0,width+.12,.028,depth+.09));
  landing.name='AT93000 lower docking datum';
  const frame = group(station,'AT93000 520×380×160 cage');
  const casing = group(frame,'AT93000 dimensioned cage enclosure');
  for (const side of [-1,1]) {
    block(casing,'frame',side*(width/2-.045),height/2,0,.09,height,depth);
    block(casing,'steel',0,height/2,side*(depth/2-.037),width-.18,height,.074);
    block(frame,'steelDark',side*.91,.368,0,.10,.23,1.03);
    block(frame,'charcoal',side*.925,.425,0,.049,.080,.75);
  }
  const mountingShoe = moving(block(frame,'steel',0,.014,0,1.71,.028,1.30));
  mountingShoe.name='AT93000 cage bottom datum';
  const sleeveGeometry = new THREE.LatheGeometry([
    [.019,0],[.033,0],[.033,.076],[.019,.076],[.019,0],
  ].map(([r,y])=>new THREE.Vector2(r,y)),16);
  for (const x of [-.925,.925]) for (const z of [-.58,.58]) {
    const pin = group(testhead,'CTH locating pin',x,matingY,z);
    drum(pin,'steel',0,.041,0,.031,.082);
    const sleeve = group(frame,'AT93000 locating bore',x,0,z);
    sleeve.add(new THREE.Mesh(sleeveGeometry,materials.charcoal));
  }
  const family = group(frame,'AT93000 family board');
  block(family,'board',0,.076,0,1.88,.027,1.29);
  for (const z of [-.34,.34]) {
    const backplane=group(frame,'AT93000 power, clock and Ethernet backplane',0,.304,z);
    block(backplane,'board',0,0,0,1.64,.027,.142);
    block(backplane,'copper',-.47,.022,0,.43,.009,.047);
    block(backplane,'copper',.47,.022,0,.43,.009,.047);
    block(backplane,'steelDark',.753,.043,0,.078,.063,.073);
    for (const x of [-.71,-.49,.49,.71]) {
      block(backplane,'charcoal',x,.043,0,.085,.036,.061);
      block(backplane,'gold',x,.063,0,.068,.011,.038);
    }
  }
  const cassetteOffsets = [-.71,-.49,.49,.71];
  const cassettes=cassetteOffsets.map((x,index)=>{
    const cassette=group(frame,'AT93000 cassette '+(index+1),x,.378,0);
    block(cassette,'steelDark',0,.097,0,.155,.267,.54);
    for (const z of [-.315,.315]) block(cassette,'gold',0,.009,z,.088,.029,.076);
    block(cassette,'board',.080,.093,0,.025,.210,.479);
    for(const z of [-.16,0,.16])block(cassette,'charcoal',.096,.091,z,.020,.091,.075);
    return cassette;
  });
  const pitch = .206;
  for (const side of [-1,1]) {
    const pockets=group(frame,'AT93000 eight pogo segment cavities',0,0,side*.521);
    for (let row=0;row<=8;row++) {
      block(pockets,'charcoal',(row-4)*pitch,.520,0,.034,.24,.272);
    }
    for(const z of [-.124,.124]) block(pockets,'charcoal',0,.520,z,8*pitch,.24,.024);
  }
  const pogoX = -.5*pitch, pogoZ=.521;
  const pogo = group(frame,'E8028-PSD populated pogo segment',pogoX,.371,pogoZ);
  block(pogo,'steel',0,.117,0,.158,.237,.198);
  for (const x of [-.043,0,.043])for(const z of [-.055,0,.055]){
    drum(pogo,'gold',x,.2395,z,.015,.031);
  }
  const path=group(frame,'AT93000 utility inputs');
  for(const [index,material] of ['blue','copper','green'].entries()) {
    const z=-.19+index*.19;
    block(path,'charcoal',width/2,.19,z,.025,.077,.080);
    conduit(path,material,[width/2,.19,z],[width/2+.135,.19,z],.036);
  }
  const board = group(station,'AT93000 removable DUT loadboard');
  const boardFace=moving(block(board,'board',0,.023,0,1.91,.046,1.35));
  boardFace.name='AT93000 loadboard bottom datum';
  block(board,'charcoal',0,.104,0,.291,.121,.260);
  block(board,'white',0,.172,0,.209,.015,.198);
  block(board,'gold',pogoX,-.007,pogoZ,.13,.014,.147);
  for(const side of [-1,1]) {
    block(board,'gold',0,.049,side*.56,1.41,.007,.029);
    conduit(board,'copper',[pogoX,.052,pogoZ],[.18,.052,.14],.012);
  }
  function pose(lift,boardGap,cardLift) {
    frame.position.y = matingY+lift;
    board.position.y = frame.position.y+height+boardGap;
    cassettes[2].position.y=.378+cardLift;
  }
  return part('AT93000 测试头对接', 'CTH 测试头托住四卡匣框，底部 Family Board 连到已装弹针段。框体沿定位销坐实，再让卡匣和上方 DUT 负载板落座。', [0,1.39,0],
    (t,_running,selected)=>{
      station.visible=selected&&!shell.visible;
      teachingModel.visible=!station.visible;
      pose(.68*(1-t),.67*(1-t),.31*(1-t));
    },p=>{
      pose(.68*(1-ease(p,.10,.37)),.67*(1-ease(p,.66,.92)),.31*(1-ease(p,.41,.62)));
    },point(1.55,2.72,4.46));
}

function testCell(root, shell) {
  const rackX = -2.59;
  const handlerX = 1.02;
  bench(root, rackX, -.05, 1.89, 3.3);
  bench(root, handlerX, -.05, 4.6, 3.65);
  m4871Cover(shell,handlerX);
  testerCover(shell,rackX);

  const trays = [];
  for (const [i, name, color] of [
    [0, '上料盘', 'blue'], [1, '合格盘', 'green'], [2, '复核盘', 'red'],
  ]) {
    const x = handlerX - 1.17 + i * 1.17;
    const lift = group(root, name, x, .96, .96);
    if (i) {
      motor(root, x, .69, 1.06, .14, .34, 'y');
      block(lift, 'frame', 0, -.11, 0, .97, .13, .84);
    }
    block(lift, color, 0, 0, 0, .87, .11, .74);
    for (let col = -1; col <= 1; col++) {
      for (let row = -1; row <= 1; row++) {
        block(lift, 'steelDark', col * .255, .064, row * .22, .17, .025, .15);
        if (i === 0 && (col !== 0 || row === -1)) {
          block(lift,'charcoal',col*.255,.100,row*.22,.12,.047,.12);
        }
      }
    }
    trays.push(lift);
  }

  const inputX = trays[0].position.x;
  const inputZ = trays[0].position.z;
  const singulate = traySingulator(root,trays[0]);
  const socketX = handlerX + .14;
  const socketZ = -.66;
  const trayChipY = 1.091;
  const socketY = 1.18;
  const probeTipY = .239;
  const ballBottom = -.054;
  const contactChipY = socketY + probeTipY - ballBottom;
  const airborneChipY = 1.576;
  const pitch = [-.063,-.021,.021,.063];
  const ballGeometry = new THREE.SphereGeometry(.012,12,8);
  const packages = [0,.22].map((offset, index) => {
    const specimen = group(root,'Tracked BGA '+(index + 1),inputX,trayChipY,inputZ+offset);
    block(specimen,'charcoal',0,0,0,.168,.056,.168);
    block(specimen,'board',0,-.029,0,.168,.013,.168);
    block(specimen,'white',-.052,.029,.052,.025,.005,.025);
    const balls = new THREE.InstancedMesh(ballGeometry,materials.steel,16);
    balls.name = 'BGA solder ball array';
    const pose = new THREE.Matrix4();
    let ball = 0;
    for (const x of pitch) for (const z of pitch) balls.setMatrixAt(ball++,pose.makeTranslation(x,-.042,z));
    specimen.add(balls);
    const result = moving(block(specimen,'green',.047,.030,.046,.064,.006,.061));
    result.name = 'FT-12 package test result '+(index+1);
    // Distinct sample responses demonstrate a continuity measurement.
    specimen.userData.simulatedReturn = [.86,.19][index];
    const standard=group(specimen,'FT-12 reference resistor '+(index+1),0,.032,-.028);
    standard.userData.ohms=[10,47][index];
    block(standard,index===0?'copper':'purple',0,0,0,.061,.013,.024);
    for(const x of [-.031,.031])block(standard,'steel',x,0,0,.008,.014,.025);
    return {specimen,result};
  });
  const socket = group(root, '温控插座', socketX, socketY, socketZ);
  block(root, 'blue', socketX, .77, socketZ, 1.12, .48, .89);
  block(socket, 'steel', 0, -.13, 0, 1.05, .17, .77);
  block(socket, 'board', 0, -.025, 0, .78, .082, .62);
  const guideFrame = group(socket,'Sectioned socket guide');
  for (const x of [-.218,.218]) block(guideFrame,'charcoal',x,.104,0,.088,.177,.42);
  block(guideFrame,'charcoal',0,.104,-.174,.36,.177,.075);
  for (const x of [-.175,.175]) {
    drum(guideFrame,'steel',x,.199,-.137,.052,.024);
    drum(guideFrame,'steel',x,.199,.137,.052,.024);
  }
  const plungers = group(socket,'BGA upper plungers');
  const springs = [];
  const helix = new THREE.CatmullRomCurve3(Array.from({length:33},(_,i) => {
    const fraction = i/32;
    const angle = fraction*8*Math.PI;
    return point(Math.cos(angle)*.013,fraction*.098,Math.sin(angle)*.013);
  }));
  const springGeometry = new THREE.TubeGeometry(helix,32,.0032,5,false);
  const kelvinChannels = [];
  for (const x of pitch) for (const z of pitch) {
    block(socket,'gold',x,.020,z,.029,.008,.029);
    drum(socket,'steelDark',x,.047,z,.025,.050);
    if (z !== pitch.at(-1)) drum(socket,'steelDark',x,.124,z,.027,.105);
    else {
      const spring = moving(new THREE.Mesh(springGeometry,materials.copper));
      spring.name = 'BGA witness spring';
      spring.position.set(x,.075,z);
      springs.push(spring);
      socket.add(spring);
    }
    drum(plungers,'gold',x,.185,z,.019,.096);
    const tip = drum(plungers,'gold',x,.234,z,.023,.010);
    if(Math.abs(x)===pitch.at(-1) && Math.abs(z)===pitch.at(-1)) {
      const index=pitch.indexOf(x)*pitch.length+pitch.indexOf(z);
      moving(tip).name=index===15?'FT-12 reference pogo tip':'FT-12 Kelvin pogo '+index;
      kelvinChannels.push({tip,kind:index===0||index===15?'force':'sense'});
    }
  }
  const kelvin=kelvinFixture(socket,kelvinChannels);
  const correctedResponse=({specimen})=>{
    const amplifier=kelvin.board.getObjectByName('FT-12 Kelvin sense amplifier');
    const reference=packages[1].specimen.getObjectByName('FT-12 reference resistor 2');
    const gain=reference.userData.ohms*amplifier.userData.gain/47;
    return {gain,value:specimen.userData.simulatedReturn*amplifier.userData.gain/gain};
  };
  const measuredBin = sample => correctedResponse(sample).value>=.60?1:2;
  const lid = group(socket, '压接头', 0, .44, 0);
  const thermal = thermalPusher(lid);
  const indicator = moving(block(socket, 'amber', .37, .17, .26, .12, .10, .08));
  const rack = instrumentRack(root,rackX,socket,pitch.at(-1),probeTipY-.035);

  for (const side of [-1, 1]) {
    block(root, 'frame', handlerX + side * 1.85, 1.47, -.83, .19, 1.87, .25);
    block(root, 'frame', handlerX + side * 1.85, 1.47, 1.38, .19, 1.87, .25);
  }
  const gantryRails = group(root,'Handler gantry rails');
  railPair(gantryRails, handlerX, 2.36, .24, 2.21, 3.95, 'x');
  const bridge = group(root, 'XY 取放桥', inputX, 2.31, .21);
  railPair(bridge, 0, .015, 0, .27, 2.48);
  for (const z of [-1.1, 1.1]) {
    block(bridge, 'steelDark', 0, -.017, z, .50, .19, .32);
  }
  const head = group(bridge, '取放滑块', 0, -.21, inputZ - .21);
  block(head, 'purple', 0, 0, 0, .36, .27, .41);
  motor(head, .18, .10, 0, .19, .24, 'y');
  const pickup = group(head, 'Z 轴', 0, -.19, 0);
  drum(pickup, 'steel', 0, -.08, 0, .095, .28);
  drum(pickup, 'charcoal', 0, -.26, 0, .155, .091);
  block(pickup, 'cyan', -.12, -.02, 0, .062, .14, .13);
  for (let i = 0; i < 7; i++) block(head, 'frame', -.13 + i * .04, .149, -.11, .028, .05, .09);
  const vision = alignmentCamera(root,handlerX-.42,socketZ+.19,pitch.at(-1));

  function pressSocket(approach, compression) {
    const gap = socketY + .44 - .065 - (contactChipY + .028);
    lid.position.y = .44 - gap * approach - compression;
    plungers.position.y = -compression;
    for (const spring of springs) spring.scale.y = 1 - compression / .098;
    indicator.material = compression > .030 ? materials.green : materials.amber;
  }

  function resetPackages() {
    packages.forEach(({specimen,result},i) => {
      specimen.position.set(inputX,trayChipY,inputZ+i*.22);
      specimen.rotation.y = 0;
      specimen.userData.testResult = null;
      specimen.userData.appliedReferenceGain = null;
      result.visible = false;
    });
  }
  function placeInfeedPackages() {
    const {y,z} = trays[0].position;
    packages.forEach(({specimen},i)=>specimen.position.set(inputX,trayChipY+y-.96,z+i*.22));
  }
  function recordResult(sample) {
    const bin = measuredBin(sample);
    sample.specimen.userData.appliedReferenceGain=correctedResponse(sample).gain;
    sample.specimen.userData.testResult = bin === 1 ? 'pass' : 'review';
    sample.result.material = bin === 1 ? materials.green : materials.amber;
    sample.result.visible = true;
    return trays[bin];
  }

  return [
    part('料盘堆栈与逐盘上料', '升降台先托住整叠。挡爪退出让堆栈降一盘，再伸回托住倒数第二盘。最底一盘降到滚轮上，再送到取料位。', [inputX,1.31,.45],
      (t,_,selected) => {
        trays.forEach((tray, i) => {
          tray.position.y = .96;
          tray.position.z = .96;
        });
        singulate(0,t,selected);
        placeInfeedPackages();
      },
      p => {
        singulate(p,1,true);
        bridge.position.x = inputX+.61*(1-ease(p,.94,1));
        placeInfeedPackages();
      },point(.62,.91,3.31)),
    part('测试结果与分流', '吸头把器件送入插座。演示回测完成后，器件亮起合格或复核标记，再进入对应料盘。', [handlerX, 1.77, .32],
      t => {
        bridge.position.set(inputX, 2.31 + .59 * (1 - t), .21);
        head.position.z = inputZ - bridge.position.z;
        pickup.position.y = -.19;
        pickup.rotation.y = 0;
        resetPackages();
      },
      phase => {
        const index = Number(phase >= .5);
        const p = phase * 2 - index;
        const sample = packages[index];
        const {specimen} = sample;
        const output = p >= .638 ? recordResult(sample) : socket;
        const outputZ = output.position.z + (index && p >= .638 && measuredBin(sample)===measuredBin(packages[0]) ? .22 : 0);
        const sourceZ = inputZ + index * .22;
        if (index) {
          const first = recordResult(packages[0]);
          packages[0].specimen.position.set(first.position.x,trayChipY,first.position.z);
        }
        const intoTest = ease(p, .16, .33);
        const toOutput = ease(p, .84, .93);
        const clearance = ease(p,.44,.49) - ease(p,.72,.77);
        bridge.position.x = lerp(lerp(inputX, socketX, intoTest), output.position.x, toOutput) - .46 * clearance;
        head.position.z = lerp(lerp(sourceZ, socketZ, intoTest), outputZ, toOutput) - bridge.position.z;
        const trayStroke = (ease(p, .01, .08) - ease(p, .09, .16)
          + ease(p, .93, .97) - ease(p, .97, 1)) * (airborneChipY - trayChipY);
        const socketStroke = (ease(p, .33, .41) - ease(p, .41, .44)
          + ease(p, .77, .81) - ease(p, .81, .84)) * (airborneChipY - contactChipY);
        const dip = trayStroke + socketStroke;
        pickup.position.y = -.19 - dip;
        const lidAligned = ease(p,.49,.54) - ease(p,.69,.72);
        lid.position.z = .62 * (1 - lidAligned);
        const approach = ease(p,.54,.575) - ease(p,.665,.69);
        const compression = .035 * (ease(p,.575,.605) - ease(p,.64,.665));
        pressSocket(approach,compression);
        thermal.run(p,compression > 0);
        rack.test(p,compression >= .034);
        if ((p >= .08 && p < .41) || (p >= .81 && p < .97)) {
          specimen.position.set(bridge.position.x, airborneChipY - dip, bridge.position.z + head.position.z);
        } else if (p >= .41 && p < .81) {
          specimen.position.set(socketX, contactChipY - compression, socketZ);
        } else if (p >= .97) {
          specimen.position.set(output.position.x, trayChipY, outputZ);
        }
      },point(.69,1.09,4.57)),
    part('温控压头与弹簧触针', '压头贴合封装，焊球压缩触针。压头内两路冷却液沿交错槽逆向流过，陶瓷加热片靠近接触面。', [socketX, 1.67, socketZ],
      t => {
        socket.position.y = socketY + (1 - t) * .39;
        lid.position.set(0, .44 + (1 - t) * .39, 0);
        plungers.position.y = 0;
        for (const spring of springs) spring.scale.y = 1;
        thermal.mount(t);
        indicator.material = materials.amber;
      },
      p => {
        const approach = ease(p,.09,.33) - ease(p,.76,.95);
        const compression = .035 * (ease(p,.33,.46) - ease(p,.63,.76));
        pressSocket(approach,compression);
        packages[0].specimen.position.set(socketX,contactChipY-compression,socketZ);
        thermal.run(p,compression > 0);
      }, point(1.16,1.61,2.94)),
    part('测试卡与液冷快接', '测试卡沿导轨插入，供回液阀再开启。器件压接后，测试信号经背板和负载板到达焊球。', [-.63, 1.67, -.29],
      (t,running,selected) => {
        rack.mount(t,running,selected);
        gantryRails.visible = bridge.visible = !selected;
      },
      p => {
        const approach = ease(p,.38,.48)-ease(p,.807,.859);
        const compression = .035*(ease(p,.48,.55)-ease(p,.782,.808));
        pressSocket(approach,compression);
        packages[0].specimen.position.set(socketX,contactChipY-compression,socketZ);
        rack.run(p,compression >= .034);
      },point(1.17,2.76,6.04)),
    part('取放头与仰视标定相机', '校准样件经过向上的照明与镜头。用两处焊球对准靶标，同时修正横向偏移与旋转误差。', [vision.station.position.x,1.34,vision.station.position.z],
      (t,_running,selected) => {
        vision.station.position.y = .98-(1-t)*.31;
        vision.reticle.visible = false;
        if (selected) {
          bridge.position.x = vision.station.position.x+.15*(1-t);
          head.position.z = vision.station.position.z-bridge.position.z;
        }
      },
      p => {
        const arrival = ease(p,.19,.52);
        const correction = ease(p,.55,.88);
        const {station,reticle} = vision;
        bridge.position.x = lerp(inputX,station.position.x+.103*(1-correction),arrival);
        head.position.z = lerp(inputZ,station.position.z+.063*(1-correction),arrival)-bridge.position.z;
        const lift = ease(p,.09,.19);
        const reach = (ease(p,.01,.09)-lift)*(airborneChipY-trayChipY);
        pickup.position.y = -.19-reach;
        pickup.rotation.y = .22*arrival*(1-correction);
        const {specimen} = packages[0];
        if (p>=.09) {
          specimen.position.set(bridge.position.x,lerp(trayChipY,airborneChipY,lift),bridge.position.z+head.position.z);
        }
        specimen.rotation.y = pickup.rotation.y;
        reticle.visible = arrival>.80;
      },point(.60,1.03,2.96)),
    part('四线参考负载与温控读回','同一插座逐次压接两颗参考件。四条线路分开输送测试电流和读取电压，热靴内的 RTD 在保温阶段回读温度。',[socketX,1.59,socketZ],
      (t,_running,selected)=>{
        kelvin.board.visible=selected;
        kelvin.board.position.z=-.46*(1-t);
        kelvin.loadPlate.position.y=.018;
        kelvin.trace(0,false);
        if(selected)gantryRails.visible=bridge.visible=false;
      },p=>{
        const sampleIndex=Number(p>=.5);
        const phase=2*p-sampleIndex;
        const outgoing=ease(phase,.15,.28);
        const returning=ease(phase,.89,.96);
        const travel=outgoing*(1-returning);
        const firstLift=ease(phase,.074,.15)*(1-ease(phase,.28,.37));
        const lastLift=ease(phase,.83,.89)*(1-ease(phase,.96,1));
        const lift=firstLift+lastLift;
        const away=ease(phase,.37,.43)-ease(phase,.81,.84);
        const align=ease(phase,.43,.49)-ease(phase,.81,.84);
        const approach=ease(phase,.49,.53)-ease(phase,.80,.81);
        const compression=.035*(ease(phase,.53,.59)-ease(phase,.78,.80));
        lid.position.z=.62*(1-align);
        pressSocket(approach,compression);
        const {specimen}=packages[sampleIndex];
        const x=lerp(inputX,socketX,travel);
        const z=lerp(inputZ+sampleIndex*.22,socketZ,travel);
        const seatedY=lerp(trayChipY,contactChipY-compression,travel);
        const y=lerp(seatedY,airborneChipY,lift);
        bridge.position.x=x-.46*away;
        head.position.z=z-bridge.position.z;
        const dip=(ease(phase,0,.074)-ease(phase,.074,.15))*(airborneChipY-trayChipY);
        pickup.position.y=-.19-(1-away)*Math.max(dip,airborneChipY-y);
        specimen.position.set(x,y,z);
        const contact=compression>=.034;
        gantryRails.visible=bridge.visible=!contact;
        thermal.run(phase,contact);
        kelvin.trace(phase,contact);
        const setpoint=[36,54][sampleIndex];
        const target=22+(setpoint-22)*(1-Math.exp(-28*Math.max(0,phase-.56)));
        kelvin.board.userData.sample=sampleIndex+1;
        kelvin.board.userData.contact=contact;
        kelvin.loadPlate.position.y=.018-.24*compression;
        specimen.userData.witnessTemperature=contact?target:22;
        thermal.rtd.userData.temperatureC=specimen.userData.witnessTemperature+thermal.rtd.userData.offsetC;
      },point(2.05,1.54,3.42)),
  ];
}

function m4871ParallelBench(root, trainer, shell) {
  const station=group(root,'M4871 basic eight-site inspection');
  station.visible=false;
  let head, carrier;
  function pose(attach, press) {
    if (!head) {
      block(station,'frame',0,.43,0,1.76,.24,1.14);
      block(station,'board',0,1,0,1.58,.065,.94);
      for (const x of [-.756,.756]) block(station,'frame',x,.759,0,.106,.419,.89);
      carrier=group(station,'M4871 eight-device carrier');
      head=group(station,'M4871 common pressure head');
      const rectangle=(path,x,z,w,d)=>path.moveTo(x-w/2,-z+d/2).lineTo(x+w/2,-z+d/2)
        .lineTo(x+w/2,-z-d/2).lineTo(x-w/2,-z-d/2).closePath();
      const tray=rectangle(new THREE.Shape(),0,0,1.49,.82);
      block(head,'steelDark',0,.185,0,1.64,.132,.88);
      for (const x of [-.56,-.187,.187,.56]) for (const z of [-.205,.205]) {
        tray.holes.push(rectangle(new THREE.Path(),x,z,.211,.200));
        block(station,'steelDark',x,1.045,z,.155,.025,.153);
        moving(block(station,'gold',x,1.084,z,.152,.052,.145)).name='M4871 fixed socket contact';
        for (const side of [-1,1]) block(carrier,'steel',x+side*.091,1.0875,z,.024,.045,.120);
        moving(block(carrier,'charcoal',x,1.142,z,.174,.064,.171)).name='M4871 seated DUT';
        moving(block(head,'copper',x,.055,z,.169,.110,.165)).name='M4871 pressure shoe';
      }
      const plate=new THREE.Mesh(new THREE.ExtrudeGeometry(tray,{depth:.028,bevelEnabled:false}),materials.steel);
      plate.name='M4871 carrier with eight open socket bores';
      plate.rotation.x=-Math.PI/2;
      plate.position.y=1.065;
      carrier.add(plate);
      for (const x of [-.83,.83]) drum(station,'steel',x,.956,0,.055,1.27);
    }
    carrier.position.y=.34*(1-attach);
    head.position.y=1.174+carrier.position.y+.42*(1-press);
  }
  return part('M4871 基础八工位压接','按 Advantest 基础配置同时放置八颗器件。独立剖视展示载台和共用压头落座，工位排布为示意。',[0,1.17,0],
    (t,_running,selected)=>{
      station.visible=selected&&!shell.visible;
      if(!station.visible)return;
      trainer.visible=false;
      pose(t,t);
    },p=>{
      const attach=ease(p,.08,.42)-ease(p,.82,.98);
      const press=ease(p,.48,.64)-ease(p,.73,.81);
      pose(attach,press);
    },point(1.26,1.83,3.28));
}

export function buildCutaway(id) {
  const root = new THREE.Group();
  root.name = id;
  const shell = group(root, '面板和上盖');
  shell.visible = false;
  const trainer = group(root, 'FT-12 handler and service trainer');
  const parts = testCell(trainer, shell);
  parts.push(at93000Dock(root,trainer,shell),m4871ParallelBench(root,trainer,shell));
  return makeInspection(root, shell, parts);
}
