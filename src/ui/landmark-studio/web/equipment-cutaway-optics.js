import * as THREE from 'three';

const vector = (x, y, z) => new THREE.Vector3(x, y, z);
const shapes = {
  box: new THREE.BoxGeometry(),
  cylinder: new THREE.CylinderGeometry(.5, .5, 1, 24),
  sphere: new THREE.SphereGeometry(.5, 12, 8),
};
const colors = {
  shell: 0xeae8dc, floor: 0x7f9294, frame: 0x85999f, dark: 0x314750,
  steel: 0xb6c8cf, warm: 0xc68d50, copper: 0xb37b48, cable: 0x354953,
  green: 0x57837b, purple: 0x6b5594, mirror: 0xb2a1c9, glass: 0x5b939e,
  wafer: 0x7ec7d0, chip: 0xb0d8d3, black: 0x24343d, circuit: 0x37574f,
};
const materials = Object.fromEntries(Object.entries(colors).map(([name, color]) => [
  name, new THREE.MeshStandardMaterial({ color, metalness: name === 'mirror' ? .48 : .12, roughness: .68 }),
]));
materials.light = new THREE.MeshBasicMaterial({ color: 0xb278f3, transparent: true, opacity: .65, depthWrite: false });
materials.laser = new THREE.MeshBasicMaterial({ color: 0xffac62 });
materials.read = new THREE.MeshBasicMaterial({ color: 0x9bedcb });
materials.pulse = new THREE.MeshBasicMaterial({ color: 0xfcdd91 });

function group(parent, x = 0, y = 0, z = 0) {
  const result = new THREE.Group();
  result.position.set(x, y, z);
  parent.add(result);
  return result;
}

function mesh(parent, shape, paint, x, y, z, w, h, d) {
  const item = new THREE.Mesh(shapes[shape], materials[paint]);
  item.position.set(x, y, z);
  item.scale.set(w, h, d);
  parent.add(item);
  return item;
}

function box(parent, color, x, y, z, w, h, d) {
  return mesh(parent, 'box', color, x, y, z, w, h, d);
}

function disc(parent, color, x, y, z, diameter, height, axis = 'y') {
  const item = mesh(parent, 'cylinder', color, x, y, z, diameter, height, diameter);
  if (axis === 'x') item.rotation.z = Math.PI / 2;
  if (axis === 'z') item.rotation.x = Math.PI / 2;
  return item;
}

function sphere(parent, color, x, y, z, diameter) {
  return mesh(parent, 'sphere', color, x, y, z, diameter, diameter, diameter);
}

function span(parent, color, from, to, diameter) {
  const start = vector(...from);
  const end = vector(...to);
  const direction = end.clone().sub(start);
  const center = start.clone().lerp(end, .5);
  const rod = disc(parent, color, center.x, center.y, center.z, diameter, direction.length());
  rod.quaternion.setFromUnitVectors(vector(0, 1, 0), direction.normalize());
  return rod;
}

function line(parent, color, corners, diameter = .047) {
  for (let i = 1; i < corners.length; i++) span(parent, color, corners[i - 1], corners[i], diameter);
}

function fasten(parent, x, y, z, width, depth, size = .085) {
  for (const side of [-1, 1]) {
    for (const face of [-1, 1]) disc(parent, 'steel', x + side * width / 2, y, z + face * depth / 2, size, .065);
  }
}

function guide(parent, x, y, z, length, cross = false) {
  for (const side of [-1, 1]) {
    const px = x + (cross ? side * .26 : 0);
    const pz = z + (cross ? 0 : side * .26);
    box(parent, 'dark', px, y, pz, cross ? .17 : length, .10, cross ? length : .17);
    box(parent, 'steel', px, y + .067, pz, cross ? .11 : length, .048, cross ? length : .11);
    for (let i = -.4; i <= .41; i += .2) {
      disc(parent, 'frame', px + (cross ? 0 : i * length), y + .102, pz + (cross ? i * length : 0), .055, .033);
    }
  }
}

function flange(parent, x, y, z, diameter, axis) {
  disc(parent, 'dark', x, y, z, diameter, .12, axis);
  disc(parent, 'steel', x, y, z + (axis === 'z' ? .08 : 0), diameter * .83, .13, axis);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const r = diameter * .42;
    disc(parent, 'frame', x + (axis === 'x' ? .08 : r * Math.cos(a)),
      y + (axis === 'y' ? .08 : r * Math.sin(a)),
      z + (axis === 'z' ? .08 : axis === 'y' ? r * Math.sin(a) : r * Math.cos(a)),
      .068, .076, axis);
  }
}

function cabinet(parent, x, y, z, w, h, d, hue) {
  box(parent, 'dark', x, y, z, w, h, d);
  box(parent, 'frame', x, y + h * .48, z, w + .03, .08, d + .03);
  for (let i = 0; i < 4; i++) {
    box(parent, hue, x, y - h * .31 + h * .20 * i, z + d * .51, w * .81, h * .13, .05);
    box(parent, 'read', x + w * .26, y - h * .31 + h * .20 * i, z + d * .55, .035, .028, .025);
  }
}

function platform(root, width, depth, height) {
  box(root, 'dark', 0, .15, 0, width, .25, depth);
  box(root, 'floor', 0, .3, 0, width - .09, .13, depth - .09);
  for (const x of [-width * .46, width * .46]) {
    for (const z of [-depth * .41, depth * .41]) {
      disc(root, 'dark', x, .075, z, .32, .11);
      disc(root, 'steel', x, .15, z, .14, .15);
      box(root, 'frame', x, (height + .4) / 2, z, .14, height - .4, .14);
    }
  }
  box(root, 'frame', 0, height, -depth * .41, width * .95, .14, .15);
}

function panel(parent, color, x, z, width, low, high) {
  box(parent,color,x,(low+high)/2,z,width,high-low,.092);
}

function stackLight(parent, x, y, z) {
  box(parent,'steel',x,y-.026,z,.10,.08,.09);
  for (const [i,color] of ['green','warm','copper'].entries()) {
    disc(parent,color,x,y+.036+i*.074,z,.086,.068);
  }
  disc(parent,'frame',x,y+.262,z,.085,.040);
}

function stopButton(parent, x, y, z) {
  disc(parent,'warm',x,y,z,.153,.042,'z');
  disc(parent,'copper',x,y,z+.027,.087,.035,'z');
}

function display(parent, x, y, z, width, height) {
  box(parent,'steel',x,y,z,width,height,.075);
  box(parent,'black',x,y,z+.041,width-.045,height-.044,.018);
  box(parent,'glass',x,y,z+.053,width-.096,height-.088,.011);
}

function shellLoadPort(parent, x, y, z, occupied = false) {
  const port = group(parent,x,y,z);
  port.name = 'Wafer pod docking plate';
  box(port,'steel',0,.43,-.025,.78,.88,.095);
  box(port,'black',0,.794,.032,.69,.155,.039);
  for (const side of [-1,1]) {
    box(port,'frame',side*.153,.43,.038,.066,.132,.037);
    for (const dy of [-.026,.026]) {
      box(port,'warm',side*.139,.8+dy,.054,.029,.017,.012);
      box(port,'read',side*.052,.8+dy,.054,.028,.017,.012);
    }
  }
  box(port,'black',0,.036,.54,1.102,.105,1.03);
  for (const [px,pz] of [[-.22,.13],[.22,.13],[0,.48]]) {
    disc(port,'steel',px,.113,pz,.074,.067).name = 'YieldStar pod seating pin';
  }
  if (occupied) {
    // Compatible Spectra 300 mm pod, dimensioned from the carrier maker's datasheet.
    const [width,depth,height] = [416,333,335].map(mm=>.92*mm/300);
    const pod = group(port,0,.1465,.535);
    pod.name = 'YieldStar compatible dimensioned FOUP';
    box(pod,'warm',0,height*.49,-.020,width*.95,height*.83,depth-.04);
    box(pod,'black',0,.041,0,width,.082,depth);
    box(pod,'steel',0,height-.033,-.155,width*.41,.066,.28);
    box(pod,'warm',0,height*.49,depth/2-.035,width*.88,height*.76,.047);
    disc(pod,'dark',0,height*.49,depth/2-.015,.215,.018,'z');
    const handle = box(pod,'warm',0,height*.49,depth/2-.006,.13,.048,.010);
    handle.rotation.z = -.42;
  }
}

function scannerCover(root, width, depth, height) {
  // ASML's closed NXE:3400C product photo. Internal envelope retains the simulation scale.
  const shell = group(root);
  shell.name = 'NXE-style segmented enclosure';
  // From the cabinet face, the left loader corresponds to the +X cutaway bay.
  shell.rotation.y = Math.PI;
  shell.userData.inspectionDirection = [.38,.22,-1];
  const front = depth/2;
  const edges = [-.5,-.402,-.223,-.157,-.089,.021,.115,.207,.295,.383,.5].map(x=>x*width);
  const seam = 1.99;
  box(shell,'shell',(edges[2]+width/2)/2,height,0,width/2-edges[2],.14,depth);
  box(shell,'shell',(edges[0]+edges[1])/2,height,0,edges[1]-edges[0],.14,depth);
  box(shell,'shell',(edges[1]+edges[2])/2,height-.045,-.23,edges[2]-edges[1],.14,depth-.46);
  box(shell,'shell',0,(height+.35)/2,-front+.03,width-.15,height-.35,.10);
  for (const side of [-1,1]) {
    box(shell,'shell',side*(width/2-.036),(height+seam)/2,0,.094,height-seam-.025,depth);
    box(shell,'shell',side*(width/2-.036),(seam+.35)/2,0,.094,seam-.39,depth);
  }
  const frontSeam = box(shell,'black',0,seam,front-.019,width,.041,.036);
  frontSeam.name = 'Scanner continuous horizontal service seam';
  for (let i=0;i<edges.length-1;i++) {
    const x=(edges[i]+edges[i+1])/2;
    const w=edges[i+1]-edges[i]-.024;
    if (i === edges.length-2) {
      panel(shell,'shell',x,front,w,2.955,height-.025);
      panel(shell,'shell',x,front,w,seam+.017,2.925);
    } else if (i !== 1) {
      panel(shell,'shell',x,front,w,seam+.017,height-.025);
    }
    if (i===4) {
      panel(shell,'shell',x,front,w,.35,1.39);
      panel(shell,'shell',x,front,w,1.84,seam-.014);
      panel(shell,'steel',x,front,w,1.415,1.818);
      display(shell,x,1.62,front+.06,w*.71,.31);
    } else {
      panel(shell,'shell',x,front,w,.35,seam-.014);
      box(shell,'frame',edges[i+1]-.084,1.31,front+.056,.035,.058,.016);
    }
  }
  for (const x of edges.slice(1,-1)) box(shell,'dark',x,(height+.35)/2,front-.024,.025,height-.35,.035);
  const loaderX=(edges[1]+edges[2])/2;
  const loader = group(shell,loaderX,0,0);
  loader.name = 'Scanner recessed dual wafer load shelves';
  const recessWidth = edges[2]-edges[1]-.04;
  panel(loader,'steel',0,front-.36,recessWidth,seam+.09,height-.06);
  for (const x of [-recessWidth/2,recessWidth/2]) {
    box(loader,'steel',x,(seam+height)/2,front-.18,.043,height-seam-.08,.39);
  }
  box(loader,'shell',0,height-.155,front-.18,recessWidth,.21,.44);
  box(loader,'black',0,seam+.055,front-.155,recessWidth,.11,.45);
  for (const side of [-1,1]) {
    const x = side*recessWidth*.237;
    box(loader,'steel',x,seam+.111,front-.134,.37,.072,.39);
    disc(loader,'frame',x,seam+.161,front-.102,.21,.052);
    box(loader,'frame',x,seam-.073,front+.059,.33,.086,.027);
    for (let j=0;j<3;j++) box(loader,j===1?'warm':'read',x+(j-1)*.083,seam-.073,front+.08,.028,.024,.014);
  }
  stackLight(shell,.035*width,height-.61,front+.10);
  stopButton(shell,-.122*width,1.726,front+.069);
  stopButton(shell,.323*width,1.726,front+.069);
  for (const z of [-depth*.26,depth*.07]) {
    box(shell,'black',-width/2-.025,1.26,z,.063,.96,.58);
    for (let i=0;i<5;i++) box(shell,'frame',-width/2-.062,.92+i*.171,z,.013,.059,.48);
  }
  return shell;
}

function metrologyCover(root, width, depth, height) {
  // YieldStar 1385H official photo: three-port alcove, tall three-piece rear cap.
  const shell = group(root);
  shell.name = 'YieldStar-style housing and three-port alcove';
  shell.userData.inspectionDirection = [.40,.22,1];
  const front = depth/2;
  const header = height-.85;
  const bay = group(shell,0,0,front);
  bay.name = 'Three independently seated wafer load ports';
  box(shell,'shell',0,header+.02,-.10,width,.087,depth-.01);
  box(shell,'shell',0,(header+.37)/2,-front+.04,width-.13,header-.37,.10);
  box(shell,'dark',0,.40,front+.145,width*.86,.13,.65);
  panel(shell,'shell',0,front+.47,width*.86,.505,1.275);
  box(shell,'steel',0,1.29,front+.37,width*.867,.087,1.06);
  panel(shell,'frame',0,front-.145,width*.87,1.33,header-.22);
  panel(shell,'shell',0,front+.013,width*.98,header-.26,header+.03);
  for (const side of [-1,1]) {
    const x = side*(width/2-.19);
    panel(shell,'shell',x,front+.022,.38,.40,header-.247);
    box(shell,'shell',side*(width/2-.045),(header+.36)/2,-.055,.104,header-.36,depth-.10);
    box(shell,'frame',side*(width/2+.012),1.74,-.38,.064,.152,.11);
  }
  for (const x of [-1.30,0,1.30]) {
    shellLoadPort(bay,x,1.35,-.091,x<.5);
  }
  const tower = group(shell,.08,-.005,-.53);
  tower.name = 'Three-piece raised rear shroud';
  const pitch=(width-.42)/3;
  for (const x of [-pitch,0,pitch]) {
    box(tower,'shell',x,(height+header)/2,0,pitch-.024,height-header,depth*.63);
  }
  stackLight(shell,-width*.445,header-.43,front+.116);
  stopButton(shell,-width*.445,header-.86,front+.101);
  return shell;
}

function proberCover(root, width, depth, height) {
  // TEL Prexa launch photograph: swing-arm screen, low main body and right-hand loader tower.
  const shell = group(root);
  shell.name = 'Prexa-style split prober and loader housing';
  shell.rotation.y = Math.PI;
  shell.userData.inspectionDirection = [.38,.22,-1];
  const z = depth/2;
  const bodyHeight = height-.90;
  const loaderX = width*.326;
  const mainX = -width*.172;
  box(shell,'shell',mainX,bodyHeight,-.013,width*.65,.115,depth);
  box(shell,'shell',mainX,(bodyHeight+.35)/2,-z+.03,width*.65,bodyHeight-.35,.10);
  box(shell,'dark',loaderX,(bodyHeight+.35)/2,-z+.03,width*.326,bodyHeight-.35,.10);
  box(shell,'dark',-.23,bodyHeight+.18,-.37,2.27,.36,1.19).name = 'Test-head service guard';
  for (const [x,w] of [[-2.557,1.01],[-.533,2.98]]) {
    panel(shell,'shell',x,z,w,.35,bodyHeight+.04);
  }
  for (const x of [-2.041,.978]) panel(shell,'frame',x,z-.033,.060,.35,bodyHeight+.025);
  for (const y of [1.03,2.19]) box(shell,'steel',-2.033,y,z+.072,.094,.29,.08);
  box(shell,'black',.83,1.78,z+.078,.29,.097,.061);
  box(shell,'steel',.83,1.80,z+.111,.20,.036,.019);
  panel(shell,'black',loaderX,z,width*.326,.35,bodyHeight+.035);
  panel(shell,'frame',loaderX,z+.055,width*.286,bodyHeight-.50,bodyHeight-.25);
  box(shell,'black',loaderX+.29,bodyHeight-.383,z+.082,.286,.079,.031);
  const loader = group(shell,loaderX,0,0);
  loader.name = 'Raised prober wafer loader and docking face';
  box(loader,'shell',0,(bodyHeight+height)/2,-.40,width*.32,height-bodyHeight,depth-.89);
  box(loader,'black',0,(bodyHeight+height)/2,z-.43,width*.30,height-bodyHeight-.034,.14);
  box(loader,'steel',0,bodyHeight+.344,z-.335,width*.24,.653,.123);
  for (const side of [-1,1]) for (const dy of [-.19,.19]) {
    disc(loader,'frame',side*.43,bodyHeight+.344+dy,z-.258,.104,.058,'z');
  }
  box(loader,'black',0,bodyHeight+.061,z-.08,width*.27,.126,.65);
  for (const x of [-width/2+.046,width/2-.046]) {
    const h = x<0 ? bodyHeight : height;
    box(shell,x<0?'shell':'dark',x,(h+.35)/2,0,.10,h-.35,depth-.04);
  }
  const displayX=-width*.408;
  line(shell,'steel',[[displayX,bodyHeight,z-.39],[displayX,bodyHeight+.34,z-.39],[displayX-.08,bodyHeight+.52,z-.05]],.101);
  display(shell,displayX-.08,bodyHeight+.77,z+.004,1.06,.55);
  stopButton(shell,displayX-.26,bodyHeight-.246,z+.072);
  panel(shell,'black',displayX+.029,z+.061,.13,bodyHeight-.76,bodyHeight-.16);
  for (let row=0;row<4;row++) box(shell,row===0?'read':'steel',displayX+.029,bodyHeight-.27-row*.12,z+.091,.062,.057,.018);
  for (const y of [.72,1.06]) disc(shell,'dark',displayX-.24,y,z+.053,.14,.04,'z');
  return shell;
}

function wafer(parent, x, y, z, diameter = .72) {
  const plate = group(parent, x, y, z);
  disc(plate, 'dark', 0, -.045, 0, diameter + .1, .084);
  disc(plate, 'wafer', 0, .018, 0, diameter, .043);
  for (const dx of [-.15, -.05, .05, .15]) {
    for (const dz of [-.15, -.05, .05, .15]) box(plate, 'chip', dx * diameter / .72, .046, dz * diameter / .72, .073, .012, .073);
  }
  return plate;
}

function unit(width, depth, height, buildCover, frameHeight = height) {
  const root = new THREE.Group();
  const motions = [];
  platform(root, width, depth, frameHeight);
  const shell = buildCover(root, width, depth, height);
  function assembly(name, detail, center, offset, build, view, focus = center) {
    const node = group(root, ...center);
    const { run, mount } = build(node) ?? {};
    motions.push({ name, detail, target: vector(...center), focus: vector(...focus), node, offset: vector(...offset), run, mount, view });
    return node;
  }
  function result(settlePose) {
    const assemblies = motions.map(({ name, detail, focus, view }) => ({ name, detail, target: focus, view }));
    return {
      root, shell, assemblies,
      animate(index, mode, phase) {
        const p = THREE.MathUtils.clamp(phase, 0, 1);
        for (const [current, motion] of motions.entries()) {
          const active = current === index;
          const mounted = mode === 'assemble' && active ? p : 1;
          motion.node.position.copy(motion.target).addScaledVector(motion.offset, 1 - mounted);
          motion.mount?.(mounted, active, mode);
          motion.run?.(0);
        }
        if (mode === 'run') motions[index]?.run?.(p);
        settlePose?.();
      },
    };
  }
  return { root, assembly, result };
}

function stage(parent, x, y, z, diameter) {
  const mount = group(parent, x, y, z);
  box(mount, 'dark', 0, -.01, 0, diameter + .23, .25, diameter + .23);
  box(mount, 'frame', 0, .14, 0, diameter + .11, .09, diameter + .1);
  fasten(mount, 0, .21, 0, diameter * .87, diameter * .87, .067);
  wafer(mount, 0, .245, 0, diameter);
  return mount;
}

function encoderScale(parent,x,y,z,length) {
  box(parent,'dark',x,y,z,length,.012,.067);
  const marks = new THREE.InstancedMesh(shapes.box,materials.steel,41);
  const pose = new THREE.Object3D();
  for (let i=0;i<41;i++) {
    pose.position.set(x+(i/40-.5)*length,y+.01,z);
    pose.scale.set(.012,.008,i%5 === 0 ? .056 : .033);
    pose.updateMatrix();
    marks.setMatrixAt(i,pose.matrix);
  }
  parent.add(marks);
}

// The manufacturer specifies a 300 mm wafer and a 26 × 33 mm scanned field.
const scannerWaferDiameter = .725;
const scannerField = [33,26].map(mm=>scannerWaferDiameter*mm/300);

function fieldOutline(parent, name, color, size, y, gauge) {
  const frame = group(parent,0,y,0);
  frame.name = name;
  const [width,depth] = size;
  for (const side of [-1,1]) {
    box(frame,color,side*(width-gauge)/2,0,0,gauge,gauge,depth);
    box(frame,color,0,0,side*(depth-gauge)/2,width-2*gauge,gauge,gauge);
  }
}

function euvWaferTable(parent,x,z,name) {
  const carrier = group(parent,x,.08,z);
  carrier.name = name;
  box(carrier,'dark',0,.01,0,.97,.12,.84);
  box(carrier,'copper',0,-.056,0,.59,.022,.152);
  const fine = group(carrier,0,.17,0);
  fine.name = name+' short stroke';
  for (const side of [-1,1]) {
    box(carrier,'warm',0,.082,side*.347,.63,.054,.114);
    box(fine,'steel',0,-.023,side*.347,.68,.029,.130);
    for (const end of [-1,1]) box(fine,'purple',end*.216,-.047,side*.347,.155,.018,.102);
    box(fine,'frame',side*.339,-.008,0,.11,.09,.81);
  }
  box(carrier,'warm',.10,.014,.476,.16,.064,.086);
  box(carrier,'glass',.10,-.027,.476,.037,.012,.033);
  const seat = .095;
  const body = new THREE.Shape();
  body.absarc(0,0,.385,0,Math.PI*2);
  const pins = [];
  for (const px of [-.21,0,.21]) {
    for (const pz of [-.107,.107]) {
      const hole = new THREE.Path();
      hole.absarc(px,-pz,.029,0,Math.PI*2,true);
      body.holes.push(hole);
      disc(fine,'frame',px,-.026,pz,.075,.13);
      const pin = disc(fine,'steel',px,seat-.118,pz,.040,.204);
      pin.name = name+' lift pin '+pins.length;
      pins.push(pin);
    }
  }
  // Sectioned example of ASML's burl-supported wafer table. Visible pitch is enlarged.
  const supportSites = [];
  for (let i=-4;i<=4;i++) for (let j=-4;j<=4;j++) {
    const x = .073*i, z = .073*j;
    if (Math.hypot(x,z) < .341 && pins.every(pin=>Math.hypot(x-pin.position.x,z-pin.position.z)>.048)) {
      supportSites.push([x,z]);
    }
  }
  const burls = new THREE.InstancedMesh(shapes.cylinder,materials.steel,supportSites.length);
  burls.name = name+' wafer support burls';
  const burl = new THREE.Object3D();
  burl.scale.set(.032,.012,.032);
  for (const [i,[x,z]] of supportSites.entries()) {
    burl.position.set(x,seat-.006,z);
    burl.updateMatrix();
    burls.setMatrixAt(i,burl.matrix);
  }
  fine.add(burls);
  const chuck = new THREE.Mesh(
    new THREE.ExtrudeGeometry(body,{depth:.042,bevelEnabled:false,curveSegments:24}),materials.shell,
  );
  chuck.position.y = seat-.054;
  chuck.rotation.x = -Math.PI/2;
  chuck.name = name+' ceramic chuck';
  fine.add(chuck);
  const clamp = new THREE.Mesh(new THREE.RingGeometry(.366,.378,48),materials.read);
  clamp.position.y = seat+.001;
  clamp.rotation.x = -Math.PI/2;
  clamp.name = name+' clamp indicator';
  fine.add(clamp);
  const sample = group(fine,0,seat,0);
  sample.name = name+' wafer';
  disc(sample,'wafer',0,.010,0,scannerWaferDiameter,.020).name = 'Scanner 300 mm wafer surface';
  for (const dx of [-.15,-.05,.05,.15]) {
    for (const dz of [-.15,-.05,.05,.15]) box(sample,'chip',dx,.022,dz,.071,.004,.071);
  }
  return {carrier,fine,seat,sample,clamp,setPinTop(height) {
    for (const pin of pins) pin.position.y = seat+height-.102;
  }};
}

function collectorMirror(parent, major, minor) {
  const axialPoint = r => -major * Math.sqrt(1 - (r / minor) ** 2);
  const profile = Array.from({length:20},(_,i) => {
    const radius = .081 + .419 * i / 19;
    return new THREE.Vector2(radius, axialPoint(radius));
  });
  for (const point of profile.slice().reverse()) profile.push(new THREE.Vector2(point.x,point.y-.023));
  profile.push(profile[0]);
  const mirror = new THREE.Mesh(new THREE.LatheGeometry(profile,36,Math.PI*.44,Math.PI*1.12),materials.mirror);
  mirror.rotation.z = -Math.PI/2;
  parent.add(mirror);
  const material = materials.mirror.clone();
  material.side = THREE.DoubleSide;
  mirror.material = material;
  mirror.name = 'EUV ellipsoidal collector';
  const rimGeometry = new THREE.TorusGeometry(.521,.035,8,32,Math.PI*1.12);
  rimGeometry.rotateZ(-Math.PI*.56);
  const rim = new THREE.Mesh(rimGeometry,materials.steel);
  rim.rotation.y = Math.PI / 2;
  rim.position.x = axialPoint(.50);
  parent.add(rim);
  for (let i=0;i<5;i++) {
    const a = Math.PI * (.53 + i*.235);
    disc(parent,'frame',rim.position.x+.036,.54*Math.cos(a),.54*Math.sin(a),.062,.045,'x');
  }
  for (const side of [-1,1]) {
    box(parent,'frame',-.70,-.34,side*.37,.76,.115,.105);
    span(parent,'copper',[-.39,-.30,side*.38],[-.70,-.49,side*.50],.037);
  }
  return axialPoint;
}

function lithography() {
  const { root, assembly, result } = unit(7.1, 4.1, 3.92, scannerCover);
  let exposureTable, exposureSample, measureTable, fireSource, imageSensor, projection;
  const exposureHome = -.64;
  cabinet(root, -2.78, 1.01, -.91, .78, 1.17, .72, 'green');
  cabinet(root, 2.89, 1.02, -.89, .64, 1.16, .7, 'purple');
  box(root, 'steel', .38, 1.38, -1.37, 3.48, .16, .35);
  line(root, 'cable', [[-2.9,.49,-1.2],[-2.9,.49,.6],[-1.21,.49,.6],[-1.21,1.22,.6]]);
  const sourceCenter = [-2.22, 2.18, -.55];
  const collectorCenter = [.51,-.12,.36];
  const [major,minor] = [1.04,.60];
  const focalDistance = Math.sqrt(major*major - minor*minor);
  const projectionCenter = [.22,2.54,-.23];
  assembly('锡滴光源与集光镜', '预脉冲把锡滴打扁，主脉冲产生等离子体。椭球镜把 EUV 汇到中间焦点，未击中的锡滴落入下方捕集器。', sourceCenter, [-.7,.4,.85], node => {
    node.name = 'EUV source module assembly';
    const [cx,cy,cz] = collectorCenter;
    const primary = [cx-focalDistance,cy,cz];
    const intermediate = [cx+focalDistance,cy,cz];
    const [px,py,pz] = primary;
    box(node, 'dark', .03, -.72, .21, 2.65, .17, 1.33);
    fasten(node, .03, -.62, .21, 2.44, 1.1);
    box(node,'frame',.12,-.32,-.42,2.22,.69,.10);
    const collector = group(node,cx,cy,cz);
    const reflectAt = collectorMirror(collector,major,minor);
    disc(node,'steel',px,.58,pz,.26,.23);
    disc(node,'copper',px,.412,pz,.158,.19);
    disc(node,'dark',px,.302,pz,.075,.057);
    line(node,'copper',[[px,.69,pz],[px,.77,.14],[px-.53,.77,-.23],[px-.53,-.44,-.23]]);
    const catcher = group(node,px,-.54,pz);
    catcher.name = 'Tin droplet catcher';
    disc(catcher,'frame',0,-.08,0,.28,.095);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(.112,.105,.10,28,1,true),materials.steel.clone());
    cup.material.side = THREE.DoubleSide;
    catcher.add(cup);
    line(node,'cable',[[px,-.59,pz],[px-.19,-.64,.16],[px-.32,-.62,-.43]],.052);
    disc(node,'frame',-1.04,py,pz,.27,.35,'x');
    disc(node,'glass',-.857,py,pz,.14,.035,'x');
    const output = new THREE.Mesh(new THREE.TorusGeometry(.135,.033,8,30),materials.steel);
    output.rotation.y = Math.PI / 2;
    output.position.set(...intermediate);
    output.name = 'EUV intermediate focus port';
    node.add(output);
    for (const side of [-1,1]) box(node,'steel',intermediate[0],py-.16,pz+side*.17,.13,.29,.056);
    const droplet = sphere(node,'steel',px,.28,pz,.086);
    droplet.name = 'Tracked target tin droplet';
    const bypass = sphere(node,'steel',px,.28,pz,.064);
    bypass.name = 'Unstruck tin droplet';
    const plasma = sphere(node,'pulse',...primary,.119);
    plasma.name = 'EUV plasma at primary focus';
    const prepulse = span(node,'laser',[-.845,py+.017,pz],[px,py+.052,pz],.022);
    prepulse.name = 'Tin shaping pre-pulse';
    const mainPulse = span(node,'laser',[-.845,py,pz],primary,.039);
    mainPulse.name = 'Tin exciting main pulse';
    const rays = group(node);
    rays.name = 'Collector rays to intermediate focus';
    for (const [radius,angle] of [[.224,-2.78],[.36,-2.15],[.46,-1.55],[.375,-.92],[.28,-.31]]) {
      const reflection = [cx+reflectAt(radius),cy+radius*Math.cos(angle),cz+radius*Math.sin(angle)];
      line(rays,'light',[primary,reflection,intermediate],.021);
    }
    const focusGlow = sphere(rays,'pulse',...intermediate,.066);
    focusGlow.name = 'EUV at intermediate focus';
    fireSource = p => {
      const step = THREE.MathUtils.smoothstep;
      const flattened = step(p,.29,.45);
      const dropY = THREE.MathUtils.lerp(.275,py+.052,Math.min(1,p/.31));
      droplet.position.y = dropY - .052 * step(p,.31,.54);
      droplet.scale.set(.086-.052*flattened,.086+.096*flattened,.086+.096*flattened);
      droplet.visible = p < .56;
      prepulse.visible = p >= .29 && p < .36;
      mainPulse.visible = p >= .53 && p < .61;
      plasma.visible = p >= .56 && p < .73;
      rays.visible = p >= .57 && p < .71;
      plasma.scale.setScalar(.105+.14*(step(p,.56,.63)-step(p,.66,.73)));
      bypass.visible = p >= .74 && p < 1;
      bypass.position.y = THREE.MathUtils.lerp(.275,-.57,THREE.MathUtils.clamp((p-.74)/.26,0,1));
    };
    return {run:fireSource};
  }, vector(.68,1.13,5.53));
  assembly('反射掩模与六镜投影', '中间焦点经照明中继到反射掩模，再经六面镜投到晶圆。两台反向扫描，位移比为 4∶1。', projectionCenter, [.18,.69,.9], node => {
    node.name = 'EUV projection optics assembly';
    box(node,'dark',-.04,-.25,-.64,2.64,2.07,.10);
    for (const x of [-1.28,1.13]) box(node,'frame',x,-.28,-.59,.106,2.13,.13);
    box(node,'frame',-.16,.91,-.54,2.42,.105,.46);
    const planeZ = -.19;
    const mask = [-.60,.73,planeZ];
    const mirrors = [
      [-1.06,-.64,.253,1],
      [-.59,.015,.175,-1],
      [.04,-.35,.185,-1],
      [.85,-.02,.245,1],
      [.50,-1.06,.162,-1],
      [-.02,-.69,.225,1],
    ];
    const entrance = [-.42,.31,planeZ];
    const image = [-.27,-1.192,planeZ];
    const stops = [entrance,mask,...mirrors.map(([x,y]) => [x,y,planeZ]),image];
    const normal = vector(0,1,0);
    for (const [index,[x,y,radius,curvature]] of mirrors.entries()) {
      const vertex = vector(x,y,planeZ);
      const incoming = vertex.clone().sub(vector(...stops[index+1])).normalize();
      const outgoing = vector(...stops[index+3]).sub(vertex).normalize();
      const mount = group(node,x,y,planeZ);
      mount.name = 'Projection mirror M'+(index+1);
      mount.quaternion.setFromUnitVectors(normal,outgoing.sub(incoming).normalize());
      const profile = Array.from({length:11},(_,i) => {
        const t = i/10;
        return new THREE.Vector2(t*radius,curvature*.05*t*t);
      });
      profile.push(new THREE.Vector2(radius,curvature*.05-.037),new THREE.Vector2(0,-.037));
      mount.add(new THREE.Mesh(new THREE.LatheGeometry(profile.reverse(),32),materials.mirror));
      disc(mount,'steel',0,-.086,0,radius*1.61,.088);
      for (const side of [-1,1]) {
        box(mount,'frame',side*radius*.72,-.10,0,.073,.087,.27);
        disc(mount,'steel',side*radius*.75,-.052,.109,.041,.039);
      }
      span(node,'frame',[x,y,-.592],[x,y,planeZ-.13],.10);
    }
    const reticle = group(node,...mask);
    reticle.name = 'Reflective reticle stage';
    box(reticle,'dark',0,.103,0,.60,.147,.41);
    // 152.4 × 152.4 × 6.35 mm EUV blank; its reflecting plane remains at y=0.
    const blank = scannerWaferDiameter*152.4/300;
    const thickness = scannerWaferDiameter*6.35/300;
    box(reticle,'mirror',0,thickness/2,0,blank,thickness,blank).name = 'Scanner six-inch reflective mask blank';
    fieldOutline(reticle,'Scanner 4× reticle exposure envelope','steel',scannerField.map(size=>4*size),-.003,.004);
    for (let i=-3;i<=3;i++) box(reticle,'purple',i*.054,-.003,0,.016,.006,.21);
    const marks = [[-.11,.074],[.086,.063],[-.038,-.075]].map(([x,z],i)=>{
      const mark = box(reticle,'warm',x,-.012,z,.031,.011,i===2?.064:.027);
      mark.name = `EUV reticle test mark ${i}`;
      return mark;
    });
    const illuminator = new THREE.Mesh(new THREE.TorusGeometry(.064,.015,8,28),materials.steel);
    illuminator.name = 'Bored EUV illumination port';
    illuminator.position.set(...entrance);
    illuminator.quaternion.setFromUnitVectors(vector(0,0,1),vector(...mask).sub(vector(...entrance)).normalize());
    node.add(illuminator);
    const intermediate = vector(...sourceCenter).add(vector(...collectorCenter))
      .add(vector(focalDistance,0,0)).sub(vector(...projectionCenter));
    const relayPoints = [intermediate.toArray(),[-.84,-.48,.13],[-.73,.32,.13],entrance];
    const relay = group(node,0,0,0);
    relay.name = 'Intermediate focus to illuminator';
    line(relay,'light',relayPoints,.022);
    for (const i of [1,2]) {
      const focus = vector(...relayPoints[i]);
      const incoming = focus.clone().sub(vector(...relayPoints[i-1])).normalize();
      const outgoing = vector(...relayPoints[i+1]).sub(focus).normalize();
      const reflector = disc(relay,'mirror',...relayPoints[i],.156,.023);
      reflector.quaternion.setFromUnitVectors(normal,outgoing.sub(incoming).normalize());
    }
    const input = vector(...entrance).sub(vector(...relayPoints[2])).normalize();
    const output = vector(...mask).sub(vector(...entrance)).normalize();
    const injectionMirror = disc(relay,'mirror',...entrance,.087,.013);
    injectionMirror.quaternion.setFromUnitVectors(normal,output.sub(input).normalize());
    const halfArc = Math.asin(scannerField[1]/.612);
    const slit = new THREE.Mesh(new THREE.RingGeometry(.294,.306,24,1,-halfArc,2*halfArc),materials.light);
    slit.rotation.x = -Math.PI/2;
    slit.position.set(image[0]-.30,image[1]+.001,image[2]);
    slit.name = 'Arcuate wafer exposure slit';
    node.add(slit);
    const beam = group(node);
    beam.name = 'Six-mirror exposure path';
    line(beam,'light',stops,.024);
    const trace = sphere(node,'pulse',0,0,0,.058);
    function lightBeam(enabled) {
      beam.visible = relay.visible = slit.visible = enabled;
      if (enabled) fireSource(.62);
    }
    projection = {marks, beam, lightBeam, reticle, node, maskHome:vector(...mask)};
    return { mount(_,selected,mode) {
      if (reticle.parent!==node) node.add(reticle);
      reticle.position.set(...mask);
      imageSensor.visible = selected && mode === 'run';
      exposureSample.visible = !imageSensor.visible;
    }, run(p) {
      const scan = 2*scannerField[0]*Math.sin(2*Math.PI*p);
      reticle.position.x = mask[0]+scan;
      exposureTable.position.x = exposureHome-scan/4;
      lightBeam(p > .08 && p < .88);
      trace.visible = beam.visible;
      const travel = p * (stops.length - 1);
      const index = Math.min(stops.length - 2, Math.floor(travel));
      trace.position.copy(vector(...stops[index]).lerp(vector(...stops[index+1]),travel-index));
    }};
  }, vector(.23,1.34,7.16),[-.51,2.12,-.08]);
  assembly('曝光与量测双台', '一台曝光，另一台量测。完成后两台沿不同路径交换工位，上层短行程台负责微调。', [.59,.97,.07], [.3,0,1.45], node => {
    node.name = 'EUV dual wafer stage assembly';
    box(node,'frame',0,-.18,0,3.06,.18,2.53);
    const exposure = euvWaferTable(node,exposureHome,-.49,'Projection wafer stage');
    exposureTable = exposure.carrier;
    exposureSample = exposure.sample;
    measureTable = euvWaferTable(node,.54,.49,'Measurement wafer stage');
    // A removable witness plate shows the transmission-image sensor plane.
    imageSensor = group(exposure.fine,0,.128,0);
    imageSensor.name = 'EUV transmission image sensor datum';
    box(imageSensor,'circuit',0,-.025,0,.31,.038,.24);
    for (const x of [-.094,-.038,.038,.094]) box(imageSensor,'steel',x,-.006,0,.042,.012,.205);
    for (const z of [-.105,.105]) box(imageSensor,'warm',0,-.006,z,.27,.012,.016);
    disc(imageSensor,'glass',0,-.012,0,.032,.022);
    const stator = new THREE.InstancedMesh(shapes.box,materials.warm,64);
    stator.name = 'Fixed long-stroke stator';
    const pose = new THREE.Object3D();
    pose.scale.set(.118,.025,.153);
    for (const [lane,z] of [-.92,-.31,.31,.92].entries()) {
      box(node,'dark',0,-.075,z,2.79,.11,.57);
      for (let i=0;i<16;i++) {
        pose.position.set((i-7.5)*.164,-.025,z);
        pose.updateMatrix();
        stator.setMatrixAt(lane*16+i,pose.matrix);
      }
    }
    for (const z of [-1.19,1.19]) encoderScale(node,0,.025,z,2.79);
    node.add(stator);
    for (const [x,z,name] of [[-.64,-.49,'exposure'],[.54,.49,'measurement']]) {
      const home = group(node,x,.08,z);
      home.name = 'EUV '+name+' home datum';
      for (const offset of [-.53,.53]) box(home,'warm',offset,-.038,0,.047,.025,.21);
    }
    box(node,'glass',.13,.49,.16,.22,.19,.20);
    box(node,'frame',.13,.21,.13,.085,.58,.10);
    box(node,'warm',-.22,.76,-.49,.077,.06,.67);
    return {
      mount(p) {
        exposure.fine.position.y = measureTable.fine.position.y = .17+.24*(1-p);
      },
      run(p) {
        const {smoothstep:step} = THREE.MathUtils;
        const scanning = 1-step(p,.29,.39);
        const coarse = scanning*Math.sin(p*Math.PI*2);
        const fine = scanning*Math.sin(p*Math.PI*6);
        const angle = Math.PI*step(p,.40,.88);
        const x = -.59*Math.cos(angle)+.49*Math.sin(angle);
        const z = -.59*Math.sin(angle)-.49*Math.cos(angle);
        exposure.carrier.position.set(-.05+x+.43*coarse,.08,z);
        measureTable.carrier.position.set(-.05-x+.25*coarse,.08,-z);
        exposure.fine.position.x = .040*fine;
        exposure.fine.rotation.z = .032*fine;
        measureTable.fine.position.z = .043*fine;
        measureTable.fine.rotation.x = .032*fine;
      },
    };
  },vector(.57,3.27,5.50),[.59,1.09,.08]);
  assembly('真空晶圆交接', '外闸关闭后抽空。压差进入量规范围才开内闸，升降销接片，叉臂退出后晶圆落在陶瓷吸盘上。', [2.43,1.65,.56], [.38,.46,.82], node => {
    node.name = 'EUV vacuum load-lock assembly';
    const table = measureTable;
    const dock = node.worldToLocal(table.fine.localToWorld(vector(0,table.seat,0)));
    const {smoothstep:step,lerp} = THREE.MathUtils;
    const carry = .095;
    const parked = .28;
    box(node,'dark',.18,-.67,0,1.14,.14,1.29);
    box(node,'frame',.14,-.36,-.59,1.19,.57,.12);
    flange(node,.26,-.25,-.54,.33,'z');
    for (const side of [-1,1]) box(node,'frame',-.36,-.034,side*.451,.135,1.02,.095);
    box(node,'steel',-.36,-.449,0,.14,.095,.91);
    box(node,'frame',-.36,.475,0,.12,.097,.96);
    const gate = group(node,-.36,-.245,0);
    gate.name = 'EUV wafer transfer slit valve';
    box(gate,'steel',0,0,0,.08,.35,.83);
    box(gate,'dark',-.047,0,0,.031,.30,.76);
    const outer = group(node,.94,-.245,0);
    outer.name = 'EUV atmospheric slit valve';
    for (const z of [-.455,.455]) box(node,'frame',.94,-.034,z,.129,1.02,.095);
    box(outer,'steel',0,0,0,.10,.35,.83);
    box(outer,'dark',-.053,0,0,.021,.30,.76);
    box(node,'glass',.29,.12,-.623,1.19,.67,.036);
    const manifold = group(node,.50,-.567,-.41);
    box(manifold,'steel',0,0,0,.36,.19,.27);
    flange(manifold,.18,0,0,.18,'x');
    line(manifold,'steel',[[.17,0,0],[.40,0,0],[.40,-.23,-.16],[.16,-.35,-.16]],.09);
    disc(manifold,'dark',.16,-.39,-.16,.25,.27);
    line(manifold,'copper',[[0,.095,0],[0,.26,0],[-.24,.29,-.13]],.041);
    const gauge = box(manifold,'circuit',-.12,.23,.014,.23,.16,.091);
    gauge.name = 'EUV load-lock pressure transducer';
    gauge.userData.leak = 0;
    const level = box(manifold,'read',-.12,.23,.064,.145,.028,.017);
    const fork = group(node,parked,dock.y+carry,0);
    fork.name = 'EUV wafer transfer fork';
    for (const side of [-1,1]) box(fork,'steel',0,-.012,side*.225,.66,.024,.068);
    box(fork,'dark',.348,-.016,0,.09,.032,.50);
    const slide = box(node,'steel',0,fork.position.y-.034,0,1,.047,.122);
    box(node,'dark',.75,-.394,0,.31,.33,.34);
    disc(node,'frame',.75,-.399,0,.145,.28,'x');
    let transferring = false;
    return {
      mount(_,active) { transferring = active; },
      run(p) {
        const outerOpen = 1-step(p,.01,.041)+step(p,.993,1);
        const pumpDown = step(p,.042,.13);
        const vent = step(p,.98,1);
        const residual = (Math.exp(-9*pumpDown)+gauge.userData.leak)*(1-vent)+vent;
        outer.position.y = -.245+.41*outerOpen;
        gauge.userData.pressureDelta = residual;
        level.scale.x = .145*(1-.93*Math.min(1,residual));
        const vacuumAllowed = outerOpen<.001 && residual<.012;
        const open = vacuumAllowed ? step(p,.08,.16)-step(p,.86,.98):0;
        const extend = vacuumAllowed ? step(p,.18,.38)-step(p,.56,.73):0;
        const forkX = lerp(parked,dock.x,extend);
        const reached = step(p,.40,.53);
        const seated = step(p,.75,.86);
        const tip = lerp(-.016,carry+.035,reached)*(1-seated)-.016*seated;
        gate.position.y = -.245+.41*open;
        fork.position.x = forkX;
        const tail = forkX+.36;
        slide.scale.x = .78-tail;
        slide.position.x = (.78+tail)/2;
        table.setPinTop(transferring ? tip : -.016);
        table.clamp.visible = !transferring || p >= .86;
        table.sample.position.set(
          transferring && p < .53 ? forkX-dock.x : 0,
          table.seat+(transferring ? Math.max(p < .56 ? carry : 0,tip) : 0),0,
        );
      },
    };
  },vector(.34,1.36,4.90),[1.89,1.40,.56]);
  assembly('见证片多视场配准', '装入带基准刻线的见证片，扫过四个视场。掩模图形经四分之一比例投影，逐场比较实体标记与印迹。', [-.05,1.342,-.42], [0,.15,.25], () => {
    const coupon = group(exposureSample.parent,0,.095,0);
    coupon.name = 'EUV registration witness wafer';
    disc(coupon,'wafer',0,.021,0,scannerWaferDiameter,.042).name = 'Scanner 300 mm registration wafer surface';
    const fields = [[-.205,-.205],[.205,-.205],[.205,.205],[-.205,.205]];
    const offsets = [[-.0275,-.0185],[.0215,-.01575],[-.0095,.01875]];
    const samples = fields.map(([x,z],index)=>{
      const datum = group(coupon,x,.051,z);
      const print = group(coupon,x,.054,z);
      datum.name = `EUV witness registration field ${index}`;
      print.name = `EUV exposed witness field ${index}`;
      fieldOutline(datum,'Scanner 26 × 33 mm wafer field','steel',scannerField,-.004,.003);
      const surfaces = offsets.map(([u,v],i)=>{
        const expected = box(datum,'dark',u,0,v,.012,.005,.012);
        const recorded = box(print,'purple',0,0,0,.013,.009,i===2?.021:.013);
        expected.name = `EUV witness field ${index} reference ${i}`;
        recorded.name = `EUV witness field ${index} image ${i}`;
        return recorded;
      });
      return {print,surfaces};
    });
    const imagePoint = vector(0,0,0);
    let active;
    return {
      mount(_,selected,mode) {
        active = selected && mode==='run';
        coupon.visible = active;
        if (active) exposureSample.visible = false;
      },
      run(p) {
        if (!active) return;
        const scan = THREE.MathUtils.clamp((p-.11)*4.10,0,3.25);
        const index = Math.min(fields.length-1,Math.floor(scan));
        const next = Math.min(fields.length-1,index+1);
        const fraction = THREE.MathUtils.smoothstep(scan-index,.48,1);
        const x = THREE.MathUtils.lerp(fields[index][0],fields[next][0],fraction);
        const z = THREE.MathUtils.lerp(fields[index][1],fields[next][1],fraction);
        exposureTable.position.set(exposureHome-x,.08,-.49-z);
        const exposing = scan-index>=.08 && scan-index<=.48;
        projection.lightBeam(exposing);
        const beam = projection.beam.children.at(-1);
        coupon.worldToLocal(beam.localToWorld(imagePoint.set(0,.5,0)));
        coupon.userData.activeField = index;
        for (const [i,{print,surfaces}] of samples.entries()) {
          print.visible = i<index || (i===index && scan-index>=.22);
          print.position.set(fields[i][0]+imagePoint.x-x,.054,fields[i][1]+imagePoint.z-z);
          for (const [j,mark] of projection.marks.entries()) {
            surfaces[j].position.set(mark.position.x/4,0,-mark.position.z/4);
          }
        }
      },
    };
  },vector(.61,2.20,4.30));
  assembly('掩模输送与三点落位', '载盒沿上方导轨送入同一块掩模，升降车对准三点定位面后释放掩模，回到入口。', [-.38,3.27,-.42], [.55,.26,.58], node=>{
    node.name = 'EUV reticle cassette transfer assembly';
    const {reticle} = projection;
    const rails = group(node,0,.248,.52);
    for (const x of [-.324,.324]) {
      box(rails,'frame',x,0,0,.113,.094,1.31);
      box(rails,'steel',x,-.062,0,.062,.042,1.27);
      for (const z of [-.48,.05,.50]) disc(rails,'dark',x,.061,z,.064,.03);
    }
    const shuttle = group(node,0,0,1.01);
    shuttle.name = 'EUV live reticle transport shuttle';
    box(shuttle,'steel',0,.236,0,.80,.063,.31);
    for (const x of [-.339,.339]) {
      box(shuttle,'frame',x,.09,0,.081,.26,.30);
      box(shuttle,'warm',x,-.016,0,.118,.032,.27);
      for (const z of [-.110,.110]) disc(shuttle,'dark',x,.169,z,.085,.039,'x');
    }
    const cradle = group(shuttle);
    cradle.name = 'EUV shuttle reticle pickup datum';
    const dock = group(node);
    dock.name = 'EUV mask stage docking datum';
    for (const [x,z] of [[-.208,-.121],[.208,-.121],[0,.133]]) {
      disc(dock,'steel',x,.208,z,.086,.062);
      disc(dock,'warm',x,.175,z,.042,.011);
    }
    const flags = [-.278,.278].map(x=>box(dock,'read',x,.243,.169,.025,.029,.036));
    const {smoothstep:step} = THREE.MathUtils;
    let active;
    return {
      mount(_,selected,mode){ active = selected && mode==='run'; },
      run(p){
        const traverse = active ? step(p,.08,.50)-step(p,.77,.99):0;
        const descend = active ? step(p,.52,.69)-step(p,.72,.77):0;
        shuttle.position.set(0,.045*(1-descend),1.01*(1-traverse));
        const seated = p>=.71;
        for (const flag of flags) flag.visible = !active || seated;
        if (!active) return;
        if (seated) {
          projection.node.add(reticle);
          reticle.position.copy(projection.maskHome);
          return;
        }
        cradle.add(reticle);
        reticle.position.set(0,0,0);
      },
    };
  },vector(-.68,1.16,4.22));
  return result();
}

function waferPrealigner(node) {
  box(node,'frame',0,-.56,0,1.28,.24,.90);
  for (const x of [-.48,.48]) {
    box(node,'dark',x,-.683,0,.21,.037,.78);
    fasten(node,x,-.445,0,.11,.63,.057);
  }
  guide(node,0,-.39,0,1.22);
  const xStage = group(node,0,-.295,0);
  xStage.name = 'Prealigner X slide';
  box(xStage,'frame',0,0,0,.75,.10,.82);
  guide(xStage,0,.055,0,.80,true);
  const zStage = group(xStage,0,.15,0);
  zStage.name = 'Prealigner Z slide';
  box(zStage,'steel',0,0,0,.69,.10,.70);
  fasten(zStage,0,.046,0,.52,.52,.052);
  disc(zStage,'green',0,.145,0,.36,.19);
  line(zStage,'cable',[[.14,.11,.04],[.29,.11,.06],[.33,.09,-.18]],.031);
  const chuck = group(zStage,0,.30,0);
  chuck.name = 'Prealigner vacuum chuck';
  disc(chuck,'black',0,-.047,0,.31,.116);
  disc(chuck,'steel',0,.019,0,.44,.027);
  for (let i=0;i<6;i++) {
    const a = i*Math.PI/3;
    disc(chuck,'black',.16*Math.sin(a),.033,.16*Math.cos(a),.022,.006);
  }

  const radius = .586;
  const offsetX = .093, offsetZ = -.073;
  const outline = Array.from({length:120},(_,i) => {
    const a = i*2*Math.PI/120;
    const notch = Math.max(0,1-Math.min(a,2*Math.PI-a)/.157);
    const r = radius-.085*notch;
    return new THREE.Vector2(r*Math.sin(a),r*Math.cos(a));
  });
  const section = new THREE.Shape(outline.map(({x,y})=>new THREE.Vector2(x,-y)));
  const wafer = new THREE.Mesh(new THREE.ExtrudeGeometry(section,{
    depth:.032,bevelEnabled:false,
  }),materials.wafer);
  wafer.rotation.x = -Math.PI/2;
  wafer.position.set(offsetX,.033,offsetZ);
  wafer.name = 'Prealigner wafer with cut notch';
  chuck.add(wafer);
  const rim = outline.map(({x,y})=>({x:x+offsetX,z:y+offsetZ}));

  // Intersect the measured rim with the fixed radial sensor line at x = 0.
  function edge(angle, tx=0,tz=0) {
    const c=Math.cos(angle), s=Math.sin(angle);
    let last = rim.at(-1);
    let lastX = c*last.x+s*last.z+tx;
    let reading = -1;
    for (const point of rim) {
      const x = c*point.x+s*point.z+tx;
      if ((x<0)!==(lastX<0)) {
        const z = c*point.z-s*point.x;
        const lastZ = c*last.z-s*last.x;
        reading = Math.max(reading,lastZ+(z-lastZ)*lastX/(lastX-x)+tz);
      }
      last = point;
      lastX = x;
    }
    return reading;
  }
  // Three widely spaced rim returns determine a circle. Search its residual
  // for the notch using the same sensor, rather than using the scene offset.
  const left = edge(-Math.PI/2), right = edge(Math.PI/2), back = edge(Math.PI);
  const cx = (left-right)/2;
  const cz = (left*right-back*back)/(2*back);
  let notchAngle = 0, smallest = Infinity;
  for (let i=0;i<360;i++) {
    const angle = (i/180-1)*Math.PI;
    const reading = edge(angle);
    const x = -Math.sin(angle)*reading-cx;
    const z = Math.cos(angle)*reading-cz;
    const residual = Math.hypot(x,z);
    if (residual < smallest) {
      smallest = residual;
      notchAngle = -Math.atan2(x,z);
    }
  }
  const finalAngle = notchAngle<0 ? notchAngle+2*Math.PI : notchAngle;
  const dx = -cx*Math.cos(finalAngle)-cz*Math.sin(finalAngle);
  const dz = cx*Math.sin(finalAngle)-cz*Math.cos(finalAngle);
  const surface = .22;
  const sourceY = .451, sensorY = .064;
  const sensor = group(node,0,0,.66);
  sensor.name = 'Transmissive edge reader';
  for (const y of [-.017,.503]) {
    box(sensor,'dark',0,y,0,.137,.099,.55);
    box(sensor,'frame',.13,y,.229,.32,.083,.10);
  }
  box(sensor,'frame',.263,.245,.229,.115,.62,.10);
  box(sensor,'frame',.24,-.08,.205,.24,.047,.18);
  box(sensor,'glass',0,sourceY+.003,0,.058,.012,.49);
  box(sensor,'dark',0,sensorY-.016,0,.065,.040,.48);
  fasten(sensor,0,.561,0,.09,.41,.048);
  const beams = Array.from({length:17},(_,i)=>{
    const z = -.219+i*.027;
    const beam = box(sensor,'light',0,(sourceY+sensorY)/2,z,.009,sourceY-sensorY,.009);
    const pixel = box(sensor,'read',0,sensorY,z,.044,.012,.020);
    beam.name = 'Prealigner light ray';
    pixel.name = 'Prealigner receiving pixel';
    return {beam,pixel};
  });
  line(sensor,'cable',[[.063,.495,.24],[.34,.48,.28],[.34,.16,.28],[.28,.02,.28]],.029);
  const stop = box(sensor,'read',.263,.334,.288,.065,.037,.023);
  stop.name = 'Prealigner notch verified';
  box(node,'warm',0,-.10,.96,.044,.018,.07);
  return { wafer, run(p) {
    if (wafer.parent!==chuck) chuck.add(wafer);
    wafer.position.set(offsetX,.033,offsetZ);
    wafer.rotation.set(-Math.PI/2,0,0);
    const scan = THREE.MathUtils.smoothstep(p,.07,.62);
    const turn = THREE.MathUtils.smoothstep(p,.64,.89);
    const align = THREE.MathUtils.smoothstep(p,.70,.90);
    const angle = -Math.PI+2*Math.PI*scan+(finalAngle-Math.PI)*turn;
    chuck.rotation.y = angle;
    xStage.position.x = dx*align;
    zStage.position.z = dz*align;
    const reading = edge(angle,xStage.position.x,zStage.position.z);
    const enabled = p>.07 && p<.985;
    for (const {beam,pixel} of beams) {
      const clear = sensor.position.z+beam.position.z>reading;
      const lower = clear ? sensorY : surface;
      beam.position.y = (sourceY+lower)/2;
      beam.scale.y = sourceY-lower;
      beam.visible = enabled;
      pixel.visible = enabled && clear;
    }
    stop.visible = p>=.9 && reading<radius-.038;
  }};
}

function inspectionGuide(parent,axis,length,spacing) {
  const bed = group(parent);
  bed.name = 'Inspection '+axis+' fixed bed';
  const vertical = axis === 'Z';
  if (vertical) bed.rotation.y = -Math.PI/2;
  const carriage = group(bed,0,.115,0);
  carriage.name = 'Inspection '+axis+' carriage';
  const runner = length*.57;
  const vSection = new THREE.Shape().moveTo(-.057,-.039).lineTo(.031,-.039)
    .lineTo(-.004,0).lineTo(.031,.039).lineTo(-.057,.039).closePath();
  const fixed = new THREE.ExtrudeGeometry(vSection,{depth:length,bevelEnabled:false});
  const moving = new THREE.ExtrudeGeometry(vSection,{depth:runner,bevelEnabled:false});
  const cages = [];
  for (const side of [-1,1]) {
    const center = side*spacing;
    const fixedRail = new THREE.Mesh(fixed,materials.steel);
    const movingRail = new THREE.Mesh(moving,materials.frame);
    for (const [rail,root,x,y,z,mirror] of [
      [fixedRail,bed,-length/2,.029,center+side*.056,side],
      [movingRail,carriage,-runner/2,-.086,center-side*.056,-side],
    ]) {
      rail.rotation.y = Math.PI/2;
      rail.scale.x = mirror;
      rail.position.set(x,y,z);
      root.add(rail);
    }
    const cage = group(bed,0,.029,center);
    cage.name = 'Inspection '+axis+' cross-roller cage '+side;
    cages.push(cage);
    box(cage,'warm',0,-.033,0,runner*.72,.012,.030);
    const rollers = new THREE.InstancedMesh(shapes.cylinder,materials.steel,10);
    const pose = new THREE.Object3D();
    pose.scale.set(.050,.054,.050);
    for (let i=0;i<10;i++) {
      pose.position.x = ((i-4.5)/10)*runner*.72;
      pose.rotation.x = (i%2 === 0 ? 1 : -1)*Math.PI/4;
      pose.updateMatrix();
      rollers.setMatrixAt(i,pose.matrix);
    }
    cage.add(rollers);
  }
  const stator = group(bed);
  stator.name = 'Inspection '+axis+' magnet track';
  box(stator,'dark',0,-.034,0,length,.042,.155);
  const magnets = new THREE.InstancedMesh(shapes.box,materials.purple,15);
  const magnet = new THREE.Object3D();
  magnet.scale.set(length/17,.023,.112);
  for (let i=0;i<15;i++) {
    magnet.position.set((i-7)*length/16,-.004,0);
    magnet.updateMatrix();
    magnets.setMatrixAt(i,magnet.matrix);
  }
  stator.add(magnets);
  box(carriage,'copper',0,-.075,0,runner*.60,.039,.110);
  const scale = group(bed);
  scale.name = 'Inspection '+axis+' encoder scale';
  const scaleZ = spacing+.147;
  encoderScale(scale,0,-.014,scaleZ,length);
  const reader = box(carriage,'green',0,-.089,scaleZ,.078,.040,.074);
  reader.name = 'Inspection '+axis+' encoder readhead';
  const home = box(scale,'warm',0,.017,scaleZ,.018,.014,.121);
  home.name = 'Inspection '+axis+' encoder index';
  return {carriage,move(distance) {
    carriage.position.x = distance;
    for (const cage of cages) cage.position.x = distance/2;
  }};
}

function inspectionIsolator(base,datum,x,z) {
  const foot = group(base,x,0,z);
  const section = (parent,color,profile,sweep) => {
    const shape = profile.map(([r,y])=>new THREE.Vector2(r,y));
    const mesh = new THREE.Mesh(new THREE.LatheGeometry(shape,28,Math.PI*.46,sweep),materials[color]);
    parent.add(mesh);
  };
  section(foot,'frame',[[.127,.025],[.161,.025],[.161,.168],[.127,.168],[.127,.025]],Math.PI*1.08);
  disc(foot,'dark',0,.013,0,.355,.026);
  const orifice = [[.022,.070],[.124,.070],[.124,.092],[.022,.092],[.022,.070]];
  section(foot,'warm',orifice,Math.PI*2);
  line(foot,'glass',[[.00,.041,.145],[.00,.041,.189],[.00,.105,.189]],.021);
  const diaphragm = group(foot,0,.135,0);
  section(diaphragm,'green',[[.088,.031],[.094,.010],[.105,.001],[.118,.010],
    [.131,.033],[.142,.033],[.128,.007],[.111,-.008],[.091,-.002],[.079,.026],[.088,.031]],Math.PI*1.08);
  const piston = group(datum,x,-.303,z);
  piston.name = 'Inspection isolator piston';
  disc(piston,'steel',0,.084,0,.176,.066);
  disc(piston,'dark',0,.119,0,.266,.034);
  return (relative) => { diaphragm.scale.y = 1+relative/.085; };
}

function inspectionHeightStage(base) {
  const lift = group(base);
  lift.name = 'Inspection focus lift platen';
  box(base,'dark',0,.070,0,.77,.026,.65);
  fasten(base,0,.104,0,.68,.54,.054);
  disc(lift,'dark',0,.139,0,.63,.041);
  const stack = group(base,0,.083,0);
  stack.name = 'Inspection piezo stack';
  for (let i=0;i<12;i++) {
    box(stack,i%2 ? 'shell' : 'copper',0,.002+i*.0029,0,.155,.0028,.15);
  }
  for (const side of [-1,1]) box(base,'frame',side*.37,.115,0,.073,.071,.53);
  const flexures = [-1,1].flatMap(side=>[-.222,.222].map(z=>{
    const spring = box(base,'steel',side*.281,.118,z,.178,.012,.080);
    spring.name = 'Inspection focus flexure';
    return {side,spring};
  }));
  box(base,'circuit',.202,.101,.02,.11,.017,.14);
  box(lift,'copper',.202,.127,.02,.11,.012,.14);
  return {lift,move(stroke) {
    lift.position.y = stroke;
    stack.scale.y = 1+stroke/.0355;
    for (const {side,spring} of flexures) {
      spring.position.y = .118+stroke/2;
      spring.rotation.z = Math.atan2(-side*stroke,.178);
      spring.scale.x = Math.hypot(.178,stroke);
    }
  }};
}

function inspectionAutofocus(node, datum, stage) {
  const target = node.worldToLocal(datum.localToWorld(vector(0,.5,0)));
  box(node,'frame',0,.34,-.29,2.53,.17,.30);
  fasten(node,0,.45,-.29,2.34,.25);
  const objective = group(node,0,-.01,0);
  objective.name = 'Inspection metrology objective';
  disc(objective,'dark',0,.02,0,.49,.39);
  disc(objective,'steel',0,-.22,0,.39,.14);
  disc(objective,'glass',0,-.30,0,.31,.06);
  disc(objective,'frame',0,.251,0,.56,.091);

  function arm(side) {
    const sending = side < 0;
    const head = group(node,side*.88,target.y+.68,0);
    head.name = sending ? 'Inspection AF transmitter' : 'Inspection AF receiver';
    head.rotation.z = -Math.atan2(side*.88,.68);
    const body = new THREE.Mesh(new THREE.LatheGeometry([
      [.224,-.021],[.254,-.021],[.254,.29],[.224,.29],[.224,-.021],
    ].map(([r,y])=>new THREE.Vector2(r,y)),32,Math.PI*.32,Math.PI*1.36),materials.frame.clone());
    body.material.side = THREE.DoubleSide;
    head.add(body);
    for (const x of [-.225,.225]) box(head,'dark',x,.14,-.072,.046,.35,.063);
    const cell = group(head);
    cell.name = sending ? 'Inspection AF projection lens cell' : 'Inspection AF receiving lens cell';
    for (const y of [0,.142]) {
      const retainer = new THREE.Mesh(new THREE.TorusGeometry(.204,.018,8,32),materials.steel);
      retainer.rotation.x = -Math.PI/2;
      retainer.position.y = y;
      cell.add(retainer);
      const glass = disc(cell,'glass',0,y,0,.401,.032);
      glass.material = materials.glass.clone();
      glass.material.transparent = true;
      glass.material.opacity = .29;
      glass.material.depthWrite = false;
    }
    const cartridge = group(head,0,.317,0);
    cartridge.name = sending ? 'Inspection AF slit cartridge' : 'Inspection AF detector cartridge';
    box(cartridge,'circuit',0,.060,0,.45,.039,.44);
    box(cartridge,'steel',0,.093,0,.49,.077,.47);
    box(cartridge,'dark',0,.141,-.13,.19,.045,.13);
    fasten(cartridge,0,.10,0,.41,.37,.038);
    if (sending) {
      const plate = new THREE.Shape().moveTo(-.19,-.17).lineTo(.19,-.17)
        .lineTo(.19,.17).lineTo(-.19,.17).closePath();
      const aperture = new THREE.Path().moveTo(-.018,-.095).lineTo(-.018,.095)
        .lineTo(.018,.095).lineTo(.018,-.095).closePath();
      plate.holes.push(aperture);
      const mask = new THREE.Mesh(new THREE.ExtrudeGeometry(plate,{
        depth:.018,bevelEnabled:false,
      }),materials.black);
      mask.name = 'Inspection AF slit mask';
      mask.rotation.x = -Math.PI/2;
      cartridge.add(mask);
      box(cartridge,'pulse',0,.041,0,.047,.022,.19);
    } else {
      for (let i=-4;i<=4;i++) box(cartridge,'black',i*.042,-.003,0,.037,.023,.185);
      for (const x of [-.20,.20]) box(cartridge,'copper',x,.019,0,.023,.012,.25);
      box(cartridge,'warm',0,-.017,.124,.012,.013,.040);
    }
    const a = head.position;
    line(node,'dark',[[a.x*1.32,a.y+.30,-.14],[a.x*1.32,a.y+.30,-.33],[a.x*1.32,.32,-.33]],.105);
    return {head,cell,cartridge};
  }
  const tx = arm(-1), rx = arm(1);
  const sourcePort = tx.head.position.clone();
  const receivePort = rx.head.position.clone();
  const normal = receivePort.clone().sub(target).normalize();
  const lateral = vector(normal.y,-normal.x,0);
  const incident = target.clone().sub(sourcePort).normalize();
  const reflected = incident.clone();
  reflected.y = -reflected.y;
  function readHeight(height) {
    const hit = sourcePort.clone().addScaledVector(incident,(height-sourcePort.y)/incident.y);
    const distance = receivePort.clone().sub(hit).dot(normal)/reflected.dot(normal);
    const entrance = hit.clone().addScaledVector(reflected,distance);
    const displacement = entrance.clone().sub(receivePort).dot(lateral);
    return {hit,entrance,displacement};
  }

  const rays = group(node);
  rays.name = 'Inspection AF visible paths';
  const take = (name, color, thickness) => {
    const item = span(rays,color,[0,0,0],[0,1,0],thickness);
    item.name = 'Inspection '+name;
    return item;
  };
  const outbound = take('AF slit illumination','laser',.020);
  const returning = take('AF specular return','read',.020);
  const relay = take('AF return through receiver','read',.017);
  const illumination = take('AF light through slit','laser',.017);
  const measurement = take('focus beam','light',.036);
  const slitImage = box(rays,'laser',0,0,0,.022,.014,.177);
  slitImage.name = 'Inspection wafer slit image';
  const sensorImage = box(rx.head,'read',0,.294,0,.028,.013,.173);
  sensorImage.name = 'Inspection detector slit image';
  const detectorReference = group(rx.head,0,.294,0);
  detectorReference.name = 'Inspection detector center datum';
  for (const z of [-.104,.104]) box(detectorReference,'warm',0,0,z,.015,.016,.037);
  const status = box(node,'read',.18,.241,.263,.074,.031,.014);
  status.name = 'Inspection focus confirmed';
  const defocus = .102;
  const gain = readHeight(target.y+defocus).displacement/defocus;
  const direction = vector(0,0,0);
  const up = vector(0,1,0);
  function align(beam, a, b) {
    direction.subVectors(b,a);
    beam.position.copy(a).lerp(b,.5);
    beam.scale.y = direction.length();
    beam.quaternion.setFromUnitVectors(up,direction.normalize());
  }
  let inspecting = false;
  const {smoothstep:step} = THREE.MathUtils;
  return {
    mount(mounted, selected) {
      inspecting = selected;
      for (const {cell,cartridge} of [tx,rx]) {
        cell.position.y = -.24*(1-mounted);
        cartridge.position.y = .317+.18*(1-mounted);
      }
    },
    run(p) {
      const enabled = inspecting && p > .12 && p < .95;
      rays.visible = sensorImage.visible = enabled;
      status.visible = measurement.visible = false;
      if (!inspecting) { stage.move(0); return; }
      const input = defocus*(step(p,.03,.16)-step(p,.95,1));
      const measured = readHeight(target.y+input).displacement/gain;
      stage.move(Math.max(0,input-measured*step(p,.32,.68)));
      const surface = node.worldToLocal(datum.localToWorld(vector(0,.5,0)));
      const {hit,entrance,displacement} = readHeight(surface.y);
      sensorImage.position.x = displacement;
      const residual = displacement-detectorReference.position.x;
      status.visible = measurement.visible = enabled && p > .55 && Math.abs(residual) < .010;
      align(outbound,sourcePort,hit);
      align(returning,hit,entrance);
      align(relay,entrance,node.worldToLocal(rx.head.localToWorld(sensorImage.position.clone())));
      align(illumination,node.worldToLocal(tx.head.localToWorld(vector(0,.35,0))),sourcePort);
      align(measurement,vector(0,-.33,0),surface.add(vector(0,.008,0)));
      slitImage.position.copy(hit).y += .008;
    },
  };
}

function opticsSleeve(parent, name, center, axis, radius, length) {
  const barrel = group(parent,...center);
  barrel.name = name;
  if (axis==='x') barrel.rotation.z = Math.PI/2;
  if (axis==='z') barrel.rotation.x = Math.PI/2;
  const half = length/2;
  const profile = [[radius-.021,-half],[radius,-half],[radius,half],[radius-.021,half],[radius-.021,-half]];
  const housing = new THREE.Mesh(new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),24,Math.PI*.75,Math.PI*1.23),materials.frame);
  barrel.add(housing);
  const collarGeometry = new THREE.TorusGeometry(radius-.011,.019,6,28);
  for (const y of [-half,half]) {
    const collar = new THREE.Mesh(collarGeometry,materials.steel);
    collar.rotation.x = Math.PI/2;
    collar.position.y = y;
    barrel.add(collar);
  }
  return barrel;
}

function metrology() {
  const { root, assembly, result } = unit(4.90, 3.8, 4.40, metrologyCover, 3.28);
  let rasterMark;
  let rasterWafer;
  let rasterSeat;
  let focusStage;
  let rasterAxes, prealigner, transferFork, pickUp;
  let showingAutofocus = false;
  box(root,'steel',.06,.422,.34,2.88,.143,1.98);
  box(root, 'dark', .17, 1.18, -.80, 2.05, 1.08, .19);
  for (const x of [-.74, .92]) {
    box(root,'frame',x,2.08,-.65,.23,2.08,.23);
    fasten(root,x,1.25,-.68,.28,.35);
  }
  cabinet(root, 2.1, .92, .15, .66, .93, .94, 'glass');
  line(root,'cable',[[2.06,1.33,-.33],[2.06,2.67,-.33],[.87,2.67,-.33],[.87,2.32,.18]]);
  line(root,'copper',[[-.8,.84,-.84],[-.8,.84,.63],[-.18,.84,.63]]);
  assembly('气动隔振与双轴定位', '滚动膜隔开地基振动。两层直驱滑台逐行移动晶圆，交叉滚子随保持架走半程，读头读取固定标尺。', [.06,.92,.34], [-.15,.03,.79], node => {
    node.name = 'Metrology isolated motion assembly';
    const floorMotion = group(node,0,-.425,0);
    floorMotion.name = 'Inspection isolator input';
    const datum = group(node);
    datum.name = 'Inspection isolated platen';
    box(datum,'dark',0,-.12,0,2.68,.138,1.81);
    const diaphragms = [-1.04,1.04].flatMap(x=>[-.69,.69].map(z=>inspectionIsolator(floorMotion,datum,x,z)));
    const x = inspectionGuide(datum,'X',2.26,.51);
    x.carriage.parent.position.y = -.05;
    box(x.carriage,'frame',0,.017,0,1.32,.12,1.19);
    const z = inspectionGuide(x.carriage,'Z',1.35,.355);
    rasterAxes = [x,z];
    box(z.carriage,'steel',0,.021,0,1.07,.076,.79);
    focusStage = inspectionHeightStage(z.carriage);
    const sample = wafer(focusStage.lift,0,.245,0,.92);
    focusStage.lift.attach(sample.children[0]);
    rasterWafer = sample;
    rasterSeat = sample.parent;
    sample.name = 'Inspection raster wafer';
    for (let i=-2;i<=2;i++) {
      const mark = box(sample,'purple',i*.041,.063,0,.016,.022,.18);
      if (i === 0) {
        mark.name = 'Inspection focus datum';
        rasterMark = mark;
      }
    }
    z.carriage.parent.position.y = .094;
    const {smoothstep:step} = THREE.MathUtils;
    let mounted = 1;
    return {
      mount(t) {
        mounted = t;
        x.carriage.position.y = .115+.12*(1-t);
        z.carriage.position.y = .115+.20*(1-t);
      },
      run(p) {
        const pulse = Math.sin(p*Math.PI*12)*Math.exp(-6*p)*(1-step(p,.41,.66));
        const base = .032*pulse;
        const payload = .007*pulse;
        floorMotion.position.y = -.425+base;
        datum.position.y = payload+.103*(1-mounted);
        for (const flex of diaphragms) flex(payload-base);
        x.move(.45*(step(p,.05,.21)-2*step(p,.31,.53)+2*step(p,.63,.83)-step(p,.91,1)));
        z.move(.24*(-step(p,0,.05)+step(p,.21,.31)+step(p,.53,.63)-step(p,.84,.91)));
      },
    };
  },vector(.98,1.16,4.9),[.06,.94,.55]);
  const focusTower = assembly('斜入射自动对焦', '狭缝光斜射到晶圆。接收器读出反射像的偏移，压电台校正高度，确认对焦后才启动主量测光。', [.06,2.58,.34], [0,.28,.38], node => {
    node.name = 'Metrology autofocus head assembly';
    const autofocus = inspectionAutofocus(node,rasterMark,focusStage);
    return {run:autofocus.run,mount(mounted,selected) {
      showingAutofocus = selected;
      autofocus.mount(mounted,selected);
    }};
  },vector(.83,1.52,5.90),[.06,2.11,.39]);
  assembly('暗场光阑与接收器', '照明经两组中继镜和物镜到达晶圆。回光分成瞳面监测与成像两支，可拆检滤光筒、相机座和读出电路。', [.06,1.96,.34], [.12,.29,1.03], node => {
    node.name = 'Metrology dark-field optics assembly';
    box(node,'frame',0,.49,-.48,1.88,.09,.63);
    const mount = group(node,0,-.16,0);
    mount.name = 'Pupil selector mount';
    for (const x of [-.49,.49]) box(mount,'steel',x,-.045,0,.115,.103,.87);
    box(mount,'frame',0,-.06,-.43,1.05,.08,.12);
    disc(mount,'steel',-.50,-.024,-.12,.18,.17);
    disc(mount,'dark',-.50,.068,-.12,.155,.072);
    line(mount,'cable',[[-.51,.08,-.11],[-.65,.11,-.32],[-.68,.36,-.48]],.032);
    const offset = .259;
    const holeRadius = .091;
    const selector = group(mount);
    selector.name = 'Off-axis pupil selector';
    group(selector,-offset,0,0).name = 'Dark-field pupil aperture datum';
    const mask = new THREE.Shape().absarc(0,0,.422,0,Math.PI*2,false);
    mask.holes.push(new THREE.Path().absarc(-offset,0,holeRadius,0,Math.PI*2,true));
    const plate = new THREE.Mesh(new THREE.ExtrudeGeometry(mask,{depth:.032,bevelEnabled:false,curveSegments:20}),materials.dark);
    plate.name = 'Dark-field pupil stop';
    plate.rotation.x = -Math.PI / 2;
    selector.add(plate);
    disc(selector,'steel',0,.043,0,.10,.028);
    box(selector,'warm',-.363,.039,0,.043,.013,.055);

    const lens = group(node,0,.16,0);
    const cell = new THREE.Mesh(new THREE.TorusGeometry(.34,.035,8,36),materials.steel);
    cell.rotation.x = Math.PI / 2;
    lens.add(cell);
    const lensGlass = disc(lens,'glass',0,0,0,.624,.042);
    lensGlass.material = new THREE.MeshStandardMaterial({color:0x89bccc,transparent:true,opacity:.22,depthWrite:false});
    opticsSleeve(lens,'Dark-field relay lens barrel',[0,.012,0],'y',.357,.105);
    const fold = box(node,'mirror',0,.39,0,.25,.036,.24);
    fold.rotation.z = Math.PI / 4;
    box(node,'frame',.02,.50,0,.31,.072,.31);
    const camera = group(node,.77,.39,0);
    camera.name = 'Dark-field imaging camera cartridge';
    disc(camera,'steel',-.20,0,0,.23,.13,'x');
    const cameraEntrance = disc(camera,'black',-.277,0,0,.165,.031,'x');
    cameraEntrance.name = 'Dark-field camera entrance';
    const seats = group(node,.82,.2125,0);
    seats.name = 'Dark-field camera locating rails';
    for (const z of [-.135,.135]) {
      box(seats,'frame',0,-.026,z,.65,.060,.061);
      disc(seats,'steel',.012,.008,z,.028,.606,'x').name = 'Dark-field camera fixed guide';
      for (const x of [-.273,.284]) box(seats,'steel',x,-.023,z,.056,.083,.067);
      box(camera,'steel',.02,-.142,z,.240,.027,.048).name = 'Dark-field camera guide shoe';
    }
    box(camera,'dark',.014,-.132,0,.354,.047,.32);
    box(camera,'frame',.087,0,-.147,.211,.26,.040);
    box(camera,'steel',.158,0,0,.060,.264,.27);
    for (const z of [-.116,.116]) box(camera,'steel',-.078,0,z,.204,.029,.045);
    const sensor = box(camera,'circuit',.028,0,0,.046,.235,.225);
    sensor.name = 'Dark-field imaging sensor board';
    box(camera,'chip',-.001,0,0,.020,.104,.114).name = 'Dark-field imaging sensor active surface';
    for (const y of [-.077,.077]) box(camera,'copper',.003,y,.006,.026,.025,.161);
    box(camera,'black',.151,.023,.113,.092,.089,.067);
    fasten(camera,0,-.101,0,.291,.24,.029);
    const readout = box(camera,'read',.02,.027,.15,.085,.041,.02);
    readout.name = 'Dark-field camera exposure';
    line(node,'cable',[[.92,.41,0],[1.08,.45,-.13],[1.08,.52,-.44]],.03);
    box(node,'circuit',1.00,.51,-.42,.37,.055,.39);
    for (let i=0;i<6;i++) box(node,'copper',.87+i*.046,.553,-.41,.02,.018,.22);

    const objective = disc(node,'glass',0,-.313,0,.46,.036);
    objective.name = 'Dark-field shared objective';
    objective.material = lensGlass.material;
    const objectiveBarrel = opticsSleeve(node,'Dark-field objective retaining collar',[0,-.312,0],'y',.268,.104);
    const splitter = box(node,'glass',0,-.225,0,.22,.018,.196);
    splitter.name = 'Dark-field beam splitter';
    splitter.rotation.z = -Math.PI/4;
    splitter.material = lensGlass.material;
    // ASML figure 3(a) shows the separate pupil-image and target-image receive branches.
    const monitorY = -.266;
    const monitorSplitter = box(node,'glass',0,monitorY,0,.52,.012,.108);
    monitorSplitter.name = 'Pupil image receiver beam splitter';
    monitorSplitter.rotation.x = Math.PI/4;
    monitorSplitter.material = lensGlass.material;
    const monitor = group(node,0,monitorY,.35);
    monitor.name = 'Pupil image camera and relay';
    const receiverMount = group(node,0,monitorY-.263,.477);
    receiverMount.name = 'Pupil camera locating rail and end stop';
    for (const x of [-.143,.143]) {
      box(receiverMount,'frame',x,0,.086,.046,.033,.61);
      disc(receiverMount,'steel',x,.021,.086,.031,.59,'z').name = 'Pupil camera fixed guide';
      box(monitor,'steel',x,-.2095,.16,.059,.034,.192).name = 'Pupil camera guide shoe';
    }
    box(receiverMount,'dark',0,.019,-.0855,.335,.076,.045).name = 'Pupil camera seated end stop';
    opticsSleeve(monitor,'Pupil image collection lens barrel',[0,0,-.245],'z',.290,.09);
    const condenser = disc(monitor,'glass',0,0,-.245,.552,.027,'z');
    condenser.material = lensGlass.material;
    opticsSleeve(monitor,'Pupil image relay barrel',[0,0,-.035],'z',.171,.225);
    for (const z of [-.115,.039]) {
      const glass = disc(monitor,'glass',0,0,z,.282,.021,'z');
      glass.material = lensGlass.material;
    }
    box(monitor,'frame',0,-.193,.156,.415,.067,.449);
    box(monitor,'steel',0,-.127,.156,.406,.087,.118);
    const monitorSensor = box(monitor,'circuit',0,0,.256,.311,.255,.043);
    monitorSensor.name = 'Pupil image sensor board';
    box(monitor,'chip',0,0,.229,.164,.120,.013).name = 'Pupil image sensor active surface';
    for (const x of [-.139,.139]) disc(monitor,'steel',x,.094,.224,.036,.045,'z');
    box(monitor,'black',.117,-.068,.288,.090,.071,.042);
    line(monitor,'cable',[[.117,-.068,.305],[.278,-.068,.368],[.351,-.201,.363]],.035);
    box(node,'dark',.381,monitorY-.201,.713,.095,.093,.115);
    line(node,'cable',[[.422,monitorY-.201,.713],[.618,monitorY-.201,.713],[.618,.30,.44],[1.03,.51,-.216]],.037);
    const traces = group(node);
    const target = node.worldToLocal(rasterMark.localToWorld(vector(0,.5,0))).toArray();
    const pupilY = -.16;
    const source = [-.47,-.225,0];
    span(node,'steel',[-.60,-.225,0],source,.115);
    // ASML figure 3(a), lenses 12 and 14 in the common illumination relay.
    const inlet = group(node);
    inlet.name = 'Metrology illumination relay cartridge';
    const relayCenters = [-.345,-.168];
    for (const [i,x] of relayCenters.entries()) {
      opticsSleeve(inlet,`Metrology illumination lens cell ${i+1}`,[x,-.225,0],'x',.084,.065);
      const glass = disc(inlet,'glass',x,-.225,0,.143,.017,'x');
      glass.name = `Metrology illumination relay lens ${i+1}`;
      glass.material = lensGlass.material;
      box(inlet,'steel',x,-.339,-.022,.084,.087,.105);
    }
    box(inlet,'frame',-.25,-.388,-.027,.31,.028,.122);
    const illuminationRays = group(traces);
    illuminationRays.name = 'Metrology illumination through both relay lenses';
    line(illuminationRays,'laser',[source,...relayCenters.map(x=>[x,-.225,0]),[0,-.225,0]],.022);
    span(traces,'laser',[0,-.225,0],target,.022).name = 'Dark-field incident at wafer';
    const zeroOrder = span(traces,'light',target,[0,pupilY,0],.027);
    zeroOrder.name = 'Zero-order ray to stop';
    const signals = [-1,1].map(side => {
      const entrance = [side*offset,pupilY,0];
      const incoming = group(traces,0,0,0);
      line(incoming,'light',[target,[side*.091,-.313,0],entrance],.026);
      const outgoing = group(traces,0,0,0);
      outgoing.name = side < 0 ? 'Negative order transmitted' : 'Positive order transmitted';
      line(outgoing,'light',[entrance,[side*.115,.16,0],[0,.39,0]],.026);
      return {incoming,outgoing};
    });
    const cameraRay = span(traces,'light',[0,.39,0],[.4775,.39,0],.030);
    cameraRay.name = 'Selected beam to camera';
    const monitorRays = group(traces);
    monitorRays.name = 'Zero and first orders to pupil image detector';
    const receiveSlope = (offset-.091)/(pupilY+.313);
    const splitX = .091 + (monitorY+.313)*receiveSlope;
    for (const order of [-1,0,1]) {
      line(monitorRays,order===0?'read':'light',[[order*splitX,monitorY,0],
        [order*(splitX+.105*receiveSlope),monitorY,.105],[order*.113,monitorY,.235],
        [order*.078,monitorY,.389],[order*.048,monitorY,.573]],.017);
    }
    return { mount(mounted,selected,mode) {
      node.visible = !showingAutofocus;
      if (selected && mode==='run') focusTower.position.y += .47;
      camera.position.x = .77+.24*(1-mounted);
      monitor.position.z = .35+.30*(1-mounted);
      objectiveBarrel.position.y = -.312-.17*(1-mounted);
      inlet.position.x = -.13*(1-mounted);
    }, run(p) {
      const illuminated = p > .12 && p < .94;
      traces.visible = illuminated;
      selector.rotation.y = Math.PI * THREE.MathUtils.smoothstep(p,.38,.65);
      const apertureX = -offset * Math.cos(selector.rotation.y);
      const apertureZ = offset * Math.sin(selector.rotation.y);
      for (const [i,{ incoming,outgoing }] of signals.entries()) {
        incoming.visible = illuminated;
        const orderX = i === 0 ? -offset : offset;
        outgoing.visible = illuminated && Math.hypot(orderX - apertureX,apertureZ) < holeRadius - .016;
      }
      zeroOrder.visible = illuminated;
      cameraRay.visible = signals.some(({ outgoing }) => outgoing.visible);
      readout.visible = cameraRay.visible;
    }};
  }, vector(2.8,2.1,5.0));
  const transferArm = assembly('晶圆传片与定位夹', '转臂托着晶圆摆入，伸叉对准量测台，放片后退出。', [-1.82,1.26,.58], [-.42,.62,1.03], node => {
    node.name = 'Metrology transfer arm assembly';
    box(node,'dark',0,-.41,0,.76,.28,1.13);
    flange(node,0,-.16,.18,.43,'y');
    guide(node,0,-.31,-.35,.69,true);
    const arm = group(node,0,-.11,.18);
    disc(arm,'green',0,.07,0,.31,.23);
    box(arm,'steel',.37,.18,0,.88,.10,.16);
    const fork = group(arm,.82,.20,0);
    fork.name = 'Metrology transfer fork';
    transferFork = fork;
    box(fork,'frame',-.45,-.025,0,1.08,.060,.14);
    for (const z of [-.18,.18]) box(fork,'steel',-.03,0,z,.46,.067,.085);
    const target = vector(0,0,0);
    const localRotation = new THREE.Quaternion();
    pickUp = (frame,point,orientation)=>{
      const local = node.worldToLocal(point.clone());
      arm.position.y = local.y-.237;
      arm.rotation.y = Math.atan2(.18-local.z,local.x);
      fork.position.x = Math.hypot(local.x,local.z-.18);
      if (!frame) return;
      if (frame.parent!==fork) fork.add(frame);
      frame.position.set(0,.037,0);
      frame.quaternion.copy(fork.getWorldQuaternion(localRotation).invert()).multiply(orientation);
    };
    return { mount() {
      rasterSeat.add(rasterWafer);
      rasterWafer.position.set(0,.245,0);
    }, run(p) {
      node.worldToLocal(rasterSeat.localToWorld(target.set(0,.245,0)));
      const {smoothstep:step,lerp} = THREE.MathUtils;
      const angle = Math.atan2(.18-target.z,target.x);
      const raised = step(p,.05,.20)-step(p,.65,.74);
      const arrived = step(p,.20,.48);
      const extend = step(p,.48,.63)-step(p,.81,.99);
      arm.rotation.y = lerp(angle-1.3,angle,arrived);
      arm.position.y = lerp(-.11,target.y-.237,arrived)+.12*raised-.065*step(p,.75,.81);
      fork.position.x = lerp(.82,Math.hypot(target.x,target.z-.18),extend);
      if (p>0 && p<.75) {
        fork.add(rasterWafer);
        rasterWafer.position.set(0,.037,0);
      }
    }};
  },vector(.62,2.13,5.10),[-.91,1.53,.48]);
  assembly('晶圆预对准与缺口检测', '真空卡盘带着晶圆转一圈。边缘遮光量用于计算圆心和缺口，随后转台与两轴滑台对准取片位置。',
    [-1.67,1.06,-.54],[-.53,.61,.61],node => {
      node.name = 'Metrology wafer prealigner assembly';
      prealigner = waferPrealigner(node);
      return {...prealigner,mount(_,selected,mode) { transferArm.visible = !(selected && mode==='run'); }};
    },vector(-.55,1.86,3.48));
  assembly('同片进站与多点套刻核验', '同一缺口参考片经过对准、取片和送台。对每个位置的正负偏置光栅分别读衍射，恢复参考片的套刻偏移。', [.06,1.52,.34], [.12,.36,.32], node => {
    const wafer = prealigner.wafer;
    const targets = group(wafer);
    const seat = group(rasterSeat,0,.245,0);
    seat.name = 'Metrology post-alignment seating datum';
    const pitch = .055, bias = .0075;
    const sites = [[-.25,-.24,.0028],[.247,-.178,-.0032],[.06,.30,.0041]].map(([x,y,certified],i)=>{
      const site = group(targets,x,y,.036);
      site.name = `Metrology reference site ${i}`;
      site.userData.certified = certified;
      box(site,'dark',0,0,-.003,.27,.126,.006);
      const cells = [-1,1].map((order,k)=>{
        const cell = group(site,order*.066,0,0);
        const lower = group(cell);
        const upper = group(cell,certified+order*bias,0,0);
        upper.name = `Metrology grating ${i} ${k}`;
        for (const dx of [-.038,-.011,.016,.043]) {
          box(lower,'read',dx,-.016,.001,.008,.062,.006);
          box(upper,'warm',dx,.016,.007,.009,.061,.007);
        }
        return {lower,upper};
      });
      return {site,cells};
    });
    const detector = group(node,.765,.82,.055);
    detector.name = 'Metrology reference grating detector';
    box(detector,'steel',0,0,0,.28,.16,.22);
    const bars = [-1,1].map(side=>box(detector,side<0?'laser':'read',side*.058,0,.118,.043,.11,.012));
    const illumination = span(node,'light',[0,.50,0],[0,-.20,0],.024);
    const objective = root.getObjectByName('Dark-field shared objective');
    const spot = group(node,0,-.20,0);
    spot.name = 'Metrology reference exposure spot';
    disc(spot,'pulse',0,0,0,.052,.010);
    const start = vector(0,0,0), end = vector(0,0,0), path = vector(0,0,0), park = vector(0,0,0);
    const orientation = new THREE.Quaternion(), localRotation = new THREE.Quaternion();
    const matrixPoint = vector(0,0,0);
    const {smoothstep:step,lerp} = THREE.MathUtils;
    let active;
    return {
      mount(_,selected,mode) {
        active = selected && mode==='run';
        targets.visible = detector.visible = active;
        rasterWafer.visible = !active;
      },
      run(p) {
        illumination.visible = spot.visible = false;
        illumination.position.y = .15;
        illumination.scale.y = .70;
        spot.position.y = -.20;
        for (const bar of bars) bar.scale.y = .11;
        detector.userData.site = -1;
        if (!active) return;
        prealigner.run(step(p,0,.32));
        const arriving = p>=.34;
        const seated = p>=.75;
        const height = .24*(step(p,.34,.47)-step(p,.64,.75));
        wafer.getWorldPosition(start);
        wafer.getWorldQuaternion(orientation);
        rasterSeat.localToWorld(end.set(0,.245,0));
        transferFork.localToWorld(park.set(0,.037,0));
        if (p>=.29 && !arriving) {
          path.copy(park).lerp(start,step(p,.29,.34));
          pickUp(null,path);
        }
        if (arriving && !seated) {
          path.copy(start).lerp(end,step(p,.47,.64));
          path.y += height;
          pickUp(wafer,path,orientation);
        } else if (seated) {
          rasterSeat.add(wafer);
          wafer.position.set(0,.245,0);
          wafer.quaternion.copy(rasterSeat.getWorldQuaternion(localRotation).invert()).multiply(orientation);
          if (p<.79) {
            path.copy(end).lerp(park,step(p,.75,.79));
            path.y -= .035*Math.sin(Math.PI*step(p,.75,.79));
            pickUp(null,path);
          }
        }
        if (p<.79) return;
        const scan = THREE.MathUtils.clamp((p-.79)*13,0,2.5);
        const i = Math.min(Math.floor(scan),sites.length-1);
        const next = sites[Math.min(i+1,sites.length-1)].site;
        const {site,cells} = sites[i];
        path.copy(site.position).lerp(next.position,step(scan-i,.40,1));
        root.worldToLocal(wafer.localToWorld(path));
        rasterAxes[0].move(.06-path.x);
        rasterAxes[1].move(.34-path.z);
        const targetY = node.worldToLocal(site.getWorldPosition(matrixPoint)).y;
        const emitterY = node.worldToLocal(objective.localToWorld(matrixPoint.set(0,-.5,0))).y;
        spot.position.y = targetY;
        illumination.scale.y = emitterY-targetY;
        illumination.position.y = (emitterY+targetY)/2;
        spot.visible = illumination.visible = scan-i<.43;
        if (!spot.visible) return;
        const readings = cells.map(({lower,upper})=>.65*Math.sin((upper.position.x-lower.position.x)*Math.PI*2/pitch));
        for (const [k,bar] of bars.entries()) bar.scale.y = .11*(.55+.42*readings[k]);
        Object.assign(detector.userData,{site:i,readings,pitch,bias});
      },
    };
  },vector(1.7,1.86,5.7));
  return result();
}

function foupLoadPort(node) {
  const {smoothstep:step,lerp} = THREE.MathUtils;
  const dock = group(node,-.32,-.47,0);
  dock.name = 'FOUP docking shuttle';
  guide(node,-.74,-.59,0,1.38);
  box(dock,'frame',-.71,0,0,1.28,.115,1.09);
  for (const [x,z] of [[-.25,0],[-.94,-.33],[-.94,.33]]) {
    disc(dock,'steel',x,.075,z,.089,.051);
    disc(dock,'warm',x,.103,z,.063,.021);
  }
  const pod = group(dock,0,.47,0);
  pod.name = 'Sectioned FOUP carrier';
  box(pod,'green',-.61,-.367,0,1.16,.068,1.08);
  box(pod,'green',-1.17,.125,0,.082,1.04,1.08);
  box(pod,'green',-.61,.126,-.515,1.16,1.04,.084);
  box(pod,'green',-.61,.615,-.16,1.19,.058,.76);
  box(pod,'steel',-.64,.668,-.14,.37,.048,.34);
  for (const z of [-.491,.491]) {
    box(pod,'dark',-.055,.132,z,.106,.996,.089);
    box(pod,'green',-.63,-.295,z,.98,.094,.052);
  }
  const slot = .167;
  const waferDiameter = .862;
  const waferThickness = waferDiameter*.775/300;
  const waferCenter = -.013+waferThickness/2;
  for (const y of [-.242,-.106,.03,slot,.304,.44]) {
    for (const z of [-.389,.389]) box(pod,'dark',-.62,y-.035,z,.93,.044,.102);
    if (y!==slot) disc(pod,'wafer',-.62,y+waferCenter,0,waferDiameter,waferThickness);
  }
  const payload = group(node,-.94,slot,0);
  payload.name = 'Tracked FOUP slot wafer';
  disc(payload,'wafer',0,waferCenter,0,waferDiameter,waferThickness).name = 'Prexa 300 mm silicon wafer';
  box(payload,'chip',-.27,waferCenter+waferThickness/2+.004,.29,.047,.008,.033);

  for (const z of [-.578,.578]) {
    box(node,'frame',.145,.141,z,.18,1.15,.115);
    box(node,'dark',.149,-.86,z,.195,.87,.10);
    disc(node,'steel',.46,-.60,z,.068,1.01);
  }
  box(node,'steel',.145,.712,0,.187,.114,1.24);
  box(node,'frame',.145,-.428,0,.18,.094,1.24);
  box(node,'dark',.46,-1.045,0,.38,.14,1.12);
  const tool = group(node,.095,.132,0);
  tool.name = 'FIMS port door carriage';
  const doorWindow = box(tool,'glass',0,0,0,.082,.928,.91);
  doorWindow.material = materials.glass.clone();
  doorWindow.material.transparent = true;
  doorWindow.material.opacity = .24;
  doorWindow.material.depthWrite = false;
  for (const y of [-.423,.423]) box(tool,'frame',0,y,0,.084,.085,.91);
  for (const z of [-.422,0,.422]) box(tool,'frame',0,0,z,.083,.76,.065);
  box(tool,'dark',.075,-.36,0,.128,.163,.79);
  box(tool,'steel',.16,-.36,0,.17,.092,.545);
  const door = group(node,-.32,.132,0);
  door.name = 'Removable FOUP door';
  box(door,'green',-.03,0,0,.068,.922,.905);
  for (const z of [-.449,.449]) box(door,'dark',.015,0,z,.040,.897,.033);
  for (const y of [-.449,.449]) box(door,'dark',.015,y,0,.040,.033,.89);
  const keys = [], cams = [], bolts = [];
  for (const z of [-.255,.255]) {
    const key = group(tool,-.054,0,z);
    key.name = 'FIMS latch key';
    disc(key,'steel',.007,0,0,.090,.056,'x');
    box(key,'warm',-.033,0,0,.033,.125,.044);
    keys.push(key);
    const cam = group(door,.022,0,z);
    cam.name = 'FOUP door latch cam';
    disc(cam,'warm',0,0,0,.17,.036,'x');
    for (const y of [-.065,.065]) disc(cam,'steel',.022,y,0,.042,.024,'x');
    cams.push(cam);
    for (const sign of [-1,1]) {
      box(door,'frame',.022,sign*.27,z,.061,.08,.102);
      const bolt = group(door,.031,0,z);
      bolt.name = 'FOUP sliding latch bolt';
      box(bolt,'steel',0,sign*.244,0,.052,.404,.042);
      box(bolt,'warm',0,sign*.457,0,.053,.10,.08);
      bolts.push({bolt,sign});
    }
  }
  for (const [y,z] of [[.31,-.32],[-.31,.32]]) disc(tool,'black',-.056,y,z,.104,.045,'x');
  const forkHomeX = 1.08;
  const fork = group(node,forkHomeX,slot-.091,0);
  fork.name = 'Prober wafer transfer fork';
  box(fork,'frame',.47,-.018,0,.26,.11,.34);
  for (const z of [-.218,.218]) {
    box(fork,'steel',.02,-.023,z,.91,.046,.082);
    for (const x of [-.21,.27]) disc(fork,'warm',x,0,z,.041,.013);
  }
  disc(fork,'dark',.64,-.05,0,.235,.17);
  return { fork,payload,run(p) {
    const docked = step(p,.028,.19);
    const unlocked = step(p,.22,.35);
    const retract = step(p,.37,.47);
    const lower = step(p,.49,.64);
    const extend = step(p,.65,.775);
    const raised = step(p,.778,.834);
    const withdraw = step(p,.84,.927);
    dock.position.x = -.32*(1-docked);
    keys.forEach(key=>{key.rotation.x = Math.PI/2*unlocked;});
    cams.forEach(cam=>{cam.rotation.x = Math.PI/2*unlocked;});
    const stroke = .092*(1-Math.cos(Math.PI/2*unlocked));
    bolts.forEach(({bolt,sign})=>{bolt.position.y = -sign*stroke;});
    tool.position.set(.095+.34*retract,.132-1.11*lower,0);
    door.position.set(dock.position.x+.34*retract,tool.position.y,0);
    fork.position.set(lerp(forkHomeX,-.62,extend-withdraw),slot-.091+.139*raised,0);
    payload.position.set(p<.778 ? -.62+dock.position.x : fork.position.x,
      Math.max(slot,fork.position.y+.0195),0);
  }};
}

function probeCamGeometry(radius,travel,turn) {
  const slot = [];
  const width = .035;
  const plateRadius = .164;
  const slope = -travel/turn;
  for (let i=0;i<=30;i++) {
    const a = turn*i/30;
    const r = radius-travel*i/30;
    const center = new THREE.Vector2(-r*Math.sin(a),-r*Math.cos(a));
    const nx = slope*Math.cos(a)-r*Math.sin(a);
    const ny = -slope*Math.sin(a)-r*Math.cos(a);
    const normal = new THREE.Vector2(nx,ny).normalize().multiplyScalar(width);
    slot.push([center.clone().add(normal),center.clone().sub(normal)]);
  }
  function clip(edge) {
    const inside = edge.findIndex(vertex=>vertex.length()<=plateRadius);
    const a = edge[inside-1];
    const b = edge[inside];
    const point = a.clone();
    let lower = 0, upper = 1;
    for (let i=0;i<20;i++) {
      const mid = (lower+upper)/2;
      if (point.lerpVectors(a,b,mid).length()>plateRadius) lower = mid;
      else upper = mid;
    }
    return [point.lerpVectors(a,b,(lower+upper)/2),...edge.slice(inside)];
  }
  const leftEdge = clip(slot.map(pair=>pair[0]));
  const rightEdge = clip(slot.map(pair=>pair[1]));
  const first = Math.atan2(rightEdge[0].y,rightEdge[0].x);
  const last = Math.atan2(leftEdge[0].y,leftEdge[0].x)+Math.PI*2;
  const perimeter = Array.from({length:59},(_,i)=>{
    const a = THREE.MathUtils.lerp(first,last,i/58);
    return new THREE.Vector2(plateRadius*Math.cos(a),plateRadius*Math.sin(a));
  });
  const [left,right] = slot.at(-1);
  const end = left.clone().lerp(right,.5);
  const perpendicular = left.clone().sub(end);
  const tangent = new THREE.Vector2(perpendicular.y,-perpendicular.x);
  const roundEnd = Array.from({length:8},(_,i)=>{
    const a = (i+1)*Math.PI/9;
    return end.clone().addScaledVector(perpendicular,Math.cos(a)).addScaledVector(tangent,Math.sin(a));
  });
  const opening = [...perimeter,...leftEdge.slice(1),...roundEnd,...rightEdge.reverse().slice(0,-1)];
  return new THREE.ExtrudeGeometry(new THREE.Shape(opening),{depth:.043,bevelEnabled:false});
}

function testHeadDock(node,pogoSites,padTop,tipAtWafer,parkProbes,cardGap,inspect) {
  node.name = 'Prober ATE docking assembly';
  const step = THREE.MathUtils.smoothstep;
  const padPlane = node.worldToLocal(padTop.localToWorld(vector(0,.5,0))).y;
  const dolly = group(node);
  dolly.name = 'Movable wafer test head';
  box(dolly,'frame',0,.432,-.075,1.66,.10,1.02);
  box(dolly,'dark',0,.21,-.42,1.59,.36,.16);
  for (const x of [-.76,.76]) box(dolly,'frame',x,.20,0,.12,.40,.91);
  const electronics = group(dolly);
  electronics.name = 'Pin electronics and load board';
  box(electronics,'circuit',0,-.024,0,1.35,.067,.85);
  for (let i=0;i<6;i++) {
    const x = -.535+i*.214;
    box(electronics,'circuit',x,.147,-.075,.074,.276,.62);
    for (const z of [-.24,-.075,.094]) box(electronics,'black',x+.042,.174,z,.033,.123,.109);
    box(electronics,'steel',x,.274,.199,.092,.042,.141);
  }
  const tower = group(dolly);
  tower.name = 'Spring contact tower';
  box(tower,'dark',0,-.127,0,1.05,.091,.69);
  const cardFoot = .044;
  const freeTip = padPlane+.013-cardFoot;
  const contacts = [];
  const springs = [];
  const coil = new THREE.CatmullRomCurve3(Array.from({length:37},(_,i)=>{
    const a = i*Math.PI/3;
    return vector(Math.cos(a)*.019,-.161*i/36,Math.sin(a)*.019);
  }));
  const spiral = new THREE.TubeGeometry(coil,48,.0036,5,false);
  for (const [index,[x,z]] of pogoSites.entries()) {
    disc(tower,'steel',x,-.209,z,.054,.081);
    if (z > .1) {
      const spring = new THREE.Mesh(spiral,materials.copper);
      spring.position.set(x,-.247,z);
      spring.name = 'Docking witness spring';
      tower.add(spring);
      springs.push(spring);
    } else {
      disc(tower,'frame',x,-.308,z,.049,.157);
    }
    const tip = group(tower,x,freeTip,z);
    tip.name = 'Docking contact '+index;
    disc(tip,'warm',0,.062,0,.030,.13);
    sphere(tip,'warm',0,0,0,.026);
    contacts.push(tip);
  }

  const radius = .202, draw = .112, turn = 1.17;
  const followerY = -.436;
  const camSolid = probeCamGeometry(radius,draw,turn);
  const cams = [];
  for (const side of [-1,1]) {
    const x = side*.740;
    const rail = group(node,x,-.489,0);
    rail.name = 'Fixed tester docking bar';
    const form = new THREE.Shape().moveTo(-.117,-.409).lineTo(.117,-.409)
      .lineTo(.117,.409).lineTo(-.117,.409).closePath();
    for (const z of [-.23,.23]) {
      form.holes.push(new THREE.Path().absarc(0,-z,.050,0,Math.PI*2,true));
      disc(dolly,'steel',x,-.441,z,.079,.267);
      disc(dolly,'frame',x,-.290,z,.121,.071);
    }
    const bar = new THREE.Mesh(new THREE.ExtrudeGeometry(form,{depth:.103,bevelEnabled:false,curveSegments:12}),materials.frame);
    bar.rotation.x = -Math.PI/2;
    bar.name = 'Bored tester docking bar';
    rail.add(bar);
    box(rail,'dark',side*.067,-.082,-.24,.19,.155,.22);
    const pedestal = group(node,side*.923,followerY,.275);
    pedestal.name = 'Stationary cam follower '+side;
    disc(pedestal,'steel',0,0,0,.054,.082,'x');
    box(node,'frame',side*.84,-.420,.28,.14,.119,.108);
    const cam = group(dolly,side*.923,followerY+radius-draw,.275);
    cam.name = 'Rotary docking cam '+side;
    cams.push(cam);
    const profile = new THREE.Mesh(camSolid,materials.warm);
    profile.name = 'Cam slotted plate';
    profile.rotation.y = Math.PI/2;
    profile.position.x = -.0215;
    cam.add(profile);
    disc(cam,'steel',0,0,0,.070,.073,'x');
    box(dolly,'dark',side*.96,-.096,.27,.15,.19,.18);
    box(dolly,'frame',side*1.006,-.238,.275,.068,.241,.141);
    disc(dolly,'steel',side*.975,followerY+radius-draw,.275,.103,.090,'x');
  }

  const dot = sphere(node,'pulse',0,0,0,.055);
  dot.name = 'Docked probe test signal';
  const signalX = pogoSites[7][0], signalZ = pogoSites[7][1];
  const route = [vector(signalX,.079,signalZ),vector(signalX,-.127,signalZ),
    vector(signalX,padPlane,signalZ),vector(.046,-.76,0),vector(0,0,0)];
  let operating = false, mounted = 1;
  return {
    mount(p,selected,mode) {
      operating = selected && mode === 'run';
      mounted = p;
      inspect(selected && mode !== 'shell');
    },
    run(p) {
      const approach = step(p,.03,.24)-step(p,.88,.985);
      const lock = operating ? step(p,.24,.445)-step(p,.746,.88) : 1;
      const clearance = operating ? .34*(1-approach) : .48*(1-mounted)+cardGap();
      dolly.position.y = clearance+draw*(1-lock);
      electronics.position.y = .080*(1-mounted);
      tower.position.y = -.12*(1-mounted);
      for (const cam of cams) cam.rotation.x = turn*lock;
      const compression = Math.max(0,cardFoot-dolly.position.y);
      for (const tip of contacts) tip.position.y = freeTip+compression;
      for (const spring of springs) spring.scale.y = 1-compression/.161;
      if (operating) parkProbes(p);
      dot.visible = operating && p > .582 && p < .674;
      if (dot.visible) {
        node.worldToLocal(tipAtWafer(route.at(-1)));
        const transit = (p-.582)/.092;
        dot.material = transit < .5 ? materials.pulse : materials.read;
        const progress = 1-Math.abs(2*transit-1);
        const i = Math.min(route.length-2,Math.floor(progress*(route.length-1)));
        dot.position.lerpVectors(route[i],route[i+1],progress*(route.length-1)-i);
      } else {
        dot.position.set(0,0,0);
      }
    },
  };
}

function probing() {
  const { root, assembly, result } = unit(6.15, 4.05, 3.68, proberCover, 2.77);
  let xSlide, ySlide, zSlide;
  let flexProbes;
  let cardContact;
  let waferContact;
  let calibrationTip;
  let heightRig;
  let testDie, feedPort;
  const liftScrews = [];
  const liftPitch = .080;
  let settleCooling;
  let cardGap = 0;
  let showingDock = false;
  const xs = [-.138,-.046,.046,.138];
  const zs = [-.108,0,.108];
  const locations = xs.flatMap(x => zs.map(z => [x,z]));
  const tips = [];
  const pogoSites = locations.map(([x,z])=>[x*2.70,z*2.14]);
  const tipY = -.37;
  const padY = .372;
  const firstContact = 1.91 + tipY - .89 - padY;
  const step = THREE.MathUtils.smoothstep;
  const zContact = p =>
    .19 + (firstContact-.19) * (step(p,.18,.43)-step(p,.81,.98))
      + .055 * (step(p,.47,.62)-step(p,.66,.81));
  cabinet(root, 2.24, .96, -.61, .96, 1.13, 1.06, 'green');
  cabinet(root, -2.18, .91, -.57, .97, 1.03, .71, 'frame');
  box(root,'frame',.23,1.66,-.81,2.28,.13,.26);
  box(root,'dark',.25,1.17,-.83,1.81,.91,.18);
  for (const x of [-.81,1.28]) {
    box(root,'frame',x,1.37,-.63,.16,1.93,.19);
    fasten(root,x,.49,-.63,.26,.41);
  }
  assembly('对位滑台与 Z 轴吸盘', '两层正交导轨各有固定标尺和随动读头。滑台先对准芯粒，随后从三个支点抬升温控吸盘。', [.23,.89,.43], [.23,.21,1.03], node => {
    node.name = 'Prober positioning table assembly';
    box(node,'dark',0,-.34,0,2.57,.18,1.62);
    guide(node,0,-.18,0,2.32);
    xSlide = group(node);
    xSlide.name = 'Probe X carriage';
    box(xSlide,'steel',0,-.025,0,1.14,.20,1.10);
    guide(xSlide,0,.10,0,.93,true);
    ySlide = group(xSlide);
    ySlide.name = 'Probe Y carriage';
    box(ySlide,'frame',0,.07,.015,1.52,.062,1.56);
    // Tokyo Electron's inspection-stage drawing places encoders on the two guide axes.
    for (const [axis,base,slide,x,y,z,length,cross] of [
      ['X',node,xSlide,0,-.121,-.46,2.14,false],
      ['Y',xSlide,ySlide,.45,.126,0,.92,true],
    ]) {
      const scale = group(base,x,y,z);
      scale.name = `Probe ${axis} fixed linear scale`;
      if (cross) scale.rotation.y = -Math.PI/2;
      encoderScale(scale,0,0,0,length);
      box(slide,'steel',x,y+.029,z,.112,.026,.085).name = `Probe ${axis} travelling encoder head`;
    }
    zSlide = group(ySlide,0,.19,0);
    zSlide.name = 'Probe wafer Z carriage';
    // TEL US6501289 figures 1–3 show an outboard three-shaft lift around the chuck.
    const shape = new THREE.Shape().moveTo(-.66,.43).lineTo(.66,.43)
      .lineTo(.104,-.68).lineTo(-.104,-.68).closePath();
    shape.holes.push(new THREE.Path().absarc(0,0,.246,0,2*Math.PI,true));
    const triangle = new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.048,bevelEnabled:false}),materials.frame);
    triangle.name = 'Probe three-point lift plate';
    triangle.rotation.x = -Math.PI/2;
    triangle.position.y = .104;
    zSlide.add(triangle);
    const winding = Array.from({length:49},(_,i)=>{
      const angle=i*Math.PI/8;
      return vector(.022*Math.cos(angle),liftPitch*i/16,.022*Math.sin(angle));
    });
    const thread = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(winding),48,.005,5,false);
    const sleeve = new THREE.Shape().absarc(0,0,.064,0,Math.PI*2);
    sleeve.holes.push(new THREE.Path().absarc(0,0,.036,0,Math.PI*2,true));
    const sleeveGeometry = new THREE.ExtrudeGeometry(sleeve,{depth:.108,bevelEnabled:false,curveSegments:18});
    for (const [index,[x,z]] of [[-.53,-.318],[.53,-.318],[0,.53]].entries()) {
      const shaft = disc(zSlide,'steel',x,.01,z,.068,.188);
      shaft.name = 'Probe support shaft '+index;
      disc(zSlide,'warm',x,.117,z,.109,.025).name = 'Probe point load washer '+index;
      const guide = new THREE.Mesh(sleeveGeometry,materials.dark);
      guide.name = 'Probe support shaft guide '+index;
      guide.position.set(x,.18,z);
      guide.rotation.x = -Math.PI/2;
      ySlide.add(guide);
      const offsetX=x===0?.121:Math.sign(x)*.116;
      const screw = group(ySlide,x+offsetX,.154,z);
      screw.name = 'Probe rotating lift screw '+index;
      disc(screw,'steel',0,.12,0,.035,.24);
      screw.add(new THREE.Mesh(thread,materials.copper));
      liftScrews.push(screw);
      disc(ySlide,'dark',x+offsetX,.122,z,.124,.069);
      disc(zSlide,'frame',x+offsetX,.035,z,.083,.052).name = 'Probe travelling lift nut '+index;
      box(zSlide,'steel',x+offsetX/2,.036,z,.164,.048,.058);
      box(ySlide,'dark',x,.205,z-.089,.044,.20,.018);
      box(zSlide,'green',x,.026,z-.089,.042,.048,.022).name = 'Probe lift readhead '+index;
    }
    disc(zSlide,'frame',0,.09,0,.48,.22);
    disc(zSlide,'dark',0,.24,0,.73,.09);
    disc(zSlide,'steel',0,.298,0,.84,.026).name = 'Prober ceramic chuck';
    disc(zSlide,'copper',0,.185,0,.69,.040);
    // Representative routing of TEL's separate supply and return, JP2007180412A.
    const cooling = [-1,1].map(side=>{
      const color = side<0?'glass':'copper';
      line(zSlide,color,[[side*.25,.19,.19],[side*.32,.18,.25],[side*.34,.065,.34]],.046);
      const coupler = disc(zSlide,'steel',side*.34,.065,.34,.097,.052,'z');
      coupler.name = 'Probe moving coolant fitting '+side;
      const start = vector(0,0,0);
      const end = vector(side*.27,-.138,.98);
      const endFitting = disc(node,'steel',end.x,end.y,end.z+.026,.095,.052,'z');
      endFitting.name = 'Probe fixed coolant fitting '+side;
      box(node,'frame',end.x,end.y,.958,.155,.128,.111);
      const bends = [vector(0,0,0),vector(0,0,0),vector(0,0,0)];
      const segments = Array.from({length:4},()=>span(node,color,[0,0,0],[0,1,0],.038));
      segments[0].name = 'Probe coolant hose inlet '+side;
      segments[3].name = 'Probe coolant hose outlet '+side;
      return {coupler,start,end,bends,segments};
    });
    const tangent = vector(0,0,0), up = vector(0,1,0);
    settleCooling = () => {
      for (const {coupler,start,end,bends,segments} of cooling) {
        node.worldToLocal(coupler.localToWorld(start.set(0,.5,0)));
        bends[0].copy(start).z += .115;
        bends[1].set(start.x,.114,Math.max(.86,bends[0].z+.065));
        bends[2].set(end.x,.004,1.052);
        const route = [start,...bends,end];
        for (const [i,segment] of segments.entries()) {
          tangent.subVectors(route[i+1],route[i]);
          segment.position.copy(route[i]).lerp(route[i+1],.5);
          segment.scale.y = tangent.length();
          segment.quaternion.setFromUnitVectors(up,tangent.normalize());
        }
      }
    };
    testDie = group(zSlide);
    const die = box(testDie,'circuit',0,.358,0,.37,.018,.32);
    die.name = 'Aligned probe die';
    for (const [index,[x,z]] of locations.entries()) {
      const pad = box(testDie,'warm',x,padY-.004,z,.049,.008,.052);
      pad.name = 'Aligned wafer contact pad';
      if (index === 7) waferContact = pad;
    }
    return { run(p) {
      xSlide.position.x = -.27*(step(p,.008,.055)-step(p,.09,.144));
      ySlide.position.z = .23*(step(p,.045,.10)-step(p,.10,.175));
      zSlide.position.y = zContact(p);
      flexProbes?.(zSlide.position.y);
    }};
  });
  assembly('竖直探针卡与双导板', '吸盘先抬升到针尖刚接触焊盘，再继续微抬。导板固定，针身在两板之间弯曲，针尖始终贴住焊盘。', [.23,1.91,.43], [0,.61,1.06], node => {
    node.name = 'Prober guided probe card assembly';
    const holder = group(node);
    box(holder,'circuit',0,.245,0,1.06,.035,.60);
    for (const [i,[x,z]] of pogoSites.entries()) {
      const contactPad = box(holder,'warm',x,.260,z,.087,.020,.088);
      contactPad.name = 'Probe card docking pad '+i;
      if (i === 7) cardContact = contactPad;
    }
    box(holder,'dark',0,.18,0,1.08,.12,.98);
    disc(holder,'steel',0,.07,0,.94,.16);
    disc(holder,'circuit',0,-.046,0,.76,.078);
    for (const x of [-.44,.44]) for (const z of [-.37,.37]) {
      disc(holder,'steel',x,.20,z,.105,.17);
      disc(holder,'dark',x,.28,z,.145,.055);
    }
    function guidePlate(y, offset, name) {
      const plate = new THREE.Shape().moveTo(-.264,-.20).lineTo(.264,-.20)
        .lineTo(.264,.20).lineTo(-.264,.20).lineTo(-.264,-.20);
      for (const [x,z] of locations) plate.holes.push(new THREE.Path().absarc(x+offset,-z,.017,0,Math.PI*2,true));
      const model = new THREE.Mesh(new THREE.ExtrudeGeometry(plate,{depth:.027,bevelEnabled:false,curveSegments:5}),materials.steel);
      model.rotation.x = -Math.PI/2;
      model.position.y = y;
      model.name = name;
      holder.add(model);
    }
    guidePlate(-.129,.008,'Upper probe guide plate');
    guidePlate(-.276,0,'Lower probe guide plate');
    for (const x of [-.219,.219]) for (const z of [-.16,.16]) disc(holder,'dark',x,-.192,z,.057,.164);
    const probes = locations.map(([x,z],index) => {
      disc(holder,'copper',x+.008,-.093,z,.016,.038);
      const tip = sphere(holder,'steel',x,tipY+.009,z,.018);
      tip.name = 'Vertical probe tip '+index;
      tip.userData.heightError = 0;
      tips[index] = tip;
      if (index === 7) calibrationTip = tip;
      const segments = Array.from({length:4},(_,i) => {
        const segment = disc(holder,'copper',x,-.17,z,.017,.1);
        if (i===1) segment.name = 'Probe flex segment '+index;
        return segment;
      });
      return {x,z,tip,segments};
    });
    const contact = box(holder,'read',.33,-.031,.21,.067,.031,.065);
    const from = vector(0,0,0);
    const to = vector(0,0,0);
    const axis = vector(0,1,0);
    flexProbes = height => {
      const overdrive = Math.max(0,height-firstContact);
      const bow = .010 + .66*overdrive;
      for (const {x,z,tip,segments} of probes) {
        tip.position.y = tipY+.009+overdrive+tip.userData.heightError;
        from.set(x+.008,-.111,z);
        for (const [i,segment] of segments.entries()) {
          if (i<3) {
            const fraction = (i+1)/3;
            to.set(x+.008*(1-fraction)+bow*Math.sin(Math.PI*fraction),-.111-.146*fraction,z);
          } else {
            to.set(x,tip.position.y,z);
          }
          segment.position.copy(from).lerp(to,.5);
          from.sub(to);
          segment.scale.y = from.length()+.004;
          segment.quaternion.setFromUnitVectors(axis,from.normalize());
          from.copy(to);
        }
      }
      contact.visible = height >= firstContact;
    };
    return {
      mount(p) {
        holder.position.y = .30*(1-p);
        cardGap = .42*(1-p);
      },
      run(p) {
        zSlide.position.y = zContact(p);
        flexProbes(zSlide.position.y);
      },
    };
  }, vector(1.01,.16,2.71),[.23,1.57,.52]);
  assembly('测试头对接与弹簧触点', '导向销先入孔，旋转凸轮拉紧测试头。弹簧触点接上探针卡，晶圆抬升接触后才发出测试信号。', [.23,2.61,.43], [.08,.19,.28],
    node=>testHeadDock(node,pogoSites,cardContact,out=>waferContact.localToWorld(out.set(0,.5,0)),p=>{
      const approach = step(p,.447,.554)-step(p,.683,.744);
      const overdrive = .037*(step(p,.554,.581)-step(p,.676,.683));
      zSlide.position.y = .19+(firstContact-.19)*approach+overdrive;
      flexProbes(zSlide.position.y);
    },()=>cardGap,selected=>{showingDock=selected;}),vector(1.16,.98,4.95),[.23,2.40,.54]);
  assembly('晶圆盒开门与取片', '双钥匙打开盒门。载门板后退再下沉，托叉从货位取片，并把同一片晶圆放到探针吸盘。',
    [-1.57,1.82,.98],[-.42,.24,1.01],node=>{
      const port = feedPort = foupLoadPort(node);
      const {fork,payload} = port;
      const pickup = vector(1.08,.215,0);
      const target = vector(0,0,0);
      let inspectingPort = false;
      const parkWafer = () => {
        zSlide.add(payload);
        payload.position.set(0,.324,0);
      };
      return {mount(_,selected){
        inspectingPort = selected;
        fork.visible = !showingDock;
        (selected ? node : zSlide).add(payload);
      },run(p) {
        port.run(p);
        if (!inspectingPort) {
          parkWafer();
          return;
        }
        if (p < .927) return;
        node.worldToLocal(zSlide.localToWorld(target.set(0,.324,0)));
        const travel = step(p,.927,.962);
        fork.position.set(THREE.MathUtils.lerp(pickup.x,target.x,travel),
          pickup.y+(target.y-.0195-pickup.y)*step(p,.961,.978),THREE.MathUtils.lerp(pickup.z,target.z,travel));
        if (p < .978) payload.position.copy(fork.position).add(vector(0,.0195,0));
        else {
          parkWafer();
          const back = step(p,.984,1);
          fork.position.x -= .37*back;
          fork.position.y -= .075*back;
          fork.position.z += .55*back;
        }
      }};
    },vector(1.91,1.68,5.15),[-.96,1.64,.70]);
  assembly('针尖高度规与上视相机', '先将独立测力台升到参考针尖，再切换上视相机，按测得的针高匹配工作距离并校准平面坐标。', [.23,1.51,.43], [0,0,.38], () => {
    const fixture = group(zSlide,.58,.12,0);
    fixture.name = 'Prober calibration fixture';
    box(fixture,'frame',-.185,-.042,0,.69,.083,.63);
    box(fixture,'circuit',0,.013,0,.227,.062,.55);
    for (const z of [-.236,.236]) disc(fixture,'steel',0,.041,z,.079,.050);
    const loadCell = group(fixture,0,.072,.17);
    disc(loadCell,'steel',0,.021,0,.20,.083);
    disc(loadCell,'warm',0,.082,0,.147,.049);
    const sensorPlate = disc(loadCell,'mirror',0,.168,0,.127,.024);
    sensorPlate.name = 'Probe height force sensor';
    const contactLamp = box(loadCell,'read',.084,.091,.04,.029,.024,.038);
    heightRig = {fixture,lamp:contactLamp,sensor:sensorPlate};
    const camera = group(fixture,0,0,-.17);
    box(camera,'dark',0,.02,0,.193,.127,.196);
    disc(camera,'steel',0,.071,0,.152,.052);
    const lens = disc(camera,'glass',0,.08,0,.107,.020);
    lens.name = 'Probe upward camera lens';
    const sight = span(camera,'read',[0,.09,0],[0,.252,0],.016);
    const focal = group(camera,0,.252,0);
    focal.name = 'Probe upward camera focal reference';
    for (const side of [-1,1]) box(focal,'warm',side*.051,0,0,.014,.012,.06);
    const point = vector(0,0,0), tip = vector(0,0,0);
    let active;
    return {
      mount(_,selected) {
        fixture.visible = active = selected;
        feedPort.payload.visible = testDie.visible = !selected;
        if (selected) feedPort.fork.visible = false;
      },
      run(p) {
        contactLamp.visible = sight.visible = focal.visible = false;
        if (!active) return;
        const enter = step(p,.02,.22)-step(p,.92,1);
        const change = step(p,.50,.67);
        const measureHeight = step(p,.23,.35)-step(p,.405,.50);
        const focus = step(p,.68,.81)-step(p,.89,.94);
        xSlide.position.x = (.046-.58)*enter;
        ySlide.position.z = (.34*change-.17)*enter;
        zSlide.position.y = .19+(firstContact-.19)*Math.max(measureHeight,focus);
        calibrationTip.localToWorld(tip.set(0,-.5,0));
        sensorPlate.localToWorld(point.set(0,.5,0));
        contactLamp.visible = measureHeight>.99 && point.distanceTo(tip)<.005;
        sight.visible = focal.visible = focus>.95;
      },
    };
  },vector(1.20,1.63,4.28));
  assembly('多针共面度与测力台扫描', '测力台逐一经过针卡四角，换点时先降下，比较各针尖相对同一块计量面的高度。', [.23,1.51,.43], [0,0,.38], () => {
    const points = [0,2,9,11];
    const {fixture,lamp,sensor} = heightRig;
    const measured = vector(0,0,0), datum = vector(0,0,0);
    let active;
    return {
      mount(_,selected,mode) {
        active = selected && mode==='run';
        if (!active) return;
        fixture.visible = true;
        feedPort.payload.visible = feedPort.fork.visible = testDie.visible = false;
      },
      run(p) {
        if (!active) return;
        const traverse = Math.min(p*5,3.99);
        const i = Math.floor(traverse), sub = traverse-i;
        const [x,z] = locations[points[i]];
        const [px,pz] = i===0 ? [.58,.17] : locations[points[i-1]];
        const move = step(sub,0,.34);
        const up = step(sub,.35,.54)-step(sub,.74,.99);
        xSlide.position.x = THREE.MathUtils.lerp(px,x,move)-.58;
        ySlide.position.z = THREE.MathUtils.lerp(pz,z,move)-.17;
        zSlide.position.y = THREE.MathUtils.lerp(.19,firstContact,up);
        sensor.userData.activeTip = points[i];
        lamp.visible = up>.99 && tips[points[i]].localToWorld(measured.set(0,-.5,0))
          .distanceTo(sensor.localToWorld(datum.set(0,.5,0)))<.007;
      },
    };
  }, vector(1.09,1.54,4.58));
  assembly('四线接触电阻见证片', '给参考载片接入两根供电针和两根测压针，在两个电流档测量接触损耗。读数按模型电路计算。', [.23,1.54,.43], [.15,.31,.20], () => {
    const coupon = group(zSlide);
    coupon.name = 'Prober Kelvin witness coupon';
    coupon.userData = {referenceOhms:.184,leadOhms:.021};
    disc(coupon,'wafer',0,.323,0,.84,.024);
    box(coupon,'circuit',0,.348,0,.44,.019,.35);
    const terminals = [0,2,9,11].map((index,i)=>{
      const [x,z] = locations[index];
      const force = i%2===0;
      const pad = box(coupon,force?'warm':'read',x,padY-.004,z,.049,.008,.052);
      pad.name = `Prober Kelvin landing pad ${index}`;
      pad.userData.oxideOhms = 0;
      line(coupon,force?'copper':'green',[[x,.364,z],[x*.62,.364,z],[x*.62,.364,0]],.014);
      return {index,pad,force};
    });
    box(coupon,'dark',0,.376,0,.175,.023,.098);
    for (const x of [-.078,.078]) box(coupon,'warm',x,.391,0,.014,.012,.081);
    const center = vector(0,0,0), target = vector(0,0,0);
    let active;
    return {
      mount(_,selected,mode) {
        coupon.visible = active = selected && mode==='run';
        if (active) feedPort.payload.visible = feedPort.fork.visible = testDie.visible = false;
      },
      run(p) {
        coupon.userData.current = 0;
        if (!active) return;
        const press = step(p,.20,.53)-step(p,.82,.98);
        zSlide.position.y = THREE.MathUtils.lerp(.19,firstContact+.042,press);
        flexProbes(zSlide.position.y);
        if (p<.55||p>.82) return;
        const r = coupon.userData;
        const current = p<.68?.024:.038;
        let contactOhms = 0;
        for (const {index,pad,force} of terminals) {
          const actual = tips[index].localToWorld(center.set(0,-.5,0));
          const landing = pad.localToWorld(target.set(0,.5,0));
          const gap = actual.distanceTo(landing);
          if (gap>.025) return;
          if (force) contactOhms += .007+pad.userData.oxideOhms+gap*3.5;
        }
        Object.assign(r,{current,senseVolts:current*r.referenceOhms,
          sourceVolts:current*(r.referenceOhms+r.leadOhms+contactOhms)});
      },
    };
  },vector(.76,1.09,4.34));
  assembly('独立测温片与恒温核验', '在温控吸盘落座见证片，分别比较中心和周边的电阻式温度传感器。恒温段取两个时刻，读数为模拟热响应。', [.23,1.51,.43], [0,.25,.34], () => {
    const wafer = group(zSlide,0,.324,0);
    wafer.name = 'Prober thermal witness wafer';
    disc(wafer,'copper',0,0,0,.86,.026);
    const setpoint = 46;
    const thermistors = [[0,0],[-.25,0],[.25,0],[0,-.25],[0,.25]].map(([x,z],i)=>{
      const probe = box(wafer,'read',x,.024,z,.062,.020,.062);
      probe.name = `Prober witness temperature sensor ${i}`;
      probe.material = probe.material.clone();
      probe.userData.sensorBias = 0;
      line(wafer,'steel',[[x,.016,z],[x,.019,.32],[.20,.024,.36]],.012);
      return probe;
    });
    const puck = box(wafer,'circuit',.20,.034,.35,.095,.035,.079);
    puck.name = 'Prober thermal witness logger';
    puck.userData.setpoint = setpoint;
    const chuck = zSlide.getObjectByName('Prober ceramic chuck');
    const point = vector(0,0,0), face = vector(0,0,0);
    let active;
    return {
      mount(_,selected,mode) {
        wafer.visible = active = selected && mode==='run';
        if (active) feedPort.payload.visible = feedPort.fork.visible = testDie.visible = false;
      },
      run(p) {
        if (!active) return;
        wafer.position.y = .324+.14*(1-step(p,.09,.30));
        const warming = 1-Math.exp(-8*step(p,.30,.82));
        const separation = wafer.getWorldPosition(point).distanceTo(chuck.localToWorld(face.set(0,.5,0)))-.013;
        const coupled = Math.max(0,1-8*Math.abs(separation));
        for (const probe of thermistors) {
          const radial = Math.hypot(probe.position.x,probe.position.z);
          probe.userData.temperature = 23+(setpoint-23)*warming*coupled-.9*radial+probe.userData.sensorBias;
          probe.material.color.set(0x96cbd5).lerp(materials.laser.color,warming*coupled);
        }
      },
    };
  },vector(.91,1.78,4.92));
  return result(() => {
    const turns = (zSlide.position.y-.19)*2*Math.PI/liftPitch;
    for (const screw of liftScrews) screw.rotation.y = turns;
    settleCooling();
  });
}

export function buildCutaway(id) {
  const models = { 'LI-03': lithography, 'IN-05': metrology, 'TE-06': probing };
  if (!models[id]) throw new RangeError('Unknown optics cutaway: ' + id);
  return models[id]();
}
