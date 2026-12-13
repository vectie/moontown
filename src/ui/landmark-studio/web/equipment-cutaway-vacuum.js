import * as THREE from 'three';

// Functional assembly studies based on Lam VECTOR/Kiyo and Axcelis Purion H.
// Cabinet measurements are study proportions. See the equipment reference catalog.
const tau = 2 * Math.PI;
const palette = {
  shell: 0xe4e6da, glass: 0x8fb8bb, enamel: 0x739293, frame: 0x3e5459,
  rail: 0x769397, metal: 0xadbcc2, edge: 0x657e87, rubber: 0x303c4b,
  ceramic: 0xe5d9bd, wafer: 0x8eadce, copper: 0xce8251, orange: 0xc97548,
  olive: 0x8a9b7e, teal: 0x568e93, lavender: 0x9696be, brass: 0xd8b468,
  blue: 0x4999d0, lime: 0x78dbb5, purple: 0xb447d1,
};
const paint = Object.fromEntries(Object.entries(palette).map(([key, color]) => [
  key, new THREE.MeshStandardMaterial({ color, roughness: .63, metalness: key === 'metal' ? .33 : .14 }),
]));
const geometry = {
  box: new THREE.BoxGeometry(),
  drum: new THREE.CylinderGeometry(.5, .5, 1, 40),
  pin: new THREE.CylinderGeometry(.5, .5, 1, 8),
  dot: new THREE.SphereGeometry(.5, 8, 6),
};
const horizontal = new THREE.Vector3(1, 0, 0);
const up = new THREE.Vector3(0, 1, 0);
const point = (x, y, z) => new THREE.Vector3(x, y, z);
const ease = t => THREE.MathUtils.smoothstep(t, 0, 1);
const wave = t => Math.sin(Math.PI * t) ** 2;
const step = (t, start, finish) => THREE.MathUtils.smoothstep(t, start, finish);
const live = (mode, phase) => mode === 'run' ? phase : 0;
const apart = (mode, phase) => mode === 'assemble' ? 1 - ease(phase) : 0;
const focus = (name, detail, x, y, z) => ({ name, detail, target: point(x, y, z) });

function group(parent, name, x = 0, y = 0, z = 0) {
  const node = new THREE.Group();
  node.name = name;
  node.position.set(x, y, z);
  parent?.add(node);
  return node;
}

function mesh(parent, shape, color, x, y, z, w, h, d) {
  const node = new THREE.Mesh(geometry[shape], typeof color === 'string' ? paint[color] : color);
  node.position.set(x, y, z);
  node.scale.set(w, h, d);
  parent.add(node);
  return node;
}

function box(parent, color, x, y, z, w, h, d) {
  return mesh(parent, 'box', color, x, y, z, w, h, d);
}

function bore(shape, x, z, radius) {
  shape.holes.push(new THREE.Path().absarc(x,-z,radius,0,tau,true));
}

function rectangle(left, right, halfDepth) {
  return new THREE.Shape().moveTo(left,-halfDepth).lineTo(right,-halfDepth)
    .lineTo(right,halfDepth).lineTo(left,halfDepth).closePath();
}

function circularProfile(radius) {
  return new THREE.Shape().absarc(0,0,radius,0,tau);
}

function extrude(shape, depth, curveSegments=12) {
  return new THREE.ExtrudeGeometry(shape,{depth,curveSegments,bevelEnabled:false});
}

function horizontalPlate(parent, name, color, shape, y, depth, segments) {
  const plate = new THREE.Mesh(extrude(shape,depth,segments),paint[color]);
  plate.name = name;
  plate.rotation.x = -Math.PI/2;
  plate.position.y = y;
  parent.add(plate);
  return plate;
}

function disk(parent, color, x, y, z, diameter, thickness, axis = 'y', shape = 'drum') {
  const item = mesh(parent, shape, color, x, y, z, diameter, thickness, diameter);
  if (axis === 'x') item.rotation.z = Math.PI / 2;
  if (axis === 'z') item.rotation.x = Math.PI / 2;
  return item;
}

function tube(parent, color, path, radius = .045) {
  const curve = new THREE.CatmullRomCurve3(path.map(coords => point(...coords)));
  const item = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(8, path.length * 5), radius, 8), paint[color]);
  parent.add(item);
  return curve;
}

function arc(parent, color, x, y, z, radius, depth, start = 0, length = tau, wall = .085) {
  const core = new THREE.CylinderGeometry(radius, radius, depth, 48, 1, true, start, length);
  const outer = new THREE.CylinderGeometry(radius + wall, radius + wall, depth, 48, 1, true, start, length);
  const material = paint[color].clone();
  material.side = THREE.DoubleSide;
  for (const surface of [core, outer]) {
    const node = new THREE.Mesh(surface, material);
    node.position.set(x, y, z);
    parent.add(node);
  }
  const rim = new THREE.Mesh(new THREE.RingGeometry(radius, radius + wall, 48, 1, start - Math.PI / 2, length), material);
  rim.rotation.x = -Math.PI / 2;
  rim.position.set(x, y + depth / 2, z);
  parent.add(rim);
  return rim;
}

function beamFlange(parent, x, diameter, boreRatio = .59) {
  const radius = diameter / 2;
  const face = new THREE.RingGeometry(radius * boreRatio, radius, 28);
  for (const side of [-1, 1]) {
    const rim = new THREE.Mesh(face, paint.edge);
    rim.rotation.y = Math.PI * side / 2;
    rim.position.x = x + side * .059;
    parent.add(rim);
  }
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, .118, 28, 1, true), paint.edge);
  wall.rotation.z = Math.PI / 2;
  wall.position.x = x;
  parent.add(wall);
  flange(parent, x, 0, 0, diameter, 'x', 'metal', false);
}

function flange(parent, x, y, z, diameter, axis = 'y', color = 'metal', withFace = true) {
  if (withFace) {
    disk(parent, color, x, y, z, diameter, .095, axis);
    disk(parent, 'rubber', x, axis === 'y' ? y + .06 : y, z, diameter * .83, .04, axis);
  }
  for (let i = 0; i < 12; i++) {
    const a = tau * i / 12;
    const u = Math.sin(a) * diameter * .445;
    const v = Math.cos(a) * diameter * .445;
    const dx = axis === 'x' ? .059 : u;
    const dy = axis === 'y' ? .059 : v;
    const dz = axis === 'z' ? .059 : axis === 'x' ? u : v;
    disk(parent, 'edge', x + dx, y + dy, z + dz, .065, .046, axis, 'pin');
  }
}

function mounts(parent, xs, zs, y) {
  for (const x of xs) for (const z of zs) disk(parent, 'metal', x, y, z, .088, .045, 'y', 'pin');
}

function cabinet(parent, x, y, z, w, h, d, indicator = 'teal') {
  box(parent, 'frame', x, y, z, w, h, d);
  box(parent, 'enamel', x, y, z + d / 2 + .02, w - .085, h - .10, .055);
  box(parent, 'rubber', x - w * .15, y + h * .21, z + d / 2 + .055, w * .52, h * .20, .033);
  box(parent, indicator, x - w * .15, y + h * .21, z + d / 2 + .081, w * .41, h * .11, .025);
  for (let index = 0; index < 7; index++) {
    box(parent, 'edge', x - w * .26 + index * w * .085, y - h * .19, z + d / 2 + .063, w * .045, h * .20, .029);
  }
  for (const v of [-1, 1]) box(parent, 'metal', x + v * w * .39, y, z + d / 2 + .091, .058, h * .24, .062);
}

function base(parent, width, depth) {
  box(parent, 'frame', 0, .26, 0, width, .26, depth);
  box(parent, 'rail', 0, .41, 0, width - .09, .078, depth - .09);
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    disk(parent, 'rubber', x * (width / 2 - .25), .10, z * (depth / 2 - .22), .46, .17);
    disk(parent, 'metal', x * (width / 2 - .25), .19, z * (depth / 2 - .22), .25, .042);
  }
  for (const z of [-1, 1]) box(parent, 'teal', 0, .295, z * depth / 2, width * .93, .12, .036);
}

function loadPort(bank, z, width, tone) {
  const port = group(bank, 'FOUP load port', 0, 0, z);
  box(port, 'frame', .04, 1.34, 0, .115, 1.42, width);
  box(port, 'metal', .18, 1.39, 0, .38, .05, width+.055);
  box(port, 'shell', .09, .87, 0, .14, .70, width*.90);
  box(port, 'rubber', .11, 1.81, 0, .038, .59, width*.90);
  box(port, 'edge', .16, 1.73, 0, .065, .58, width*.77);
  box(port, tone, .30, 1.68, 0, .25, .46, width*.61);
  box(port, 'rubber', .44, 1.67, 0, .035, .37, width*.49);
  for (const side of [-1,1]) {
    for (const y of [1.51,1.63,1.75,1.87]) {
      box(port, 'edge', .31, y, side*width*.31, .225, .027, .027);
    }
    disk(port, 'metal', .164, 1.42, side*width*.393, .055, .029, 'y', 'pin');
  }
  box(port, 'frame', .33, 1.944, 0, .147, .05, width*.21);
  box(port, 'lime', .117, 2.065, width*.31, .022, .026, .073);
}

// The Lam PECVD photograph shows a white three-port EFEM with darker
// process cabinets and upper utility elbows. This closes the modeled QSM.
function depositionCover(parent) {
  const shell = group(parent, 'VECTOR QSM enclosure and EFEM');
  shell.userData.inspectionDirection = [-1,.25,.75];
  const bank = group(shell, 'Front-end handling module', -3.52, 0, 0);
  bank.rotation.y = Math.PI;
  box(bank, 'shell', -.16, 1.87, 0, .27, 2.69, 3.92);
  box(bank, 'shell', -.45, 3.23, 0, 1.14, .145, 3.99);
  for (const z of [-1.80,1.80]) {
    box(bank, 'shell', -.42, 1.88, z, .94, 2.70, .31);
    box(bank, 'orange', .00, 1.89, z, .032, .79, .15);
  }
  for (const z of [-1.06,0,1.06]) loadPort(bank,z,.91,'orange');
  const qsm = group(shell, 'Quad-station process service panels', .51);
  box(qsm, 'edge', 0, 3.03, 0, 5.64, .15, 4.38);
  box(qsm, 'frame', 0, 1.78, -2.16, 5.61, 2.53, .12);
  box(qsm, 'frame', 2.78, 1.78, 0, .12, 2.53, 4.34);
  for (const z of [-2.11,2.11]) box(qsm,'shell',-3.18,1.777,z,.81,2.50,.13);
  for (const [x,width] of [[-1.82,1.73],[-.01,1.8],[1.82,1.74]]) {
    box(qsm, 'frame', x, 1.80, 2.117, width, 2.46, .12);
    box(qsm, 'metal', x, 2.56, 2.21, width*.79, .47, .052);
    box(qsm, 'edge', x, .875, 2.213, width*.71, .45, .057);
    box(qsm, 'rubber', x+width*.34, 1.72, 2.243, .078, .31, .076);
    for (let slot=0;slot<5;slot++) box(qsm,'frame',x,.744+slot*.065,2.246,width*.58,.018,.027);
  }
  for (const x of [-1.19,1.22]) {
    box(qsm, 'frame', x, 3.23, -.66, 1.17, .32, .73);
    for (const z of [-.89,-.39]) {
      tube(qsm,'metal',[[x-.34,3.16,z],[x-.34,3.44,z],[x-.21,3.60,z],[x+.18,3.60,z],[x+.36,3.45,z],[x+.39,3.24,z]],.071);
    }
  }
  return shell;
}

function etchCover(parent, center) {
  const shell = group(parent, 'Kiyo process module covers');
  const cover = group(shell, 'Symmetric process head enclosure', center);
  disk(cover, 'metal', 0, 2.08, 0, 3.14, .19);
  disk(cover, 'shell', 0, 2.37, 0, 2.90, .46);
  disk(cover, 'edge', 0, 2.63, 0, 2.97, .09);
  disk(cover, 'shell', 0, 2.82, 0, 2.63, .34);
  flange(cover,0,2.653,0,2.82,'y','metal',false);
  mounts(cover,[-.64,.64],[-.61,.61],3.17);
  for (const z of [-.84,.84]) {
    box(cover, 'edge', 0, 3.07, z, 1.71, .22, .34);
    box(cover, 'shell', 0, 3.47, z, .63, .69, .44);
    for (const x of [-.56,.56]) box(cover, 'rubber', x, 3.24, z, .11, .24, .084);
  }
  for (const z of [-1,1]) {
    box(shell,'frame',center,1.18,z*1.48,3.26,1.46,.092);
    box(shell,'metal',center,1.82,z*1.548,3.18,.23,.067);
    box(shell,'edge',center,1.05,z*1.531,2.67,.73,.043);
  }
  const transfer = group(shell, 'Vacuum transfer and front control panel', -2.49);
  box(transfer,'shell',0,1.49,0,2.10,2.09,2.72);
  box(transfer,'metal',0,2.55,0,2.13,.14,2.76);
  box(transfer,'rubber',-.47,2.06,1.382,.85,.47,.051);
  box(transfer,'glass',-.47,2.06,1.414,.71,.35,.024);
  box(transfer,'orange',.51,2.06,1.40,.106,.11,.064);
  const services = group(shell, 'RF and vacuum service cabinet', 2.91);
  box(services,'shell',0,1.72,0,.96,2.57,3.22);
  box(services,'edge',0,3.01,0,1.01,.15,3.24);
  box(services,'frame',0,1.22,1.634,.74,1.03,.056);
  for (let slot=0;slot<7;slot++) box(services,'rail',0,.84+slot*.105,1.673,.61,.027,.029);
  box(services,'rubber',.31,2.14,1.634,.075,.32,.045);
  return shell;
}

// Purion's common end station has a dark instrument row above four
// front-facing FOUPs. Its rear skid houses the long, separately clad beamline.
function implantCover(parent) {
  const shell = group(parent, 'Purion H end station and beamline cover');
  shell.userData.inspectionDirection = [1,.24,.76];
  const bank = group(shell, 'Purion common four-port station', 3.86, 0, 0);
  box(bank, 'shell', -.112,1.99,0,.19,3.06,3.90);
  box(bank, 'shell', -.65,3.52,0,1.32,.135,3.96);
  box(bank, 'frame', .01,2.69,0,.074,.69,3.38);
  for (const z of [-1.29,-.43,.43,1.29]) {
    loadPort(bank,z,.77,'lavender');
    box(bank,'rubber',.06,2.62,z,.052,.47,.66);
    box(bank,'blue',.097,2.62,z,.022,.34,.51);
  }
  for (const z of [-1.76,1.76]) box(bank,'shell',-.49,1.98,z,.94,3.00,.31);
  const control = group(bank, 'End station operator display', .12, 2.14, -1.84);
  box(control,'edge',.16,0,0,.42,.08,.105);
  box(control,'rubber',.38,.16,0,.072,.43,.37);
  box(control,'glass',.427,.16,0,.020,.35,.30);
  box(control,'metal',.365,-.14,0,.33,.04,.37);
  for (const [i,color] of ['lime','brass','orange'].entries()) {
    disk(bank,color,-.38,3.66+i*.075,-1.71,.097,.068);
  }
  const source = group(shell, 'High-voltage source and scan cabinets', -.64);
  box(source,'shell',-1.25,2.77,-.09,3.72,.13,3.76);
  box(source,'shell',1.91,3.08,-.09,2.70,.14,3.76);
  box(source,'frame',-3.14,1.61,-.07,.11,2.26,3.70);
  // The source needs local rear clearance for the bend. The public photograph
  // anchors the front; this service bay's depth is a model envelope.
  box(source,'shell',-.53,2.77,-2.35,2.49,.13,.81);
  for (const x of [-1.79,.725]) box(source,'shell',x,1.575,-2.35,.09,2.29,.81);
  for (const z of [-1.94,1.79]) {
    for (const [x,w,top] of [[-2.45,1.29,2.72],[-1.15,1.24,2.72],[.09,1.19,2.72],[1.39,1.32,3.04],[2.69,1.20,3.04]]) {
      const normal = Math.sign(z);
      const doorZ = z<0 && x>=-1.15 && x<=.09 ? -2.74 : z;
      box(source,'shell',x,(.43+top)*.5,doorZ,w,top-.43,.107);
      box(source,'edge',x+w*.33,1.54,doorZ+normal*.071,.062,.32,.047);
      for(let slot=0;slot<4;slot++) box(source,'frame',x,.68+slot*.056,doorZ+normal*.057,.64,.019,.013);
    }
  }
  return shell;
}

function wafer(parent, x, y, z, diameter, axis = 'y') {
  const puck = group(parent, 'Wafer', x, y, z);
  disk(puck, 'rubber', 0, 0, 0, diameter, .044);
  disk(puck, 'wafer', 0, .03, 0, diameter * .97, .024);
  box(puck, 'ceramic', 0, .048, diameter * .435, .057, .015, .06);
  if (axis === 'x') puck.rotation.z = Math.PI / 2;
  return puck;
}

function pump(parent, x, y, z, diameter = .56) {
  const rotor = group(parent, 'Turbo rotor', x, y, z);
  disk(parent, 'edge', x, y - .21, z, diameter + .12, .28);
  disk(parent, 'metal', x, y - .046, z, diameter * .98, .066);
  disk(rotor, 'ceramic', 0, .044, 0, diameter * .34, .09);
  for (let i = 0; i < 10; i++) {
    const blade = group(rotor, 'Rotor blade');
    blade.rotation.y = i * tau / 10;
    box(blade, 'rail', diameter * .30, .03, 0, diameter * .27, .04, .037).rotation.y = -.49;
  }
  return rotor;
}

function throttleFlanges(valve,boreRadius) {
  // DN160 ISO-F: 225 mm OD, 200 mm pitch circle, eight 11 mm holes, 16 mm thickness.
  const mm = 2*boreRadius/160;
  const profile = circularProfile(112.5*mm);
  bore(profile,0,0,boreRadius);
  for (let i=0;i<8;i++) {
    const a = tau*(i+.5)/8;
    bore(profile,100*mm*Math.cos(a),100*mm*Math.sin(a),5.5*mm);
  }
  const ring = extrude(profile,16*mm,24);
  for (const x of [-.158,.158]) {
    const flange = new THREE.Mesh(ring,paint.metal);
    flange.name = 'DN160 ISO-F throttle flange';
    flange.rotation.y = Math.PI/2;
    flange.position.x = x-8*mm;
    valve.add(flange);
  }
}

function etchExhaust(root) {
  const axisY = 1.224;
  const axisZ = -.36;
  const valveX = 2.02;
  const pumpX = 2.91;
  const inletZ = axisZ;
  const collector = group(root,'Confinement ring outlet to throttle');
  const plenumPath = [[1.51,1.335,0],[1.51,1.039,0],[1.59,1.011,-.14],[1.565,1.125,-.28],[1.565,axisY,axisZ]];
  tube(collector,'blue',plenumPath.slice(1),.092);
  const sight = collector.children[0].material.clone();
  sight.transparent = true;
  sight.opacity = .32;
  sight.depthWrite = false;
  collector.children[0].material = sight;
  const valve = group(root,'Sectioned butterfly valve',valveX,axisY,axisZ);
  function duct(parent,x,length,radius) {
    const material = paint.edge.clone();
    material.side = THREE.DoubleSide;
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,length,28,1,true,
      Math.PI/2,Math.PI),material);
    wall.rotation.z = Math.PI/2;
    wall.position.x = x;
    parent.add(wall);
  }
  const bore = .147;
  duct(valve,-.23,.45,bore);
  duct(valve,.45,.82,bore);
  throttleFlanges(valve,bore);
  const gate = group(valve,'Butterfly plate and stem');
  const seal = disk(gate,'metal',0,0,0,.290,.026,'x');
  seal.name = 'Butterfly shutoff disc';
  disk(gate,'metal',0,.079,0,.037,.526);
  for (const y of [-.081,0,.081]) disk(gate,'rail',-.023,y,0,.026,.025,'x','pin');
  for (const y of [-.168,.169]) disk(valve,'edge',0,y,0,.094,.043);
  for (const y of [.199,.224]) {
    arc(valve,'rubber',0,y,0,.018,.016,0,tau,.014).name = 'Rotary feedthrough seal';
  }
  const coupling = group(gate,'Split clamp shaft coupling',0,.259,0);
  arc(coupling,'brass',0,0,0,.018,.063,.08,tau-.16,.037);
  disk(coupling,'metal',.036,.011,0,.023,.061,'z','pin');
  const encoder = group(gate,'Stepper encoder rotor',0,.348,0);
  disk(encoder,'metal',0,0,0,.118,.031);
  box(encoder,'brass',.044,.019,0,.023,.008,.025);
  box(valve,'frame',0,.425,-.054,.205,.163,.12);
  box(valve,'rail',0,.511,-.054,.210,.025,.133);
  for (const x of [-.070,.070]) disk(valve,'edge',x,.459,-.13,.047,.048,'z','pin');

  const pump = group(root,'Turbomolecular pump section',pumpX,.69,inletZ);
  pump.userData.efficiency = 1;
  arc(pump,'edge',0,.246,0,.375,.576,Math.PI*.52,Math.PI*.96,.053);
  const inlet = group(pump,'Top inlet flange',0,.526,0);
  arc(inlet,'metal',0,0,0,.369,.052,0,tau,.072);
  flange(inlet,0,.007,0,.862,'y','metal',false);
  disk(pump,'frame',0,-.155,0,.79,.182);
  disk(pump,'rubber',0,-.059,0,.659,.060);
  disk(pump,'edge',0,-.074,0,.246,.297);
  for (const y of [0,.43]) disk(pump,'metal',0,y,0,.188,.052);
  const rotor = group(pump,'ET turbo rotor shaft');
  const stator = group(pump,'ET turbo fixed stator');
  disk(rotor,'metal',0,.215,0,.078,.586);
  const rotorBlades = new THREE.InstancedMesh(geometry.box,paint.rail,36);
  const statorBlades = new THREE.InstancedMesh(geometry.box,paint.brass,36);
  const blade = new THREE.Object3D();
  for (let row=0;row<3;row++) {
    const y = .394-row*.139;
    const inner = .105+row*.025;
    const outer = .351;
    disk(rotor,'metal',0,y,0,inner*2.08,.039);
    arc(stator,'metal',0,y-.066,0,.352,.035,Math.PI*.51,Math.PI*.98,.022);
    for (const [pack,side] of [[rotorBlades,1],[statorBlades,-1]]) {
      for (let i=0;i<12;i++) {
        const angle = tau*(i+(side<0?.5:0))/12;
        const radius = (inner+outer)/2;
        blade.position.set(radius*Math.cos(angle),y+(side<0?-.066:0),radius*Math.sin(angle));
        blade.rotation.set(side*.53, -angle, 0,'YXZ');
        blade.scale.set(outer-inner,.018,.079-row*.008);
        blade.updateMatrix();
        pack.setMatrixAt(row*12+i,blade.matrix);
      }
    }
  }
  rotor.add(rotorBlades);
  stator.add(statorBlades);
  tube(root,'blue',[[pumpX+.314,.580,inletZ+.12],[3.44,.580,inletZ+.12],[3.54,.545,.09],[3.54,.545,.55]],.059);
  flange(root,3.54,.546,.53,.22,'z','metal',false);
  const route = (vertices) => {
    const trace = new THREE.CurvePath();
    const points = vertices.map(coords => point(...coords));
    for (let i=1;i<points.length;i++) trace.add(new THREE.LineCurve3(points[i-1],points[i]));
    return trace;
  };
  const witnesses = [];
  for (const lane of [-.088,.088]) {
    const feed = [[1.55,axisY,axisZ+lane],[1.95,axisY,axisZ+lane]];
    const before = route(feed);
    const outlet = [...feed,[2.22,axisY,axisZ+lane],[2.66,axisY,axisZ+lane],
      [pumpX-.16,axisY-.106,inletZ+lane],[pumpX-.16,.746,inletZ+lane],
      [pumpX-.12,.585,inletZ+.12],[pumpX+.314,.580,inletZ+.12],[3.44,.580,inletZ+.12],[3.54,.545,.55]];
    const after = route(outlet);
    const connected = route([[1.015,1.49,0],[1.39,1.354,0],...plenumPath.slice(0,-1),...outlet]);
    for (let i=0;i<6;i++) {
      const dot = mesh(root,'dot','blue',0,0,0,.044,.044,.044);
      dot.name = 'Throttle exhaust tracer';
      witnesses.push({dot,before,after,connected,offset:(i/6+(lane>0?.075:0))%1});
    }
  }
  return (phase,active,gap,joined=false) => {
    const opening = active ? Math.PI/2*(joined ? step(phase,.05,.20)-step(phase,.83,.96) : wave(phase)) : 0;
    collector.visible = joined;
    gate.rotation.y = opening;
    rotor.rotation.y = active ? tau*3.6*phase*pump.userData.efficiency : 0;
    rotor.position.y = gap*.32;
    inlet.position.y = .526+gap*.66;
    const discOpening=opening+seal.rotation.y;
    const projected=.145*Math.abs(Math.cos(discOpening))+.013*Math.abs(Math.sin(discOpening));
    const throughput=active?THREE.MathUtils.clamp((.145-projected)/.132,0,1)*pump.userData.efficiency:0;
    pump.userData.throughput=throughput;
    const pass = projected<.088&&throughput>.20;
    for (const {dot,before,after,connected,offset} of witnesses) {
      dot.visible = active && (!joined || pass);
      dot.material = joined ? paint.lime : paint.blue;
      if (dot.visible) (joined ? connected : pass ? after : before).getPoint((phase*2.3+offset)%1,dot.position);
      else dot.position.set(0,0,0);
    }
  };
}

function transferGate(parent, x, y = 1.35, z = 0) {
  const gate = group(parent, 'Slit valve', x, y, z);
  for (const side of [-1, 1]) {
    box(gate, 'rail', 0, .19, side * .48, .19, .89, .105);
    disk(gate, 'metal', 0, .64, side * .48, .085, .16);
  }
  box(gate, 'edge', 0, -.22, 0, .23, .12, .94);
  box(gate, 'metal', 0, .51, 0, .26, .11, 1.08);
  const shutter = group(gate, 'Valve blade');
  box(shutter, 'edge', 0, .05, 0, .12, .46, .89);
  box(shutter, 'rubber', .069, .02, 0, .03, .29, .79);
  return shutter;
}

function showerFace(parent, x, y, z) {
  const rings = [6,12,18,24];
  const holes = new THREE.InstancedMesh(geometry.pin,paint.rail,61);
  const pose = new THREE.Object3D();
  pose.scale.set(.029,.012,.029);
  let count = 0;
  for (const [ring, length] of [1,...rings].entries()) {
    for (let i=0; i<length; i++) {
      const angle = tau*(i + .5*(ring%2))/length;
      pose.position.set(x+.103*ring*Math.cos(angle),y,z+.103*ring*Math.sin(angle));
      pose.updateMatrix();
      holes.setMatrixAt(count++,pose.matrix);
    }
  }
  parent.add(holes);
}

function zonedShowerhead(parent, x, z) {
  const head = group(parent,'Dual-zone showerhead',x,0,z);
  const holePositions = (r,count,offset=0) => Array.from({length:count},(_,i) => {
    const a = tau*i/count+offset;
    return [r*Math.cos(a),r*Math.sin(a)];
  });
  const inner = [[0,0],...holePositions(.132,6),...holePositions(.234,10,.09),...holePositions(.333,14,.04)];
  const edge = holePositions(.463,20);
  const face = circularProfile(.528);
  for (const [px,pz] of [...inner,...edge]) bore(face,px,pz,.014);
  const plate = horizontalPlate(head,'Perforated showerhead face','ceramic',face,-.199,.048,8);

  const back = group(head,'Showerhead back plate');
  arc(back,'edge',0,.090,0,.19,.059,Math.PI*.48,Math.PI*1.04,.342);
  for (const [radius,color] of [[.393,'metal'],[.511,'brass']]) {
    arc(head,color,0,-.060,0,radius,.185,Math.PI*.46,Math.PI*1.08,.014);
  }
  arc(head,'rubber',0,-.141,0,.397,.024,Math.PI*.46,Math.PI*1.08,.014);
  for (const angle of [1.82,2.51,3.14,4.08,4.49]) {
    disk(head,'metal',.298*Math.sin(angle),-.061,.298*Math.cos(angle),.046,.166,'y','pin');
  }
  const innerLid = group(back,'Center plenum inlet and baffle');
  disk(innerLid,'edge',-.095,.294,-.033,.160,.34);
  disk(innerLid,'brass',-.095,.479,-.033,.179,.066);
  disk(innerLid,'brass',0,-.035,0,.357,.029);
  const edgeLid = group(back,'Edge plenum radial supply');
  disk(edgeLid,'teal',.105,.303,-.032,.158,.326);
  disk(edgeLid,'metal',.105,.479,-.032,.177,.067);
  const centralInlet = [[-.095,.519,-.033],[-.095,.34,-.033],[-.095,.146,-.033],[-.095,.018,-.033],
    [.211,.007,-.033],[.211,-.087,-.033]];
  const edgeInlet = [[.105,.510,-.032],[.105,.284,-.032],[.105,.117,-.032],[.337,.117,-.032],[.463,.065,-.032],[.463,-.124,-.032]];
  tube(back,'brass',[[-.095,.486,-.033],[-.14,.61,-.15],[-.20,.61,-.97]],.033);
  tube(back,'teal',[[.105,.486,-.032],[.21,.61,-.15],[.31,.61,-.97]],.031);
  tube(edgeLid,'teal',edgeInlet.slice(2),.025);

  function sampleFlow(name, color, inlet, outlets) {
    const routes = outlets.map(([px,pz]) => {
      const route = new THREE.CurvePath();
      const supply = inlet.map(coords => point(...coords));
      supply.push(point(px,-.123,pz),point(px,-.199,pz),point(px,-.62,pz));
      for (let i=1;i<supply.length;i++) route.add(new THREE.LineCurve3(supply[i-1],supply[i]));
      return route;
    });
    const dots = routes.flatMap((route,i) => [0,1].map(sample => {
      const dot = mesh(head,'dot',color,0,0,0,.041,.052,.041);
      dot.name = name;
      return {dot,route,offset:(i*.16+sample*.5)%1};
    }));
    return (phase,active) => {
      for (const {dot,route,offset} of dots) {
        dot.visible = active;
        if (active) route.getPoint((phase*3.2+offset)%1,dot.position);
        else dot.position.set(0,0,0);
      }
    };
  }
  const centralFlow = sampleFlow('Center plenum tracer','lime',centralInlet,[inner[0],inner[2],inner[8],inner[17]]);
  // The rear cut shows the closed wall. The blue markers follow the annulus,
  // then turn through the outlets at their own azimuth.
  const edgeOutlets = [edge[0],edge[2],edge[4],edge[6]];
  const edgeFlow = edgeOutlets.map(([px,pz]) => {
    const angle = Math.atan2(pz,px);
    const path = [...edgeInlet];
    for (let i=1;i<=5;i++) path.push([.463*Math.cos(angle*i/5),-.123,.463*Math.sin(angle*i/5)]);
    return sampleFlow('Edge plenum tracer','blue',path,[[px,pz]]);
  });
  return (phase,active,exploded) => {
    back.position.y = .30*exploded;
    plate.position.y = -.199-.21*exploded;
    centralFlow(phase,active && phase>.08 && phase<.65);
    for (const trace of edgeFlow) trace(phase,active && phase>.38 && phase<.94);
  };
}

function singleWaferLoadLock(root) {
  const bay = group(root,'Single wafer load lock',-2.25,1.54,0);
  const floor = rectangle(-.66,.66,.59);
  for (const [x,z,radius] of [[0,0,.083],[.29,.39,.051],[-.38,.37,.047]]) {
    bore(floor,x,z,radius);
  }
  horizontalPlate(bay,'Load lock floor with through ports','metal',floor,-.45,.14);
  box(bay,'rail',0,.055,-.57,1.22,.76,.13);
  const lid = group(bay,'Load lock lid',0,.431,0);
  box(lid,'metal',0,0,0,1.28,.12,1.22);
  box(lid,'edge',0,.079,-.21,.66,.045,.49);
  for (const x of [-.50,-.25,0,.25,.50]) for (const z of [-.50,.50]) {
    disk(lid,'rail',x,.073,z,.067,.043,'y','pin');
  }
  const valves = [-1,1].map((side,i) => {
    const frame = group(bay,'Sectioned gate housing',side*.645,.015,0);
    for (const z of [-.533,.533]) {
      box(frame,'rail',0,0,z,.22,.74,.14);
      disk(frame,'metal',side*.126,.22,z,.067,.035,'x','pin');
      disk(frame,'metal',side*.126,-.22,z,.067,.035,'x','pin');
    }
    box(frame,'edge',side*.077,-.251,0,.067,.204,1.22);
    box(frame,'edge',side*.077,.244,0,.067,.183,1.22);
    const blade = group(frame,i ? 'Vacuum-side gate' : 'Atmosphere-side gate');
    const plate = box(blade,i ? 'teal' : 'brass',0,0,0,.105,.34,1.01);
    plate.name = i ? 'Vacuum-side valve plate' : 'Atmosphere-side valve plate';
    box(blade,'rubber',-side*.058,0,0,.018,.263,.93);
    const stem = group(frame,'Gate actuator stem',0,-.242,.46);
    disk(stem,'metal',0,-.25,0,.057,.50);
    box(stem,'rail',0,.017,.035,.089,.053,.15);
    disk(frame,'edge',0,-.765,.46,.19,.40);
    disk(frame,'metal',0,-.546,.46,.17,.055);
    return {blade,stem,plate};
  });
  const coldPlate = group(bay,'Lifted cooling pedestal',0,-.16,0);
  disk(coldPlate,'metal',0,-.035,0,.56,.069);
  disk(coldPlate,'teal',0,-.066,0,.52,.032);
  disk(coldPlate,'rail',0,-.30,0,.13,.52);
  disk(bay,'edge',0,-.515,0,.20,.21);
  for (const a of [0,tau/3,2*tau/3]) {
    disk(bay,'ceramic',.326*Math.cos(a),-.15,.326*Math.sin(a),.047,.30);
  }
  const waferTop = .022;
  const sample = wafer(bay,-1.22,waferTop+.08,0,.768);
  sample.name = 'Load lock tracked wafer';
  const forks = [-1,1].map((side,i) => {
    const base = group(bay,i ? 'Vacuum-side fork' : 'Atmosphere-side fork',side*1.22,0,0);
    box(base,'edge',side*.46,-.072,0,.17,.063,.54);
    for (const z of [-.20,.20]) {
      box(base,i ? 'teal' : 'olive',side*.17,-.037,z,.65,.048,.09);
      disk(base,'ceramic',0,-.009,z,.063,.018);
    }
    return base;
  });
  const sightLines = group(bay,'Pump and vent sight sections');
  const pumpPath = tube(sightLines,'teal',[[.29,-.26,.39],[.29,-.52,.39],[.29,-.64,.71],
    [.39,-.69,.85],[.69,-.69,.85]],.043);
  const ventPath = tube(sightLines,'copper',[[-.73,-.38,.88],[-.38,-.38,.88],[-.38,-.57,.64],
    [-.38,-.57,.37],[-.38,-.26,.37]],.036);
  for (const line of sightLines.children) {
    line.material = line.material.clone();
    line.material.transparent = true;
    line.material.opacity = .55;
    line.material.depthWrite = false;
  }
  disk(bay,'rail',.71,-.70,.85,.26,.21,'x');
  disk(bay,'metal',-.64,-.38,.88,.18,.21,'x');
  const gauge = group(bay,'Load lock pressure status',-.07,.574,-.21);
  box(gauge,'edge',0,0,0,.46,.19,.14);
  const pressure = box(gauge,'blue',0,.050,.078,.36,.032,.016);
  gauge.userData.pumpCapacity = 1;
  const lamps = ['orange','brass','lime'].map((color,i) =>
    disk(gauge,color,-.14+i*.14,0,.08,.071,.031,'z','pin'));
  const traces = [pumpPath,ventPath].map((path,i) => ({
    path, dots:Array.from({length:5},() => {
      const dot = mesh(bay,'dot',i ? 'brass' : 'lime',0,0,0,.051,.051,.051);
      dot.name = i ? 'Vent trace' : 'Pumpdown trace';
      return dot;
    }),
  }));
  return {
    bay, sample, vacuumFork: forks[1],
    animate(t,gap,running) {
      const intake = step(t,.057,.09)-step(t,.30,.35);
      const intact = valves.every(({plate})=>plate.position.length()<.01&&Math.abs(plate.rotation.z)<.015);
      const permitted = intact&&intake===0;
      const evacuated = permitted?Math.exp(-6*THREE.MathUtils.clamp((t-.36)/.20,0,1)*gauge.userData.pumpCapacity):1;
      const matching = running&&permitted&&evacuated<.04;
      const vacuum = matching ? step(t,.58,.64)-step(t,.88,.925) : 0;
      const pumpdown = running&&permitted&&t>=.36&&t<.56;
      const venting = running&&permitted&&vacuum===0&&t>=.932&&t<.985;
      gauge.userData.state={pumping:pumpdown,venting,ratio:THREE.MathUtils.lerp(evacuated,1,step(t,.932,.985)),vacuumOpen:vacuum>0,intakeOpen:intake>0};
      pressure.scale.x = .36*gauge.userData.state.ratio;
      lid.position.y = .431+.58*gap;
      valves.forEach(({blade,stem},i) => {
        const travel = .38*(i ? vacuum : intake);
        blade.position.set((i ? 1 : -1)*.14*gap,-travel,0);
        stem.position.y = -.242-travel;
      });
      const entry = step(t,.10,.185);
      const airRetract = step(t,.235,.289);
      const vacuumEntry = matching?step(t,.65,.725):0;
      const vacuumRetract = matching?step(t,.774,.872):0;
      const airHeight = .075-.133*step(t,.185,.235);
      const vacHeight = -.058+.133*(matching?step(t,.725,.774):0);
      const pedestalHeight = .235*(step(t,.353,.40)-step(t,.57,.629));
      coldPlate.position.y = -.16+pedestalHeight;
      forks[0].position.set(-1.22*(1-entry+airRetract),airHeight,0);
      forks[1].position.set(1.22*(1-vacuumEntry+vacuumRetract),vacHeight,0);
      const stageHeight = Math.max(0,coldPlate.position.y-.0005);
      sample.position.set(-1.22*(1-entry)+1.22*vacuumRetract,
        waferTop+Math.max(stageHeight,t<.235 ? airHeight : 0,t>.725 ? vacHeight : 0),0);
      const status = pumpdown || venting ? 1 : matching&&t<.932 ? 2 : 0;
      lamps.forEach((lamp,i) => {
        const diameter = i === status ? .071 : .040;
        lamp.scale.set(diameter,.031,diameter);
      });
      traces.forEach(({path,dots},i) => dots.forEach((dot,j) => {
        dot.visible = running && (i ? venting : pumpdown);
        if (dot.visible) path.getPointAt((t*9+j/dots.length)%1,dot.position);
        else dot.position.set(0,0,0);
      }));
      return matching;
    },
  };
}

function heatedPedestal(parent) {
  const seat = .278;
  const pinSites = Array.from({length:3},(_,i)=>{
    const a = i*tau/3;
    return [.269*Math.sin(a),.269*Math.cos(a)];
  });
  const perforated = circularProfile(.377);
  for (const [x,z] of pinSites) bore(perforated,x,z,.034);
  const face = horizontalPlate(parent,'AlN wafer seat','ceramic',perforated,.212,seat-.212,24);
  const carrier = horizontalPlate(parent,'Perforated ceramic heater carrier','metal',perforated,.132,.080,24);
  const wiring = group(parent,'Heater routing and terminals');
  const elements = group(parent,'Embedded heater traces');
  const leads = group(parent,'Heater feedthrough shaft');
  arc(leads,'ceramic',0,-.157,0,.104,.565,Math.PI*.47,Math.PI*1.05,.027);
  const feeds = [];
  for (const [zone,[color,radii]] of [
    ['brass',[.087,.132,.177,.216]],['copper',[.323,.350]],
  ].entries()) {
    const path = radii.flatMap((r,k)=>Array.from({length:31},(_,i)=>{
      const a = .54+(k%2 === 0 ? i : 30-i)*(tau-1.08)/30;
      return [r*Math.sin(a),.209,r*Math.cos(a)];
    }));
    const traceCurve = new THREE.CatmullRomCurve3(path.map(v=>point(...v)),false,'centripetal');
    const trace = new THREE.Mesh(new THREE.TubeGeometry(traceCurve,path.length*2,.008,6,false),paint[color].clone());
    trace.name = 'Heater resistive circuit '+zone;
    elements.add(trace);
    const indicators = [];
    for (const [i,[x,,z]] of [path[0],path.at(-1)].entries()) {
      const terminalX = (i === 0 ? 1 : -1)*(.035+zone*.027);
      const routingY = .122-.034*zone;
      disk(wiring,color,x,(.205+routingY)/2,z,.020,.205-routingY);
      tube(wiring,color,[[x,routingY,z],[terminalX,routingY,.042],[terminalX,.074,.042]],.009);
      disk(leads,color,terminalX,-.128,.042,.020,.405);
      const terminal = disk(leads,'metal',terminalX,-.342,.042,.030,.052);
      terminal.name = 'Heater circuit terminal '+zone+' '+i;
      const light = disk(leads,'lime',terminalX,-.372,.042,.024,.010);
      light.visible = false;
      indicators.push(light);
    }
    feeds.push({trace,indicators});
  }
  tube(leads,'teal',[[0,-.38,-.023],[0,.079,-.023],[0,.194,0]],.012);
  disk(leads,'teal',0,.200,0,.030,.026);

  const lift = group(parent,'Heater pin lift ring and actuator flange');
  arc(lift,'frame',0,-.103,0,.209,.038,0,tau,.135);
  arc(lift,'metal',0,-.151,0,.133,.033,0,tau,.079);
  const bellowsBase = -.402;
  const bellowsEnd = -.167;
  const profile = [[.163,0]];
  for (let i=0;i<=24;i++) profile.push([i%2 === 0 ? .172 : .206,i/24]);
  profile.push([.163,1],[.163,0]);
  const bellows = new THREE.Mesh(new THREE.LatheGeometry(
    profile.map(v=>new THREE.Vector2(...v)),40,Math.PI*.44,Math.PI*1.12,
  ),paint.rail);
  bellows.name = 'Sectioned pedestal bellows';
  bellows.position.y = bellowsBase;
  parent.add(bellows);
  arc(parent,'frame',0,bellowsBase-.018,0,.128,.035,0,tau,.095);
  for (const [i,[x,z]] of pinSites.entries()) {
    disk(lift,'metal',x,-.096,z,.062,.049);
    disk(lift,'ceramic',x,.076,z,.039,.350);
    const tip = disk(lift,'ceramic',x,seat-.023,z,.051,.014);
    tip.name = 'Heater lift pin tip '+i;
    const link = box(lift,'edge',x*.775,-.129,z*.775,.056,.037,.174);
    link.rotation.y = i*tau/3;
  }
  const sample = wafer(parent,0,seat+.022,0,.84);
  sample.name = 'Tracked heated wafer';
  return {
    sample,
    animate(t,gap,selected) {
      const stroke = selected ? .178*(step(t,.12,.33)-step(t,.49,.72)) : 0;
      face.position.y = .212+.31*gap;
      carrier.position.y = .132+.05*gap;
      elements.position.y = .177*gap;
      wiring.position.y = .082*gap;
      lift.position.y = stroke;
      bellows.scale.y = bellowsEnd-bellowsBase+stroke;
      sample.position.y = seat+.022+Math.max(0,stroke-.016)+.42*gap;
      for (const [i,{trace,indicators}] of feeds.entries()) {
        const active = selected && t > .74+i*.08 && t < .99;
        trace.material.emissive.setHex(active ? (i === 0 ? 0x8f6527 : 0x984021) : 0);
        for (const light of indicators) light.visible = active;
      }
    },
  };
}

function indexingCollar(parent,name,color,profile,start = 0,sweep = tau) {
  const material = paint[color].clone();
  material.side = THREE.DoubleSide;
  const geometry = new THREE.LatheGeometry(
    profile.map(([r,y])=>new THREE.Vector2(r,y)),Math.ceil(36*sweep/tau),start,sweep,
  );
  const piece = new THREE.Mesh(geometry,material);
  piece.name = name;
  parent.add(piece);
  return piece;
}

function depositionIndexDrive(body) {
  const drive = group(body,'Indexer lift and rotary drive');
  const sealY = .965;
  const sealFootY = .635;
  const screwLead = .049;
  box(drive,'edge',.042,.460,-.031,.956,.028,.53);
  mounts(drive,[-.356,.435],[-.257,.184],.478);
  indexingCollar(drive,'Fixed chamber seal flange','metal',[
    [.128,.949],[.252,.949],[.252,.982],[.128,.982],[.128,.949],
  ]);
  const lifts = group(drive,'Indexer Z carriage');
  const lowerSeal = group(lifts,'Moving lower seal flange',0,sealFootY,0);
  indexingCollar(lowerSeal,'Lower bellows mounting face','edge',[
    [.084,-.024],[.181,-.024],[.181,0],[.084,0],[.084,-.024],
  ]);
  const folds = Array.from({length:41},(_,i)=>{
    const r = i % 4 === 1 || i % 4 === 2 ? .177 : .147;
    return [r,i/40];
  });
  const bellows = indexingCollar(drive,'Axial vacuum bellows','metal',folds,Math.PI*.33,Math.PI*1.34);
  const frontFolds = indexingCollar(drive,'Bellows front section','metal',folds,-Math.PI*.33,Math.PI*.66);
  for (const x of [-.275,.275]) {
    disk(drive,'frame',x,.477,.066,.131,.057);
    disk(drive,'metal',x,.719,.066,.048,.434);
    disk(drive,'edge',x,.939,.066,.111,.024);
    box(lifts,'rail',x*.67,.574,.066,.192,.058,.109);
    indexingCollar(group(lifts,'Lift guide bushing',x,.572,.066),'Guide housing','edge',[
      [.025,-.045],[.061,-.045],[.061,.045],[.025,.045],[.025,-.045],
    ]);
  }
  const driveX = .369, driveZ = -.117;
  const screw = group(drive,'Indexer Z lead screw',driveX,.528,driveZ);
  disk(screw,'metal',0,.203,0,.063,.409);
  const helix = new THREE.CatmullRomCurve3(Array.from({length:133},(_,i)=>{
    const y = i*.392/132+.017;
    const angle = y*tau/screwLead;
    return point(.042*Math.cos(angle),y,.042*Math.sin(angle));
  }));
  screw.add(new THREE.Mesh(new THREE.TubeGeometry(helix,132,.007,6),paint.rail));
  disk(drive,'frame',driveX,.501,driveZ,.177,.097);
  disk(drive,'brass',driveX,.941,driveZ,.105,.028);
  box(lifts,'rail',.226,.59,driveZ,.25,.045,.103);
  indexingCollar(group(lifts,'Indexer brass lift nut',driveX,.59,driveZ),'Lift nut threaded sleeve','brass',[
    [.049,-.026],[.075,-.026],[.075,.026],[.049,.026],[.049,-.026],
  ]);
  const motor = group(lifts,'Elevating theta stator',0,.547,0);
  indexingCollar(motor,'Sectioned theta motor stator','edge',[
    [.081,-.063],[.156,-.063],[.156,.048],[.081,.048],[.081,-.063],
  ],Math.PI*.41,Math.PI*1.18);
  for (let i=0;i<9;i++) {
    const a = (i+1)*tau/12;
    const coil = box(motor,'copper',.101*Math.sin(a),0,.101*Math.cos(a),.044,.061,.038);
    coil.rotation.y = a;
  }
  const bearingHeights = [.601,.626];
  const balls = new THREE.InstancedMesh(geometry.dot,paint.metal,20);
  balls.name = 'Indexer rotary bearing balls';
  lifts.add(balls);
  const ballPose = new THREE.Matrix4().makeScale(.021,.021,.021);
  for (const [row,height] of bearingHeights.entries()) {
    indexingCollar(lifts,'Rotating shaft bearing outer race','metal',[
      [.091,height-.010],[.109,height-.010],[.109,height+.010],[.091,height+.010],[.091,height-.010],
    ]);
    for (let i=0;i<10;i++) {
      const angle = tau*(i+row/2)/10;
      balls.setMatrixAt(i+row*10,ballPose.setPosition(.0795*Math.cos(angle),height,.0795*Math.sin(angle)));
    }
  }
  const shaft = group(drive,'Indexer through-shaft');
  for (const height of bearingHeights) {
    indexingCollar(shaft,'Rotating shaft bearing inner race','edge',[
      [.056,height-.009],[.067,height-.009],[.067,height+.009],[.056,height+.009],[.056,height-.009],
    ]);
  }
  disk(shaft,'metal',0,.918,0,.113,.798);
  disk(shaft,'edge',0,.548,0,.145,.084);
  for (const side of [-1,1]) box(shaft,'brass',side*.046,.555,0,.055,.065,.022);
  box(shaft,'frame',0,1.301,0,.203,.079,.099);
  disk(shaft,'metal',0,1.271,0,.24,.043);
  return {
    animate(stroke,angle,gap,open) {
      lifts.position.y = stroke;
      shaft.position.y = stroke+.60*gap;
      shaft.rotation.y = angle;
      screw.rotation.y = tau*stroke/screwLead;
      balls.rotation.y = angle/2;
      for (const section of [bellows,frontFolds]) {
        section.position.y = sealFootY+stroke;
        section.scale.y = sealY-section.position.y;
      }
      frontFolds.visible = !open;
    },
  };
}

function makeDeposition() {
  const root = group(null, 'DP-02 · Deposition platform');
  const shell = depositionCover(root);
  base(root, 7.34, 4.8);
  const body = group(root, 'Shared vacuum chamber', .97, 0, 0);
  const belly = [[1.77,.45],[1.99,.45],[1.99,.98],[1.77,.98],[1.77,.45]];
  indexingCollar(body,'Sectioned chamber lower skirt','frame',belly,Math.PI*.48,Math.PI*1.04);
  const chamberCover = indexingCollar(body,'Lower chamber front skirt','frame',belly,-Math.PI*.48,Math.PI*.96);
  const floorProfile = [
    [.164,.98],[2.01,.98],[2.01,1.12],[.164,1.12],[.164,.98],
  ];
  // Open a sightline between two pedestals while keeping their mounts in place.
  const cutStart = .425, cutEnd = 1.14;
  indexingCollar(body,'Chamber floor with indexer bore','metal',floorProfile,cutEnd,tau-cutEnd+cutStart);
  const solidSector = indexingCollar(body,'Chamber floor sightline sector','metal',floorProfile,cutStart,cutEnd-cutStart);
  const cutFaces = group(body,'Chamber floor cut faces');
  for (const angle of [cutStart,cutEnd]) {
    const side = group(cutFaces,'Cut surface',0,1.05,0);
    side.rotation.y = angle;
    box(side,'edge',0,0,1.087,.003,.140,1.846);
  }
  arc(body, 'rail', 0, 1.48, 0, 1.92, .86, Math.PI * .56, Math.PI * .95, .14);
  flange(body, 0, 1.04, 0, 4.02, 'y', 'metal', false);
  const carousel = group(body, 'Lift-and-rotate indexing spider', 0, 1.18, 0);
  const drive = depositionIndexDrive(body);
  disk(carousel, 'metal', 0, .15, 0, .59, .14);
  flange(carousel, 0, .15, 0, .57, 'y', 'ceramic', false);
  const heads = group(body, 'Gas showerheads and manifold', 0, 2.18, 0);
  const cups = [[0, 1.12], [1.12, 0], [0, -1.12], [-1.12, 0]];
  const lid = group(heads,'QSM lid and station seals');
  const plate = circularProfile(1.99);
  for (const [x,z] of cups) bore(plate,x,z,.53);
  horizontalPlate(lid,'QSM shared four-opening top plate','edge',plate,.154,.064,24);
  for (const [x,z] of cups) arc(lid,'rubber',x,.146,z,.525,.016,0,tau,.035);
  const front = group(body, 'Fixed heated chuck', 0, 1.18, 1.12);
  const pedestal = heatedPedestal(front);
  const pedestalFixture = group(body,'Pedestal inspection mount',0,.895,2.16);
  box(pedestalFixture,'metal',0,0,0,.61,.055,.49);
  for (const x of [-.23,.23]) box(pedestalFixture,'frame',x,-.163,-.07,.10,.29,.33);
  let shower;
  let receivingWafer;
  let receiverPins;
  const carriers = [], stationWafers = [], indexedSamples = [];
  const carrierRest = [[.353,.201],[.430,.201],[.430,.236],[.353,.236],[.353,.201]];
  for (const [index, [x, z]] of cups.entries()) {
    const seat = index === 0 ? front : group(body, 'Fixed station ' + (index + 1), x, 1.18, z);
    indexingCollar(seat,'Station ring landing shoulder','metal',carrierRest);
    if (index !== 0) {
      const station = seat;
      disk(station, 'rail', 0, -.065, 0, .56, .25);
      disk(station, 'olive', 0, .15, 0, .77, .17);
      disk(station, 'ceramic', 0, .24, 0, .73, .074).name = 'Deposition pedestal face '+index;
      for (const a of [0, tau / 3, tau * 2 / 3]) {
        const px = index === 3 ? .29*Math.cos(a) : .31*Math.sin(a);
        const pz = index === 3 ? .29*Math.sin(a) : .31*Math.cos(a);
        disk(station,'frame',px,.276,pz,.07,.012);
      }
      const cargo = wafer(station, 0, .30, 0, .84);
      stationWafers.push(cargo);
      if (index === 3) {
        receivingWafer = cargo;
        receiverPins = group(station,'Receiving lift pins');
        for (let i=0; i<3; i++) {
          const angle = tau*i/3;
          const px = .29*Math.cos(angle), pz = .29*Math.sin(angle);
          disk(receiverPins,'metal',px,.199,pz,.039,.156);
          disk(receiverPins,'ceramic',px,.272,pz,.059,.012);
        }
        disk(station,'frame',0,.020,0,.37,.062);
        disk(station,'metal',0,-.075,0,.114,.21);
      }
    }
    const spider = group(carousel,'Rim-contact lifting fork');
    spider.rotation.y = index*Math.PI/2;
    box(spider,'edge',0,.117,.427,.139,.066,.45);
    box(spider,'ceramic',0,.139,.646,.98,.051,.104);
    for (const side of [-1,1]) {
      box(spider,'ceramic',side*.458,.149,.944,.076,.072,.58);
      box(spider,'edge',side*.452,.189,1.20,.076,.022,.084);
    }
    for (const [px,pz] of [[-.452,1.20],[.452,1.20],[0,.662]]) {
      const button = disk(spider,'brass',px,.202,pz,.051,.028,'y','pin');
      button.name = 'Indexer ring support contact';
    }
    const carrier = group(carousel,'Indexed wafer carrier '+index,x,0,z);
    indexingCollar(carrier,'Carrier ring supporting lip '+index,'olive',[
      [.397,.236],[.502,.236],[.502,.325],[.427,.325],
      [.427,.278],[.397,.278],[.397,.236],
    ]);
    const indexed = wafer(carrier,0,.30,0,.84);
    indexed.name = 'Indexed wafer '+index;
    indexedSamples.push(indexed);
    if (index === 0) box(carrier,'copper',0,.328,.476,.093,.014,.032);
    carriers.push(carrier);
    if (index === 0) {
      shower = zonedShowerhead(heads,x,z);
    } else {
      disk(heads, 'edge', x, 0, z, 1.07, .19);
      disk(heads, 'ceramic', x, -.1615, z, .94, .075).name = 'Deposition shower face '+index;
      showerFace(heads,x,-.206,z);
      arc(heads,'brass',x,.125,z,.43,.090,0,tau,.033);
      flange(heads, x, .105, z, 1.06, 'y', 'metal', false);
      disk(heads, 'rail', x, .23, z, .31, .33);
      tube(heads, 'brass', [[x, .41, z], [x, .58, z], [x + .12, .65, z - .12], [x + .12, .65, -1.72]]);
    }
  }
  const manifold = group(heads, 'Station supply bulkhead');
  box(manifold, 'frame', 0, .67, -1.76, 2.92, .18, .18);
  // The QSM regulates station flow individually. The sectioned front head
  // shows its two branches, while the other three show their station feeds.
  for (const [x,start,color,name] of [
    [-1,-1,'brass','Station 4'],[-.49,-.20,'brass','Station 1 center'],
    [.12,.12,'brass','Station 3'],[.62,.31,'teal','Station 1 edge'],[1.24,1.24,'brass','Station 2'],
  ]) {
    const branch = group(manifold,name+' gas metering branch');
    if (start !== x) tube(branch,color,[[start,.61,.15],[start,.74,-.26],[x,.74,-.64],[x,.65,-1.72]],.031);
    disk(branch,color,x,.65,-1.713,.118,.113,'z','pin');
    disk(branch,'edge',x,.65,-1.826,.102,.12,'z');
    box(branch,'metal',x,.65,-1.970,.186,.134,.190);
    box(branch,'frame',x,.744,-1.967,.145,.064,.147);
    tube(branch,color,[[x,.65,-2.065],[x,.71,-2.105],[x,.813,-2.15]],.031);
  }
  const supply = group(manifold,'Upstream station gas header');
  tube(supply,'metal',[[-1.42,.813,-2.15],[-.50,.813,-2.15],[.55,.813,-2.15],[1.24,.813,-2.15]],.051);
  for (const x of [-1.70, 1.70]) box(body, 'rail', x, 2.10, -1.7, .14, 2.02, .15);
  cabinet(root, -2.72, .89, -1.6, .97, .9, .61);
  const feed = group(root,'Process chamber transfer hardware');
  box(feed, 'metal', -2.51, 1.20, 0, 1.28, .38, 1.08);
  box(feed, 'rail', -2.52, 1.36, -.52, 1.43, .29, .10);
  mounts(feed, [-3.09, -1.96], [-.46, .45], 1.41);
  const blade = group(feed, 'Twin-prong transfer fork', -2.63, 1.49, 0);
  box(blade,'edge',-.14,-.034,0,.63,.067,.22);
  for (const side of [-1,1]) {
    box(blade,'rail',.11,-.035,side*.175,.31,.052,.093);
    box(blade,'metal',.435,-.017,side*.175,.58,.037,.064);
    for (const x of [.30,.62]) disk(blade,'ceramic',x,.009,side*.175,.064,.015);
  }
  const incomingWafer = wafer(feed,-2.15,1.528,0,.84);
  incomingWafer.name = 'Tracked transfer wafer';
  const shutter = transferGate(feed, -1.43, 1.29);
  shutter.name = 'Isolation valve blade';
  tube(root, 'teal', [[-.39, .65, -1.48], [-.98, .63, -1.51], [-1.58, .63, -1.51], [-2.73, .66, -1.33]], .083);
  const loadLock = singleWaferLoadLock(root);
  loadLock.bay.visible = false;
  const continuousWafer = wafer(root,0,0,0,.84);
  continuousWafer.name = 'Wafer through load lock and deposition';
  continuousWafer.children[1].name = 'Deposition witness wafer surface';
  const film = disk(continuousWafer,'teal',0,.049,0,.80,.014);
  film.name = 'Deposited film on tracked wafer';
  const profile = group(continuousWafer,'Deposition film profile');
  profile.userData.edgeBias = .018;
  const filmGauges = [[0,0],[.30,0],[-.30,0],[0,.30],[0,-.30]].map(([x,z],i)=>{
    const section=disk(profile,i?'blue':'lime',x,.049,z,.037,.014,'y','pin');
    section.name='Deposition profile thickness '+i;
    return section;
  });
  const sleeve = group(root,'Load lock to chamber sleeve',-1.36,1.51,0);
  for (const y of [-.245,.278]) box(sleeve,'edge',0,y,0,.58,.083,1.06);
  box(sleeve,'edge',0,0,-.515,.58,.49,.064);
  const position = point(0,0,0);
  return {
    root, shell,
    assemblies: [
      focus('装载与隔离阀', '隔离阀先打开。托叉进腔后，三根顶针接起同一片晶圆；托叉退出后，晶圆才落到加热台。', -1.40, 1.51, .08),
      {
        ...focus('四工位转位与真空传动', '叉臂托起四个承载环，晶圆随环转 90° 后落到下一工位。腔下丝杆负责升降，波纹管随行程伸缩。', .97,1.16,.08),
        view:point(2.94,3.52,5.06),
      },
      {
        ...focus('中央与边缘分气盘', '两路供气分别进入中央腔和边缘环腔，各从自己的孔排到晶圆上方。绿色和蓝色分别追踪两路气体。', .97, 2.15, 1.12),
        view: point(1.0,.91,3.7),
      },
      {
        ...focus('分区加热承片与顶针', '顶针穿过陶瓷盘，由同一升降环托举。晶圆落座后，中央与外环的加热回路分别供电。', .97, 1.41, 2.24),
        view:point(1.03,1.16,3.12),
      },
      {
        ...focus('单片装载锁', '常压侧托叉把晶圆交给固定支销。两门关闭后抽气，压力匹配后真空侧才开门取片。', -2.25,1.45,.10),
        view:point(-.63,1.22,4.05),
      },
      {
        ...focus('从装载到沉积', '同一片晶圆经过装载锁抽气，由真空叉交给工位顶针，转位后在双区分气盘下成膜。', -.46,1.53,.32),
        view:point(.49,3.7,7.3),
      },
    ],
    animate(index, mode, phase) {
      const t = live(mode, phase);
      const gap = apart(mode, phase);
      const sequence = index === 5 && mode !== 'shell';
      const lockSelected = index === 4 && mode !== 'shell';
      loadLock.bay.visible = lockSelected || sequence;
      feed.visible = !loadLock.bay.visible;
      sleeve.visible = sequence;
      let transferReady = false;
      if (lockSelected || sequence) {
        const lockPhase = sequence ? Math.min(.871,t*.871/.255)+.129*step(t,.423,.51) : t;
        transferReady = loadLock.animate(lockPhase,gap,mode === 'run');
      }
      const running = sequence&&transferReady;
      loadLock.sample.visible = !sequence;
      shutter.position.y = index === 0 ? .55*(step(t,.02,.18)-step(t,.84,.98)) + .79*gap : 0;
      const entry = step(t,.19,.46);
      const withdrawal = step(t,.56,.81);
      blade.position.x = -2.63 + (index === 0 ? 2.00*(entry-withdrawal)-.66*gap : 0);
      const loading = index === 0 && mode === 'run';
      const indexing = index === 1 || (running && t>=.475);
      const indexedPhase = sequence ? THREE.MathUtils.clamp((t-.475)/.28,0,1) : t;
      const pickup = loading ? step(t,.46,.55) : 0;
      const deposit = loading ? step(t,.81,.945) : 0;
      const seatedY = 1.48;
      const transferY = 1.528;
      const liftedY = transferY+.117;
      const pinsY = (liftedY-seatedY)*(pickup-deposit);
      const waferY = deposit > 0 ? seatedY+pinsY : Math.max(transferY,seatedY+pinsY);
      receiverPins.position.y = pinsY;
      incomingWafer.position.set(loading ? -2.15+2*entry : blade.position.x+.48,waferY,0);
      pedestal.sample.visible = !indexing && !sequence;
      stationWafers.forEach(wafer => { wafer.visible = !indexing && !sequence; });
      receivingWafer.visible = !indexing && !loading && !sequence;
      const lift = indexing ? .254*(step(indexedPhase,.03,.24)-step(indexedPhase,.70,.91)) : 0;
      const angle = indexing ? Math.PI/2*step(indexedPhase,.27,.68) : 0;
      for (const carrier of carriers) {
        carrier.visible = indexing || sequence;
        carrier.position.y = -Math.min(lift,.020)+(indexing ? .16*gap : 0);
      }
      for (const sample of indexedSamples) sample.visible = !sequence;
      carousel.rotation.y = angle;
      carousel.position.y = 1.18+lift+(indexing ? .62*gap : 0);
      chamberCover.visible = !indexing;
      solidSector.visible = !indexing;
      cutFaces.visible = indexing;
      drive.animate(lift,angle,indexing ? gap : 0,indexing);
      heads.position.y = 2.18 + (index === 2 ? .93 * gap : index === 1 || sequence ? .38 * gap : 0);
      lid.visible = index === 1;
      const pedestalSelected = index === 3 && mode !== 'shell';
      pedestalFixture.visible = pedestalSelected;
      front.position.set(0,1.18+(pedestalSelected ? .18 : 0),pedestalSelected ? 2.24 : 1.12);
      pedestal.animate(t,pedestalSelected ? gap : 0,pedestalSelected && mode === 'run');
      const depositionPhase = THREE.MathUtils.clamp((t-.752)/.238,0,1);
      shower(sequence ? depositionPhase : t,(index === 2 && mode === 'run') || running,index === 2 ? gap : 0);
      continuousWafer.visible = sequence;
      film.visible = running && depositionPhase > .14;
      const filmRadius = .80*step(depositionPhase,.14,.91);
      const filmDepth = .014*step(depositionPhase,.14,.91);
      film.scale.set(filmRadius,filmDepth,filmRadius);
      film.position.y = .042+filmDepth/2;
      profile.visible = film.visible&&depositionPhase>.90;
      filmGauges.forEach((section,i)=>{
        const thickness=filmDepth*(1+profile.userData.edgeBias*(i===0?0:i%2?.60:1));
        section.scale.y=thickness;
        section.position.y=.042+thickness/2;
      });
      continuousWafer.position.set(0,0,0);
      if (sequence) {
        const fork = loadLock.vacuumFork;
        if (t < .255 || !transferReady) {
          root.worldToLocal(loadLock.bay.localToWorld(position.copy(loadLock.sample.position)));
        } else if (t < .475) {
          // Reuse the vacuum-side fork all the way to the receiving pins.
          const incoming = step(t,.255,.337);
          const withdraw = step(t,.355,.42);
          const lift = .157*(step(t,.30,.346)-step(t,.425,.475));
          receiverPins.position.y = lift;
          fork.position.x = 1.22+.88*incoming-1.02*withdraw;
          const onFork = t < .346;
          position.set(-1.03+.88*incoming,onFork ? 1.637 : 1.48+lift,0);
        } else {
          root.worldToLocal(carriers[3].localToWorld(position.set(0,.30,0)));
        }
        continuousWafer.position.copy(position);
      }
    },
  };
}

function exhaustRing(parent, color, height, geometry) {
  const plate = new THREE.Mesh(geometry, paint[color]);
  plate.position.y = height;
  plate.rotation.order = 'YXZ';
  plate.rotation.x = -Math.PI / 2;
  parent.add(plate);
  return plate;
}

function variableMatchCapacitor(parent,name,x,z) {
  const cap = group(parent,name,x,.08,z);
  const cut = Math.PI*.48;
  const sweep = Math.PI*1.04;
  const section = (anchor,color,y,r,h,wall)=>{
    const profile = [[r,-h/2],[r+wall,-h/2],[r+wall,h/2],[r,h/2],[r,-h/2]];
    const mesh = new THREE.Mesh(new THREE.LatheGeometry(
      profile.map(([a,b])=>new THREE.Vector2(a,b)),32,cut,sweep,
    ),paint[color]);
    mesh.position.y = y;
    anchor.add(mesh);
    for (const a of [cut,cut+sweep]) {
      const center = r+wall/2;
      const end = box(anchor,color,center*Math.sin(a),y,center*Math.cos(a),.001,h,wall);
      end.rotation.y = a;
    }
  };
  section(cap,'ceramic',.201,.155,.333,.025);
  disk(cap,'copper',0,.035,0,.337,.044);
  const lower = group(cap,name+' fixed electrode bank');
  for (const r of [.046,.101]) section(lower,'copper',.133,r,.160,.012);
  const upper = group(cap,name+' moving electrode bank');
  upper.userData.trimError=0;
  disk(upper,'brass',0,.325,0,.286,.031);
  for (const r of [.072,.128]) section(upper,'brass',.253,r,.144,.011);
  disk(cap,'metal',0,.391,0,.361,.035);
  const profile = [[.076,0]];
  for (let i=0;i<=16;i++) profile.push([i%2 === 0 ? .080 : .103,i/16]);
  profile.push([.076,1],[.076,0]);
  const bellows = new THREE.Mesh(new THREE.LatheGeometry(profile.map(v=>new THREE.Vector2(...v)),32),paint.metal);
  bellows.name = name+' vacuum bellows';
  bellows.position.y = .339;
  cap.add(bellows);
  const screw = group(cap,name+' adjuster screw',0,.405,0);
  disk(screw,'metal',0,0,0,.040,.18);
  tube(screw,'brass',Array.from({length:33},(_,i)=>{
    const a = tau*4*i/32;
    return [.020*Math.cos(a),-.071+i*.0038,.020*Math.sin(a)];
  }),.004);
  box(screw,'brass',0,.071,0,.075,.025,.030);
  box(cap,'frame',0,.507,0,.187,.137,.168);
  box(cap,'rail',0,.505,.088,.118,.085,.035);
  return phase=>{
    const stroke = .087*phase+upper.userData.trimError;
    upper.position.y = -stroke;
    bellows.position.y = .339-stroke;
    bellows.scale.y = .037+stroke;
    screw.rotation.y = phase*tau*2.4;
    return stroke/.087;
  };
}

function etchRfSource(lid) {
  const window = disk(lid,'ceramic',0,-.088,0,2.68,.159);
  window.name = 'Etch dielectric window';
  arc(lid,'metal',0,.018,0,1.30,.123,0,tau,.175);
  flange(lid,0,.085,0,2.94,'y','metal',false);
  const antenna = group(lid,'TCP antenna assembly',0,.177,0);
  const wiring = group(lid,'TCP coax and return connections');
  const board = group(lid,'Open RF matching chassis',-2.14,.04,.10);
  box(board,'frame',0,0,0,1.33,.075,1.33);
  box(board,'metal',-.015,.062,-.635,1.31,.105,.08);
  box(board,'metal',-.64,.062,0,.08,.105,1.26);
  mounts(board,[-.57,.57],[-.54,.54],.062);
  const innerCap = variableMatchCapacitor(board,'Inner branch C5',.06,-.27);
  const outerCap = variableMatchCapacitor(board,'Outer branch C4',.42,.37);
  const source = group(board,'RF input and matching stage',-.43,.186,-.25);
  box(source,'rail',0,0,0,.34,.28,.38);
  disk(source,'metal',-.181,.015,0,.133,.055,'x');
  disk(source,'ceramic',-.219,.015,0,.082,.044,'x');
  disk(source,'brass',-.242,.015,0,.028,.028,'x');
  const ground = box(board,'metal',0,.125,.617,1.05,.114,.076);
  ground.name = 'Matching chassis ground bar';
  const coupler = group(board,'RF directional coupler',-.49,.41,-.21);
  box(coupler,'edge',0,0,0,.28,.16,.25);
  box(coupler,'rail',0,.093,0,.24,.025,.14);
  const reflected = box(coupler,'orange',0,.110,0,.20,.021,.10);
  const series = [];
  for (let i=0;i<=46;i++) {
    const a = tau*3*i/46;
    series.push([-.26+.32*i/46,.235+.072*Math.cos(a),-.27+.072*Math.sin(a)]);
  }
  tube(board,'copper',[[ -.26,.325,-.25],series[0]],.020);
  tube(board,'copper',series,.023);
  tube(board,'copper',[series.at(-1),[.06,.195,-.27],[.06,.115,-.27]],.022);
  tube(board,'copper',[[ -.28,.22,-.33],[ -.205,.19,.04],[.42,.19,.06],[.42,.119,.37]],.022);
  const returnCap = group(board,'Outer return C7',-.37,.205,.32);
  disk(returnCap,'ceramic',0,0,0,.186,.175);
  for (const sign of [-1,1]) disk(returnCap,'copper',0,sign*.096,0,.194,.034);
  tube(board,'brass',[[ -.37,.104,.32],[ -.39,.103,.51],[ -.39,.13,.58]],.023);
  tube(board,'metal',[[.18,.13,.58],[.18,.13,.45],[.20,.113,.42]],.022);

  const traces = [];
  for (const [zone,[start,end,color]] of [[.18,.571,'brass'],[.71,1.197,'copper']].entries()) {
    const spanY = .58+zone*.154;
    const departure = zone === 0 ? [-2.08,.477,-.17] : [-1.72,.477,.47];
    const returnTo = zone === 0 ? [-1.96,.172,.685] : [-2.51,.343,.42];
    for (const turn of [0,1]) {
      const name = (zone === 0 ? 'Inner' : 'Outer')+' TCP winding '+turn;
      const winding = group(antenna,name);
      const path = Array.from({length:49},(_,i)=>{
        const a = Math.PI*(turn+3*i/48);
        const radius = THREE.MathUtils.lerp(start,end,i/48);
        return [radius*Math.cos(a),0,radius*Math.sin(a)];
      });
      const curve = tube(winding,color,path,.028);
      for (const [index,[x,,z]] of [path[0],path.at(-1)].entries()) {
        disk(winding,'brass',x,.070,z,.091,.141);
        const collar = disk(winding,'ceramic',x,-.081,z,.105,.155);
        collar.name = name+(index === 0 ? ' feed post' : ' return post');
      }
      const [sx,,sz] = path[0];
      const [ex,,ez] = path.at(-1);
      const branchZ = -.38-.19*turn-.18*zone;
      const rz = .38+.17*turn+.19*zone;
      tube(wiring,color,[departure,[-1.47,spanY,branchZ],[sx,spanY,branchZ],[sx,spanY,sz],[sx,.247,sz]],.021);
      tube(wiring,'edge',[[ex,.247,ez],[ex,.275+.062*zone,rz],[-1.46,.275+.062*zone,rz],returnTo],.021);
      const signal = mesh(winding,'dot',zone === 0 ? 'lime' : 'purple',0,0,0,.080,.080,.080);
      signal.name = name+' current witness';
      traces.push({curve,signal,zone,turn,home:curve.getPoint(0)});
    }
    for (const a of [.64,2.71,4.71]) {
      const r = start+(end-start)*.50;
      disk(antenna,'ceramic',r*Math.cos(a),-.118,r*Math.sin(a),.075,.109);
    }
  }
  return (t,active,gap)=>{
    antenna.position.y = .177+.35*gap;
    wiring.visible = gap < .018;
    const inner = active ? .87*step(t,.22,.48)-.51*step(t,.60,.84) : 0;
    const outer = active ? .29*step(t,.22,.48)+.65*step(t,.60,.84) : 0;
    const matchError = Math.hypot(innerCap(inner)-.36,outerCap(outer)-.94);
    coupler.userData.reflection = active?matchError/(2+matchError):0;
    reflected.scale.x = .20*coupler.userData.reflection;
    for (const {curve,signal,zone,turn,home} of traces) {
      signal.visible = active && t > .21 && t < .93;
      signal.position.copy(signal.visible ? curve.getPointAt((t*(zone ? 2 : 2.6)+turn*.31)%1) : home);
    }
  };
}

function etchChuck(chuck) {
  const pinSites = Array.from({length:3}, (_, i) => {
    const angle = Math.PI / 2 + i*tau/3;
    return [.46*Math.sin(angle), .46*Math.cos(angle)];
  });
  const zones = [
    {name:'Inner', radius:.19, side:-1, color:'lime'},
    {name:'Outer', radius:.54, side:1, color:'lavender'},
  ];
  const pinTop = .099;
  const pinBores = pinSites.map(([x,z]) => [x,z,.044]);
  const gasBores = zones.map(({radius}) => [0,radius,.023]);
  const ports = [...pinBores,...gasBores];
  function plate(parent, name, color, radius, y, depth, bores, innerRadius = 0) {
    const face = circularProfile(radius);
    if (innerRadius) bore(face,0,0,innerRadius);
    for (const [x,z,r] of bores) bore(face,x,z,r);
    return horizontalPlate(parent,name,color,face,y,depth,24);
  }
  const face = group(chuck,'Perforated ceramic puck');
  plate(face,'Dielectric face with lift-pin and helium bores','ceramic',.639,.075,.056,ports);
  const seals = group(face,'Helium zone and pin seals');
  for (const r of [.386,.605]) arc(seals,'ceramic',0,.142,0,r,.022,0,tau,.023);
  for (const [x,z] of pinSites) arc(seals,'ceramic',x,.142,z,.044,.022,0,tau,.014);
  const mesaSites = [];
  for (const r of [.09,.24,.32,.49,.575]) {
    const count = Math.round(r*52);
    for (let i = 0; i < count; i++) {
      const angle = (i+.5)*tau/count;
      const x = r*Math.sin(angle), z = r*Math.cos(angle);
      if (!ports.some(([px,pz,hole]) => Math.hypot(x-px,z-pz) < hole+.030)) mesaSites.push([x,z]);
    }
  }
  const mesas = new THREE.InstancedMesh(geometry.pin,paint.shell,mesaSites.length);
  mesas.name = 'Ceramic contact mesas';
  const matrix = new THREE.Matrix4().makeScale(.031,.022,.031);
  mesaSites.forEach(([x,z],i) => mesas.setMatrixAt(i,matrix.setPosition(x,.142,z)));
  face.add(mesas);

  const electrodes = group(chuck,'Buried bipolar clamp electrodes');
  const center = plate(electrodes,'Inner clamping electrode','copper',.352,.063,.012,[gasBores[0]]);
  const outer = plate(electrodes,'Outer clamping electrode','brass',.595,.063,.012,[...pinBores,gasBores[1]],.397);
  for (const conductor of [center,outer]) conductor.material = conductor.material.clone();
  const leads = group(electrodes,'Insulated clamp feedthroughs');
  for (const [x,z] of [[-.164,-.133],[.275,-.409]]) {
    disk(leads,'ceramic',x,.022,z,.064,.075);
    disk(leads,'copper',x,.032,z,.026,.072);
  }
  const support = group(chuck,'Ceramic support and bond');
  plate(support,'Perforated ceramic support layer','ceramic',.789,.016,.047,ports);
  plate(support,'Bond layer at the cooling plate','rubber',.789,.002,.014,ports);
  const cover = plate(chuck,'Bored aluminum cold plate cover','edge',.812,-.046,.048,ports);
  plate(chuck,'Cold plate base and pin passages','metal',.814,-.231,.039,pinBores);
  const foreground = group(chuck,'Cold plate section wall');
  arc(chuck,'teal',0,-.119,0,.788,.146,1.35,tau-2.7,.026);
  for (const [start,end] of [[-1.12,-.72],[-.54,.54],[.72,1.12]]) {
    arc(foreground,'teal',0,-.119,0,.788,.146,start,end-start,.026);
  }
  function fluidLine(name, color, coordinates, radius) {
    const path = tube(chuck,color,coordinates,radius);
    const pipe = chuck.children.at(-1);
    pipe.name = name;
    const solid = pipe.material;
    const section = solid.clone();
    section.transparent = true;
    section.opacity = .36;
    section.depthWrite = false;
    pipe.userData.conductance=1;
    return {path,pipe,sectioned(open) { pipe.material = open ? section : solid; }};
  }

  const coolantRoute = Array.from({length:25},(_,i) => {
    const angle = .48+i*(tau-.96)/24;
    return [.714*Math.sin(angle),-.135,.714*Math.cos(angle)];
  });
  const coolant = fluidLine('Cold plate liquid coolant circuit','blue',
    [[.48,-.135,.96],[.48,-.135,.86],...coolantRoute,[-.48,-.135,.86],[-.48,-.135,.96]],.028);
  for (const x of [-.48,.48]) {
    const fitting = group(chuck,'Liquid coolant fitting',x,-.135,.891);
    fitting.rotation.x = Math.PI/2;
    arc(fitting,'metal',0,0,0,.029,.098,0,tau,.015);
  }
  const tracerPaint = {
    lime:new THREE.MeshBasicMaterial({color:0x32ca91}),
    lavender:new THREE.MeshBasicMaterial({color:0xb98bf8}),
    blue:new THREE.MeshBasicMaterial({color:0x51aeed}),
  };
  const tracer = (name, color, size) => {
    const dot = mesh(chuck,'dot',tracerPaint[color],0,0,0,size,size,size);
    dot.name = name;
    return dot;
  };
  const coolantDots = Array.from({length:14},() => tracer('Liquid coolant tracer','blue',.046));
  const gas = zones.map(({name,radius,side,color}) => {
    const inlet = fluidLine(name+' helium supply line',color,[[side*.86,-.075,.31],[side*.56,-.075,.25],
      [side*.136,-.075,radius],[0,-.053,radius],[0,-.021,radius]],.016);
    const feed = Array.from({length:6},() => tracer(name+' helium feed tracer',color,.024));
    const surface = Array.from({length:14},() => tracer(name+' helium surface tracer',color,.016));
    return {inlet,feed,surface,radius,side};
  });
  const pins = group(chuck,'Three etch lift pins');
  const liftRing = group(pins,'Common lift ring',0,-.498,0);
  arc(liftRing,'metal',0,0,0,.385,.038,0,tau,.142);
  const lifter = group(chuck,'Lift actuator body',0,-.631,0);
  arc(lifter,'frame',0,0,0,.066,.206,0,tau,.102);
  disk(lifter,'edge',0,-.097,0,.40,.038);
  disk(pins,'metal',0,-.621,0,.108,.252).name = 'Lift actuator rod';
  for (let i = 0; i < 3; i++) {
    const spoke = group(liftRing,'Drive spider spoke');
    spoke.rotation.y = Math.PI/2+i*tau/3;
    box(spoke,'metal',0,0,.242,.082,.033,.46);
  }
  for (const [x,z] of pinSites) {
    const pin = disk(pins,'ceramic',x,pinTop-.290,z,.059,.580);
    pin.name = 'ESC ceramic lift pin';
    disk(pins,'metal',x,-.481,z,.082,.042,'y','pin');
  }

  return {
    pinTop,
    animate(t, gap, inspecting, running, lift) {
      pins.position.y = lift;
      face.position.y = .32*gap;
      electrodes.position.y = .19*gap;
      support.position.y = .092*gap;
      cover.position.y = -.046+.04*gap;
      foreground.visible = !inspecting;
      coolant.sectioned(running);
      const clamped = running && t > .235 && t < .76;
      center.material.emissive.setHex(clamped ? 0x704023 : 0);
      outer.material.emissive.setHex(clamped ? 0x735025 : 0);
      gas.forEach(({inlet,feed,surface,radius,side}, zone) => {
        inlet.sectioned(running);
        const supply = .29+zone*.055;
        const requested = clamped&&t>supply&&t<.70;
        const pressure = requested?inlet.pipe.userData.conductance*step(t,supply,supply+.07):0;
        inlet.pipe.userData.pressure=pressure;
        const active = requested&&pressure>.015;
        feed.forEach((dot,i) => {
          dot.visible = active;
          if (!active) { dot.position.set(0,0,0); return; }
          const progress = (t*3*inlet.pipe.userData.conductance+i/feed.length)%1;
          if (progress < .72) inlet.path.getPointAt(progress/.72,dot.position);
          else dot.position.set(0,THREE.MathUtils.lerp(-.021,.140,(progress-.72)/.28),radius);
        });
        surface.forEach((dot,i) => {
          dot.visible = active;
          if (!active) { dot.position.set(0,0,0); return; }
          const angle = side*((t*1.45+i/surface.length)%1)*tau;
          dot.position.set(radius*Math.sin(angle),.142,radius*Math.cos(angle));
        });
      });
      coolantDots.forEach((dot,i) => {
        dot.visible = running && t > .06 && t < .92;
        if (dot.visible) coolant.path.getPointAt((t*1.65+i/coolantDots.length)%1,dot.position);
        else dot.position.set(0,0,0);
      });
    },
  };
}

function makeEtch() {
  const root = group(null, 'ET-04 · Plasma etch');
  const x = .38;
  const shell = etchCover(root, x);
  base(root, 7.4, 4.64);
  const chamber = group(root, 'Symmetric chamber', x);
  const vessel = group(chamber,'Sectioned etch chamber vessel');
  arc(vessel, 'frame', 0, .68, 0, .88, .45, 0, tau, .635);
  arc(vessel, 'edge', 0, .95, 0, .88, .20, 0, tau, .68);
  arc(vessel, 'rail', 0, 1.47, 0, 1.39, 1.02, Math.PI * .53, Math.PI * .78, .12);
  flange(vessel, 0, 1.02, 0, 3.08, 'y', 'metal', false);
  const viewPort = group(vessel,'Kiyo optical emission viewport',1.46,1.84,0);
  viewPort.rotation.z = -Math.PI/2;
  arc(viewPort,'metal',0,.006,0,.087,.19,0,tau,.051);
  arc(viewPort,'rubber',0,.107,0,.084,.014,0,tau,.032);
  disk(viewPort,'glass',0,.094,0,.171,.020).name = 'Quartz viewport window';
  arc(viewPort,'edge',0,.158,0,.059,.090,0,tau,.038);
  disk(viewPort,'metal',0,.218,0,.092,.086);
  tube(viewPort,'lavender',[[0,.256,0],[-.08,.34,.05],[-.31,.37,.16],[-.6,.68,.22],[-.69,.82,.57]],.024);
  box(viewPort,'frame',-.69,.84,.64,.21,.235,.16).name = 'Optical emission receiver';
  for (const u of [-1.37, 1.37]) {
    box(vessel, 'edge', u, 2.2, -1.05, .14, 2.36, .14);
    mounts(vessel, [u], [-1.17, -.93], 1.06);
  }
  for (const z of [-1.138,1.138]) {
    const handle = group(vessel, 'Chamber deck lifting handle', 0, 1.075, z);
    for (const ox of [-.358,.358]) {
      box(handle,'metal',ox,0,0,.151,.053,.198);
      box(handle,'rubber',ox,.145,0,.078,.246,.106);
      mounts(handle,[ox],[-.073,.073],.035);
    }
    box(handle,'rubber',0,.267,0,.791,.074,.12);
  }
  const electrode = group(chamber, 'Inductive source lid', 0, 2.32, 0);
  const rf = etchRfSource(electrode);
  cabinet(root, -1.22, 2.75, -1.63, .97, .84, .68, 'lavender');
  const chuck = group(chamber, 'Electrostatic chuck', 0, 1.16, 0);
  const esc = etchChuck(chuck);
  const ring = group(chamber, 'Replaceable edge ring', 0, 1.306, 0);
  arc(ring, 'olive', 0, .011, 0, .641, .077, 0, tau, .204);
  arc(ring, 'edge', 0, -.052, 0, .681, .060, 0, tau, .164);
  const notch = new THREE.Shape().absarc(0,0,.63,-Math.PI/2+.048,3*Math.PI/2-.048)
    .lineTo(0,-.613).closePath();
  const etchWafer = group(root,'Etch transfer wafer',.38,1.335,0);
  const waferBody = horizontalPlate(etchWafer,'','wafer',notch,-.022,.044,42);
  const pattern = group(etchWafer,'Pattern-transfer witness on wafer',0,.023,.32);
  const unmasked = [];
  for (let i=-3;i<=3;i++) {
    const masked = i % 2 === 0;
    const surface = box(pattern,masked ? 'orange' : 'teal',i*.107,.021,0,.100,.042,.235);
    if (!masked) {
      surface.name = 'Etch exposed film segment';
      unmasked.push(surface);
    }
    else {
      surface.name = 'Etch protected film segment';
      box(pattern,'lavender',i*.107,.049,0,.100,.015,.235);
    }
  }
  const depthMap = group(etchWafer,'Etch coupon profile',0,.023,0);
  depthMap.userData.edgeBias=.018;
  const profileCoupons = [[0,-.05],[-.42,-.05],[.42,-.05],[0,-.43]].map(([cx,cz],i)=>{
    const support=box(depthMap,'lavender',cx,.021,cz,.102,.042,.086);
    const trench=box(depthMap,'teal',cx+.067,.021,cz,.030,.042,.086);
    support.name='Etch coupon protected '+i;
    trench.name='Etch coupon exposed '+i;
    return trench;
  });
  const sectionWafer = paint.wafer.clone();
  sectionWafer.transparent = true;
  sectionWafer.opacity = .29;
  sectionWafer.depthWrite = false;
  const glowMaterial = new THREE.MeshBasicMaterial({ color: 0xd273ff, opacity: .21, transparent: true, depthWrite: false });
  const plasma = disk(chamber, glowMaterial, 0, 1.84, 0, 2.17, .22);
  plasma.name = 'Etch plasma below window';
  const particles = Array.from({ length: 16 }, (_, index) => {
    const a = index * 2.39996;
    const r = Math.sqrt(index / 16) * .67;
    return mesh(chamber, 'dot', 'purple', r * Math.cos(a), 1.76, r * Math.sin(a), .038, .11, .038);
  });
  const shutter = transferGate(root, -1.24, 1.26, 0);
  shutter.name = 'Etch isolation valve blade';
  shutter.parent.name = 'Etch wafer transfer slit';
  shutter.parent.scale.z = 1.48;
  box(root, 'frame', -2.32, .91, 0, 1.62, .59, 1.34);
  box(root, 'rail', -2.32, 1.21, 0, 1.59, .09, 1.37);
  const fork = group(root, 'Etch load fork', -2.77, 1.414, 0);
  for (const [side,z] of [-.17,.17].entries()) {
    box(fork, 'metal', .52, 0, z, 1.24, .046, .091);
    for (const [index,tip] of [.43,.91].entries()) {
      disk(fork,'ceramic',tip,.029,z,.070,.012).name='Etch fork contact pad '+(side*2+index);
    }
  }
  mounts(root, [-3.03, -1.60], [-.59, .59], 1.29);
  const exhaust = etchExhaust(root);
  cabinet(root, 2.71, 1.19, -1.45, .78, 1.31, .78, 'blue');
  tube(root, 'orange', [[2.57,1.36,-1.15], [2.43,1.43,-1.03], [1.85,1.02,-.89], [1.51,1.02,-.56]]);

  // Lam's stacked, slotted section is shown with wider slots for inspection.
  const slotCount = 24;
  const slotWidth = .128;
  const ringSection = circularProfile(1.32);
  bore(ringSection,0,0,.94);
  for (let i = 0; i < slotCount; i++) {
    const angle = i * tau / slotCount;
    const half = slotWidth / 2;
    const slot = new THREE.Path();
    slot.moveTo(1.254 * Math.cos(angle + half), 1.254 * Math.sin(angle + half));
    for (let segment = 1; segment <= 4; segment++) {
      const a = angle + half - slotWidth * segment / 4;
      slot.lineTo(1.254 * Math.cos(a), 1.254 * Math.sin(a));
    }
    for (let segment = 0; segment <= 4; segment++) {
      const a = angle - half + slotWidth * segment / 4;
      slot.lineTo(1.008 * Math.cos(a), 1.008 * Math.sin(a));
    }
    slot.closePath();
    ringSection.holes.push(slot);
  }
  const ringGeometry = extrude(ringSection,.055,36);
  const fixedRing = exhaustRing(chamber, 'metal', 1.175, ringGeometry);
  fixedRing.name = 'Fixed confinement ring';
  const controlRing = exhaustRing(chamber, 'brass', 1.102, ringGeometry);
  controlRing.name = 'Indexed pressure control ring';
  const actuator = group(chamber, 'Pressure ring motor', 1.18, 1.39, .64);
  disk(actuator, 'frame', 0, 0, 0, .244, .25);
  disk(actuator, 'ceramic', 0, .142, 0, .216, .055);
  disk(actuator, 'metal', 0, -.154, 0, .086, .14);
  tube(actuator, 'orange', [[0,.15,0],[.09,.19,.06],[.23,.14,.16],[.33,-.17,.17]], .025);
  const exhaustWitnesses = Array.from({length:6}, (_, i) => {
    const dot = mesh(chamber, 'dot', 'blue', 0, 0, 0, .042, .042, .042);
    dot.name = 'Confinement exhaust tracer';
    return {dot, angle:(i + 15) * tau / slotCount};
  });
  return {
    root, shell,
    assemblies: [
      focus('狭缝阀与传片臂', '阀片抬起后托叉进腔，顶针接住晶圆。托叉退出后，顶针把晶圆落到吸盘。', -.85, 1.43, .06),
      {
        ...focus('双区感应线圈与射频匹配', '内外线圈各有两条交错绕组。电机改变真空电容的电极重叠量，介质窗下方显示等离子体。', -.43, 2.44, .04),
        view:point(-.63,2.61,5.95),
      },
      {
        ...focus('静电吸盘与背氦冷却', '顶针落下后吸盘夹持晶圆。绿色和紫色显示晶圆背面的两路氦气，蓝色显示底座液冷。', .38, 1.34, .16),
        view:point(1.32,1.69,3.61),
      },
      {
        ...focus('蝶阀与涡轮分子泵', '步进电机经夹紧联轴器带动阀片，双轴封保持真空。阀片打开后，排气经过泵的动叶和静叶。', 2.36, 1.22, -.33),
        view: point(1.34,.93,3.40),
      },
      focus('限域环与排气槽', '外侧电机转动下环。两层槽孔对齐时气体可向下排出，错开后通道逐渐收窄。', .38, 1.22, .50),
      {
        ...focus('刻蚀与整段排气', '排气建立后点亮等离子体。露出的材料逐渐移除，绿色尾气经限域环和蝶阀进入泵。',1.46,1.50,.17),
        view:point(.77,2.91,6.20),
      },
      {
        ...focus('同片上料、刻蚀与退料','同一片试片由托叉交给顶针，落座后闭阀刻蚀。等离子体停止后重新开阀，取回保留刻蚀轮廓的试片。',-.24,1.52,.24),
        view:point(.74,3.33,6.30),
      },
    ],
    animate(index, mode, phase) {
      const t = live(mode, phase);
      const gap = apart(mode, phase);
      const transportCycle = index===6&&mode!=='shell';
      const wholeCycle = (index===5||transportCycle)&&mode!=='shell';
      const processing = wholeCycle&&mode==='run'&&(!transportCycle||t>=.28&&t<.78);
      const processPhase = transportCycle?THREE.MathUtils.clamp((t-.28)/.50,0,1):t;
      const transferring = index===0||transportCycle;
      const transferPhase = transportCycle?Math.min(1,t/.28,(1-t)/.22):t;
      shutter.position.y = transferring ? .63 * (step(transferPhase,.04,.18) - step(transferPhase,.91,1)) + .78 * gap : 0;
      fork.position.x = -2.77 + (transferring ? 2.50 * (step(transferPhase,.23,.44) - step(transferPhase,.59,.78)) - .54 * gap : 0);
      const inspectingChuck = index === 2;
      const chuckRunning = inspectingChuck && mode === 'run';
      const ringClearance = inspectingChuck ? step(gap,.64,1) : 0;
      const pinLift = transferring ? .19 * (step(transferPhase,.45,.57) - step(transferPhase,.80,.90))
        : chuckRunning ? .157 * (1 - step(t,.035,.20) + step(t,.82,.94)) : 0;
      esc.animate(t,inspectingChuck ? gap : 0,inspectingChuck,chuckRunning,pinLift);
      const onFork = transferring && transferPhase < .57;
      const forkWaferY = fork.position.y + .057;
      const pinWaferY = Math.max(1.335, chuck.position.y + esc.pinTop + .022 + pinLift);
      etchWafer.position.set(onFork ? fork.position.x + .65 : .38,
        onFork ? forkWaferY : pinWaferY + (inspectingChuck ? .71 * gap : 0), -.12*ringClearance);
      waferBody.material = chuckRunning ? sectionWafer : paint.wafer;
      electrode.position.y = 2.32 + (index === 1 || wholeCycle ? .46 * gap : 0);
      electrode.visible = !inspectingChuck;
      vessel.visible = !inspectingChuck;
      ring.position.x = -.32*ringClearance;
      ring.position.y = 1.306 + (inspectingChuck ? .46 * gap : 0);
      exhaust(processPhase,processing || (index === 3 && mode === 'run'),index === 3 ? gap : 0,wholeCycle);
      const inspectingRing = index === 4;
      fixedRing.visible = controlRing.visible = actuator.visible = !inspectingChuck;
      const offset = inspectingRing ? slotWidth * wave(t) : 0;
      fixedRing.position.y = 1.175 + (inspectingRing ? .45 * gap : 0);
      controlRing.rotation.y = offset;
      actuator.position.y = 1.39 + (inspectingRing ? .42 * gap : 0);
      exhaustWitnesses.forEach(({dot, angle}, i) => {
        dot.visible = inspectingRing && mode === 'run' && slotWidth - offset > .015;
        const openCenter = angle + offset / 2;
        const fall = (t * 2 + i / exhaustWitnesses.length) % 1;
        dot.position.set(1.13 * Math.cos(openCenter), 1.34 - .31 * fall, -1.13 * Math.sin(openCenter));
      });
      const tuning = processing || (index === 1 && mode === 'run');
      rf(processPhase,tuning,index === 1 ? gap : 0);
      plasma.visible = tuning && processPhase > (wholeCycle ? .24 : .21) && processPhase < (wholeCycle ? .79 : .93);
      glowMaterial.opacity = .12 + .20 * wave(t);
      particles.forEach((dot, i) => {
        dot.visible = plasma.visible;
        dot.position.y = 2.02 - .55 * ((t * 2.2 + i * .321) % 1);
      });
      pattern.visible = wholeCycle;
      depthMap.visible = wholeCycle;
      const filmDepth = .042-.036*step(processPhase,.30,.77);
      for (const segment of unmasked) {
        segment.position.y = filmDepth/2;
        segment.scale.y = filmDepth;
      }
      profileCoupons.forEach((coupon,i)=>{
        const removal=(.042-filmDepth)*(1+(i?depthMap.userData.edgeBias:0));
        coupon.scale.y=.042-removal;
        coupon.position.y=coupon.scale.y/2;
      });
    },
  };
}

function beamLine(parent,name,color,points,opacity) {
  const contour = new THREE.BufferGeometry().setFromPoints(points);
  const line = new THREE.Line(contour,new THREE.LineBasicMaterial({
    color:palette[color],transparent:true,opacity,depthWrite:false,
  }));
  line.name = name;
  parent.add(line);
  return line;
}

function beamInspection(parent) {
  const parts = [];
  const translucent = new Map();
  parent.traverse(part=>{
    if (!part.isMesh) return;
    const solid = part.material;
    if (!translucent.has(solid)) {
      const sight = solid.clone();
      sight.transparent = true;
      sight.opacity = .25;
      sight.depthWrite = false;
      translucent.set(solid,sight);
    }
    parts.push({part,solid,sight:translucent.get(solid)});
  });
  let viewing = false;
  return enabled => {
    if (viewing===enabled) return;
    viewing=enabled;
    for (const {part,solid,sight} of parts) part.material = viewing ? sight : solid;
  };
}

function implantAnalyzer(root,y,z) {
  // Purion H injector design publishes the bend angle, but not the pole radius.
  const radius = .92;
  const turn = THREE.MathUtils.degToRad(110);
  const segments = 36;
  const endX = -.57, axisZ = z-radius;
  const curved = (r,a) => point(endX+r*Math.sin(a),y,axisZ+r*Math.cos(a));
  const entrance = curved(radius,-turn);
  const along = point(Math.cos(turn),0,Math.sin(turn));
  const sourceAt = entrance.clone().addScaledVector(along,-1.13);
  const magnet = group(root,'Curved analysis dipole',endX,y,axisZ);
  const sector = (parent,color,inner,outer,from,to,height,atY) => {
    const profile = [];
    for (const r of [outer,inner]) for (let i=0;i<=segments;i++) {
      const a = THREE.MathUtils.lerp(from,to,(r===outer ? i : segments-i)/segments);
      profile.push(new THREE.Vector2(r*Math.sin(a),-r*Math.cos(a)));
    }
    horizontalPlate(parent,'',color,new THREE.Shape(profile),atY,height);
  };
  const upper = group(magnet,'Upper curved pole and winding',0,.208,0);
  sector(upper,'metal',.48,1.36,-turn,0,.101,0);
  sector(upper,'edge',.54,1.30,-turn,0,.151,.101);
  sector(magnet,'metal',.48,1.36,-turn,0,.101,-.309);
  sector(magnet,'edge',.54,1.30,-turn,0,.151,-.46);
  sector(magnet,'frame',.35,.48,-turn-.07,.06,.82,-.42);
  for (const [parent,base] of [[upper,.12],[magnet,-.449]]) for(let i=0;i<3;i++) {
    const height = base+.044*i;
    for (const [inner,outer,from,to] of [
      [.50,.55,-turn-.08,.08],[1.29,1.35,-turn-.08,.08],
      [.54,1.30,-turn-.08,-turn-.015],[.54,1.30,.015,.08],
    ]) {
      sector(parent,'copper',inner,outer,from,to,.028,height);
    }
  }
  const showGap = beamInspection(upper);
  for (const fraction of [.91,.50,.09]) {
    const a = -turn*fraction;
    const at = curved(.77,a);
    const stem = group(root,'Dipole support',at.x,y-.93,at.z);
    stem.rotation.y = a;
    box(stem,'rail',0,0,0,.16,.80,.33);
    box(stem,'metal',0,-.40,0,.39,.064,.47);
    mounts(stem,[-.13,.13],[-.16,.16],-.37);
  }
  const maskX = -.083;
  const mask = group(root,'Resolving aperture frame',maskX,y,z);
  const jaws = [-1,1].map(side => {
    box(mask,'rail',0,-.255,side*.177,.29,.10,.46);
    box(mask,'metal',0,.247,side*.172,.21,.095,.40);
    disk(mask,'metal',.02,0,side*.408,.12,.26,'z');
    const jaw = group(mask,'Resolving slit jaw',0,0,side*.179);
    // Flat graphite faces stop the rejected trajectories at a known plane.
    box(jaw,'rubber',0,0,0,.085,.388,.244);
    box(jaw,'metal',.061,0,0,.038,.432,.254);
    return {side,jaw};
  });
  const start = sourceAt.clone().addScaledVector(along,-.04);
  const route = (r,end) => [
    start, ...Array.from({length:segments+1},(_,i) => {
      const angle = -turn+turn*i/segments;
      const deltaX = r*(Math.sin(angle)+Math.sin(turn));
      const deltaZ = r*(Math.cos(angle)-Math.cos(turn));
      return point(entrance.x+deltaX,y,entrance.z+deltaZ);
    }), point(end,y,entrance.z+r*(1-Math.cos(turn))),
  ];
  const success = route(radius,.245);
  const rejects = [-.12,.13].map(displacement=>
    route(radius+displacement/(1-Math.cos(turn)),maskX-.043));
  const paths = [success,...rejects].map((points,i) => {
    const line = beamLine(root,i ? 'Rejected ion path' : 'Selected ion path',i ? 'orange' : 'lime',points,i ? .69 : .78);
    const route = new THREE.CurvePath();
    for (let j=1;j<points.length;j++) route.add(new THREE.LineCurve3(points[j-1],points[j]));
    const dots=Array.from({length:i ? 4 : 9},()=>mesh(root,'dot',i ? 'orange' : 'lime',0,0,0,.042,.042,.042));
    return {line,route,dots};
  });
  return {
    sourceAt,turn,
    animate(phase,gap,enabled) {
      upper.position.y = .208+.62*gap;
      showGap(enabled);
      for (const {side,jaw} of jaws) {
        jaw.position.z = side*(.179+.13*gap+.016*wave(phase));
      }
      for (const {line,route,dots} of paths) {
        line.visible = enabled;
        dots.forEach((dot,i)=>{
          dot.visible = enabled;
          if (enabled) route.getPoint((phase*2.3+i/dots.length)%1,dot.position);
          else dot.position.set(0,0,0);
        });
      }
    },
  };
}

function implantScanOffset(x,offset) {
  const start=.25, scanEnd=.68, first=1.21, firstEnd=1.705, second=1.715, finish=2.21;
  const scanLength=scanEnd-start, firstLength=firstEnd-first, secondLength=finish-second;
  const counterBend=.18;
  const atFirst=scanLength/2+first-scanEnd;
  const atFirstEnd=atFirst+firstLength*(1-counterBend)/2;
  const atSecond=atFirstEnd-counterBend*(second-firstEnd);
  const normalizer=atSecond-counterBend*secondLength/2;
  if (x<=start) return 0;
  if (x<scanEnd) return offset*(x-start)**2/(2*scanLength*normalizer);
  if (x<first) return offset*(x-scanEnd+scanLength/2)/normalizer;
  if (x<firstEnd) {
    const travel=x-first;
    return offset*(atFirst+travel-(1+counterBend)*travel**2/(2*firstLength))/normalizer;
  }
  if (x<second) return offset*(atFirstEnd-counterBend*(x-firstEnd))/normalizer;
  if (x<finish) return offset*(1+counterBend*(finish-x)**2/(2*secondLength*normalizer));
  return offset;
}

function implantScanner(root,y,z) {
  const scanner = group(root,'Magnetic scanner and corrector',0,y,z);
  const units = [[.465,.43,.52,'Magnetic scan pole'],[1.46,.49,1.66,'First correction dipole'],[1.96,.49,1.67,'Opposed correction dipole']];
  const upper = units.map(([x,length,width,name]) => {
    const shoe = group(scanner,name,x,.158,0);
    for (const [parent,polarity] of [[shoe,1],[scanner,-1]]) {
      const px = polarity===1 ? 0 : x;
      const py = polarity===1 ? 0 : -.158;
      box(parent,'metal',px,py+polarity*.065,0,length,.13,width);
      box(parent,'edge',px,py+polarity*.183,0,length*.86,.21,width*.81);
      for (const dz of [-.035,.035]) {
        const coilWidth = width-.06+2*dz;
        box(parent,'copper',px,py+polarity*.162,-coilWidth/2,length+.07,.065,.032);
        box(parent,'copper',px,py+polarity*.162,coilWidth/2,length+.07,.065,.032);
        for (const side of [-1,1]) {
          box(parent,'copper',px+side*length*.53,py+polarity*.162,0,.033,.065,coilWidth);
        }
      }
    }
    box(scanner,'rail',x,-.48,0,length+.04,.12,width+.08);
    box(scanner,'frame',x,0,-width*.56,length+.16,.74,.16);
    mounts(shoe,[-length*.35,length*.35],[-width*.32,width*.32],.30);
    return shoe;
  });
  const envelope = [-.71,.71].map(offset => beamLine(scanner,'Scan limit','blue',
    Array.from({length:36},(_,i)=>{
      const x = .25+i*2.26/35;
      return point(x,0,implantScanOffset(x,offset));
    }),.66,
  ));
  const seeThrough = upper.map(beamInspection);
  return (gap,active) => {
    upper.forEach((shoe,i)=>{
      shoe.position.y = .158+gap*(.59+.12*i);
      seeThrough[i](active);
    });
    envelope.forEach(line=>{line.visible=active;});
  };
}

function ionSourceCutaway(source) {
  const cell = group(source,'Sectioned ion-source arc chamber');
  box(cell,'frame',-.332,0,0,.086,.57,.74);
  box(cell,'edge',-.280,0,0,.023,.47,.67);
  const basePlate = rectangle(-.32,.16,.375);
  bore(basePlate,-.057,-.155,.033);
  horizontalPlate(cell,'Arc chamber floor with gas inlet','metal',basePlate,-.290,.086,15);
  const lid = group(cell,'Removable arc chamber cover',-.08,.248,0);
  box(lid,'metal',0,0,0,.50,.085,.74);
  box(lid,'edge',-.012,-.046,0,.413,.03,.66);
  mounts(lid,[-.191,.191],[-.282,.282],.061);
  for (const z of [-.288,.288]) box(cell,'rail',-.295,-.295,z,.43,.092,.10);

  const cathode = group(source,'Ceramic-insulated ion source',0,0,-.363);
  const collar = (parent,color,z,r,wall,l) => {
    const hub = group(parent,'Insulating collar',-.058,0,z);
    hub.rotation.x = Math.PI/2;
    arc(hub,color,0,0,0,r,l,0,tau,wall);
    return hub;
  };
  collar(cathode,'ceramic',-.031,.139,.076,.088);
  collar(cathode,'edge',-.074,.155,.083,.036);
  const emittingFace = disk(cathode,'metal',-.058,0,.018,.266,.066,'z');
  emittingFace.name = 'Indirectly heated cathode face';
  emittingFace.material = paint.metal.clone();
  disk(cathode,'copper',-.058,0,-.068,.164,.109,'z');
  const filamentBay = group(source,'Filament cartridge outside the chamber',-.058,0,-.558);
  for (const x of [-.101,.101]) {
    disk(filamentBay,'ceramic',x,0,-.084,.092,.137,'z');
    disk(filamentBay,'brass',x,0,-.046,.047,.22,'z');
  }
  const coil = Array.from({length:47},(_,i)=>{
    const t = i/46;
    const a = t*tau*5;
    return [t*.188-.094,.057*Math.sin(a),.072+.057*Math.cos(a)];
  });
  tube(filamentBay,'copper',[[-.101,0,.064],...coil,[.101,0,.064]],.013);
  const filament = filamentBay.children.at(-1);
  filament.name = 'External filament winding';
  filament.material = paint.copper.clone();
  const shield = group(filamentBay,'Sectioned filament heat shield',0,0,.02);
  shield.rotation.x = Math.PI/2;
  arc(shield,'edge',0,0,0,.166,.172,Math.PI*.38,Math.PI*1.14,.026);
  const repeller = group(source,'Opposed repeller cartridge',0,0,.363);
  collar(repeller,'ceramic',.025,.139,.076,.084);
  const repellerFace = disk(repeller,'edge',-.058,0,-.026,.266,.063,'z');
  repellerFace.name = 'Arc chamber repeller face';
  disk(repeller,'metal',-.058,0,.097,.156,.149,'z');
  disk(repeller,'brass',-.058,0,.190,.074,.100,'z');

  const electrodes = group(source,'Extraction electrodes');
  function slit(parent,name,x,width,height,boreWidth,boreHeight,depth,color) {
    const form = rectangle(-width,width,height);
    const cut = new THREE.Path().moveTo(-boreWidth,-boreHeight).lineTo(-boreWidth,boreHeight)
      .lineTo(boreWidth,boreHeight).lineTo(boreWidth,-boreHeight).closePath();
    form.holes.push(cut);
    const plate = new THREE.Mesh(extrude(form,depth),paint[color]);
    plate.rotation.y = Math.PI/2;
    plate.position.x = x;
    plate.name = name;
    parent.add(plate);
  }
  slit(cell,'Arc extraction slit plate',.161,.354,.275,.059,.157,.073,'metal');
  slit(electrodes,'Extraction lens plate',.323,.281,.247,.069,.162,.052,'edge');
  slit(electrodes,'Suppression slit plate',.451,.265,.230,.077,.166,.047,'metal');
  slit(electrodes,'Grounded exit slit plate',.593,.248,.218,.084,.173,.059,'edge');
  const holder = group(electrodes,'Extraction frame and insulators');
  for (const y of [-.202,.202]) for (const z of [-.224,.224]) {
    disk(holder,'metal',.501,y,z,.039,.382,'x');
    for (const x of [.395,.547]) disk(holder,'ceramic',x,y,z,.073,.045,'x');
  }
  const exit = group(source,'Grounded beamline flange');
  beamFlange(exit,.86,.555,.62);
  box(source,'frame',.67,-.29,0,.48,.089,.53);

  const inlet = tube(cell,'blue',[
    [-.432,-.353,-.155],[-.231,-.353,-.155],[-.088,-.353,-.155],
    [-.057,-.286,-.155],[-.057,-.161,-.155],
  ],.029);
  arc(cell,'metal',-.057,-.276,-.155,.033,.059,0,tau,.023);
  const gas = Array.from({length:4},(_,i)=>{
    const drop = mesh(cell,'dot','blue',0,0,0,.041,.041,.041);
    drop.name = 'Source gas tracer '+i;
    return drop;
  });
  const electron = Array.from({length:9},(_,i)=>{
    const drop = mesh(cell,'dot','lavender',0,0,0,.035,.035,.035);
    drop.name = 'Arc electron tracer '+i;
    return drop;
  });
  const ions = Array.from({length:9},(_,i)=>{
    const drop = mesh(source,'dot','lime',0,0,0,.043,.043,.043);
    drop.name = 'Extracted ion tracer '+i;
    return drop;
  });
  const glow = new THREE.MeshBasicMaterial({color:0xb365e8,opacity:.22,transparent:true,depthWrite:false});
  const column = mesh(cell,'dot',glow,-.059,0,0,.255,.245,.610);
  column.name = 'Arc plasma column';
  return (p,gap,active)=>{
    filamentBay.position.z = -.558-.59*gap;
    cathode.position.z = -.363-.31*gap;
    repeller.position.z = .363+.42*gap;
    electrodes.position.x = .38*gap;
    exit.position.x = .42*gap;
    lid.visible = !active;
    lid.position.y = .248+.39*gap;
    const heating = active && p > .065 && p < .96;
    const arcOn = active && p > .225 && p < .925;
    const extracting = active && p > .395 && p < .865;
    filament.material.emissive.setHex(heating ? 0xc66218 : 0);
    emittingFace.material.emissive.setHex(arcOn ? 0x5a2393 : 0);
    column.visible = arcOn;
    const phaseAt = (speed,i,count) => (p*speed+i/count)%1;
    gas.forEach((dot,i)=>{
      dot.visible = active && p > .135 && p < .90;
      if (dot.visible) inlet.getPoint(phaseAt(2.6,i,gas.length),dot.position);
      else dot.position.set(0,0,0);
    });
    electron.forEach((dot,i)=>{
      dot.visible = arcOn;
      const t = phaseAt(1.8,i,electron.length);
      const drift = 1-Math.abs(1-2*t);
      dot.position.set(-.058+.052*Math.sin(t*tau*2+i),.051*Math.cos(t*tau*2+i),-.306+.600*drift);
    });
    ions.forEach((dot,i)=>{
      dot.visible = extracting;
      const travel = phaseAt(2.45,i,ions.length);
      dot.position.set(-.037+1.16*travel,.112*Math.sin(i*2.4)*(1-.68*travel),.027*Math.cos(i*2.4)*(1-.68*travel));
    });
  };
}

function implantTransfer(terminal,endY,waferX) {
  const home=-1.67;
  const housing=group(terminal,'Implant terminal handling module',waferX,endY,0);
  const gate=group(housing,'Implant transfer slit gate',0,0,-1.06);
  box(gate,'frame',0,0,0,.11,1.31,.083);
  for(const side of [-1,1]) {
    box(housing,'edge',side*.18,0,-1.06,.11,1.35,.21);
    box(housing,'frame',0,side*.64,-1.06,.46,.10,.22);
  }
  for(const z of [-1.82,-1.31])box(housing,'metal',.20,-.67,z,.35,.1,.40);
  box(housing,'rail',.23,-.59,-1.43,.13,.085,.87);
  const shuttle=group(housing,'Implant transfer fork',-.09,-.56,home);
  box(shuttle,'frame',.18,-.065,0,.42,.08,.59);
  for(const side of [-1,1]) {
    box(shuttle,'metal',.05,.086,side*.25,.072,.23,.083);
    const pad=box(shuttle,'ceramic',0,.56-Math.sqrt(.575**2-.20**2)-.023,side*.20,.072,.046,.072);
    pad.name=side===1?'Implant fork edge pad':'Implant opposite edge pad';
  }
  const dock=group(terminal,'Implant handoff datum',waferX,endY,0);
  dock.userData.transferHeight=0;
  const waferTarget=point(0,0,0);
  return (phase,gap,selected,sample)=>{
    const travel=phase<=.50 ? phase*2 : (1-phase)*2;
    const reach=step(travel,.20,.76);
    const approach=step(travel,.75,.89);
    const withdraw=step(travel,.88,1);
    gate.position.x=.31*(step(travel,.07,.19)-step(travel,.90,1));
    shuttle.position.x=-.09+.13*approach-.25*withdraw;
    shuttle.position.z=selected?home*(1-reach+withdraw):home;
    housing.position.y=endY+.24*gap;
    if(selected){
      waferTarget.set(waferX-.09*(1-approach),endY+dock.userData.transferHeight,home*(1-reach));
      sample.position.copy(sample.parent.worldToLocal(terminal.localToWorld(waferTarget)));
    }
  };
}

function implantAngleMonitor(terminal,endY) {
  const mount=group(terminal,'Implant vertical angle monitor',-.315,endY,0);
  const plates=[-.065,.065].map((x,i)=>{
    const slit=group(mount,i?'Implant vertical exit slit':'Implant vertical entry slit',x,0,0);
    for(const side of [-1,1])box(slit,'metal',0,side*.061,0,.022,.088,.22);
    for(const side of [-1,1])box(slit,'rail',0,0,side*.105,.027,.21,.026);
    return slit;
  });
  box(mount,'copper',.10,0,0,.025,.17,.20);
  const witness=box(mount,'lime',.085,0,0,.016,.050,.060);
  return (t,active,gap,selected)=>{
    mount.visible=selected;
    mount.position.x=-.315-.42*gap;
    mount.rotation.z=.18*(1-step(t,.17,.80));
    plates[0].position.x=-.065-.12*gap;
    plates[1].position.x=.065+.10*gap;
    witness.visible=active&&Math.abs(mount.rotation.z)<.012&&Math.abs(plates[1].position.y)<.016;
  };
}

function implantDoseMap(sample) {
  const record=group(sample,'Implant dose profile');
  record.userData.lateralSlope=.028;
  record.userData.verticalSlope=.022;
  const sites=[-.27,0,.27].flatMap((y,row)=>[-1,0,1].map(column=>[(row%2?-1:1)*column*.28,y]));
  const cells=sites.map(([z,y],i)=>{
    const cell=box(record,'lime',y,.047,z,.119,.010,.119);
    cell.name='Implant dose zone '+i;
    cell.material=cell.material.clone();
    cell.material.emissive.setHex(0x233f1b);
    return cell;
  });
  return (t,active,gap,selected)=>{
    const sweep=9*step(t,.02,.91);
    record.visible=selected;
    record.position.y=.26*gap;
    for(const [i,cell] of cells.entries()) {
      const [z,y]=sites[i];
      const dose=(1+z*record.userData.lateralSlope+y*record.userData.verticalSlope)*THREE.MathUtils.clamp(sweep-i,0,1);
      cell.userData.normalizedDose=dose;
      cell.visible=selected&&(!active||dose>0);
      cell.material.emissiveIntensity=dose;
    }
    return sites[Math.min(8,Math.floor(sweep))];
  };
}

// Fig. 1 of Vanderberg et al. depicts the Purion H direct-drive SCARA.
// Each modeled joint turns behind the fixed-X wafer plane. The wrist counter-
// rotates to keep the chuck face square to the incident beam.
function implantScanArm(terminal, scanCenterY) {
  const shoulder = group(terminal, 'Purion SCARA base joint', .72, scanCenterY, -.89);
  const upperLength = .77;
  const lowerLength = .72;
  const upper = group(shoulder, 'Direct-drive upper scan link');
  const elbow = group(upper, 'Direct-drive elbow joint', -.11, 0, upperLength);
  const wrist = group(elbow, 'SCARA wrist tilt housing', -.11, 0, lowerLength);
  const datum = group(wrist, 'SCARA chuck attachment datum', -.45, 0, 0);
  box(shoulder,'frame',.15,0,-.14,.205,.61,.49);
  for (const z of [-.268,.043]) {
    for (const y of [-.211,.211]) disk(shoulder,'metal',.039,y,z,.048,.045,'x','pin');
  }
  disk(shoulder,'edge',.05,0,0,.516,.15,'x');
  for (const [joint,length] of [[upper,upperLength],[elbow,lowerLength]]) {
    disk(joint,'metal',-.01,0,0,.456,.194,'x');
    disk(joint,'edge',-.122,0,0,.300,.047,'x');
    disk(joint,'rail',-.155,0,0,.157,.041,'x');
    box(joint,'edge',-.025,0,length*.48,.145,.251,length*.94);
    box(joint,'metal',-.107,0,length*.51,.045,.161,length*.85);
    for(const z of [.19,length-.19]) disk(joint,'frame',-.138,0,z,.034,.020,'x','pin');
  }
  disk(wrist,'frame',-.061,0,0,.42,.19,'x');
  disk(wrist,'metal',-.222,0,0,.35,.169,'x');
  disk(wrist,'rail',-.359,0,0,.255,.115,'x');
  disk(wrist,'metal',-.420,0,0,.281,.062,'x');
  return target => {
    const y = target.y - shoulder.position.y;
    const z = target.z - shoulder.position.z;
    const dSquared = y*y + z*z;
    const bend = -Math.acos(THREE.MathUtils.clamp((dSquared - upperLength**2 - lowerLength**2) /
      (2*upperLength*lowerLength),-1,1));
    const lift = Math.atan2(y,z) - Math.atan2(lowerLength*Math.sin(bend), upperLength + lowerLength*Math.cos(bend));
    upper.rotation.x = -lift;
    elbow.rotation.x = -bend;
    wrist.rotation.x = lift+bend;
    return datum;
  };
}

function implantMatchingLenses(parent,y,z) {
  const body = group(parent, 'Quadrupole doublet between analyzer and scanner', .031, y, z);
  for (const x of [.02,.121]) {
    const lens = group(body, 'Four-pole matching lens', x);
    const yoke = group(lens,'Quadrupole yoke ring');
    yoke.rotation.z = Math.PI/2;
    arc(yoke,'edge',0,0,0,.203,.060,0,tau,.062);
    for (const a of [0,tau/4,tau/2,3*tau/4]) {
      const pole = group(lens, 'Magnetic yoke pole');
      pole.rotation.x = a;
      box(pole,'metal',0,.201,0,.081,.083,.095);
      box(pole,'copper',0,.226,0,.087,.062,.141);
    }
  }
}

// Fig. 4 shows the final enclosure protecting the scan mechanism and an
// electron-flood cavity underneath; the chamber wall is sectioned here.
function implantBeamTunnel(terminal,endY) {
  const tunnel = group(terminal, 'Sectioned process beam tunnel', -.267, endY, 0);
  for (const z of [-.84,.84]) {
    box(tunnel,'edge',-.022,-.057,z,.323,.279,.066);
    box(tunnel,'metal',-.006,.091,z,.355,.082,.153);
    for (const x of [-.13,.13]) disk(tunnel,'rail',x,.142,z,.049,.041,'y','pin');
  }
  const floor = rectangle(-.181,.119,.835);
  bore(floor,-.018,0,.075);
  horizontalPlate(tunnel,'Beam tunnel floor with electron flood aperture','metal',floor,-.195,.052,16);
  const flood = group(tunnel, 'Shielded electron flood assembly',-.018,-.373,0);
  arc(flood,'edge',0,0,0,.088,.32,0,tau,.072);
  arc(flood,'ceramic',0,.131,0,.075,.057,0,tau,.0315);
  arc(flood,'metal',0,.159,0,.075,.038,0,tau,.0725);
  disk(flood,'metal',0,-.22,.087,.141,.20,'z');
  tube(flood,'orange',[[0,-.22,.196],[0,-.25,.27],[-.07,-.32,.37],[-.31,-.45,.45]],.027);
}

function makeImplant() {
  const root = group(null, 'IM-09 · Ion implantation');
  const shell = implantCover(root);
  base(root, 7.7, 4.0);
  box(root,'frame',-1.17,.26,-2.382,2.64,.26,.84);
  box(root,'rail',-1.17,.41,-2.382,2.54,.078,.84);
  for (const x of [-2.28,-.06]) disk(root,'rubber',x,.10,-2.62,.34,.17);
  const beamY = 1.88;
  const beamZ = .45;
  const analyzer = implantAnalyzer(root,beamY,beamZ);
  const source = group(root,'Source and extraction stack',...analyzer.sourceAt);
  source.rotation.y = -analyzer.turn;
  cabinet(source,-.21,-1.02,0,1.05,.83,.95,'orange');
  for (const z of [-.32,.32]) {
    box(source,'rail',-.21,-.47,z,.64,.30,.11);
    box(source,'metal',-.21,-.62,z,.74,.09,.20);
    mounts(source,[-.45,.03],[z],-.56);
  }
  const ionSource = ionSourceCutaway(source);
  implantMatchingLenses(root,beamY,beamZ);
  const scan = implantScanner(root,beamY,beamZ);
  const endY = beamY-.235;
  const energyFilter = group(root,'Deceleration gap and angular energy filter',2.41,beamY,beamZ);
  const upperFilter = group(energyFilter,'Upper angular filter electrode');
  for (const x of [-.172,-.096]) {
    for (const side of [-1,1]) {
      box(energyFilter,'ceramic',x,side*.105,0,.030,.062,1.66);
      box(energyFilter,'steel',x,side*.156,0,.037,.042,1.74);
    }
  }
  const lowerPlate = box(energyFilter,'copper',.032,-.215,0,.249,.038,1.65);
  lowerPlate.rotation.z = -.66;
  box(upperFilter,'copper',.032,.072,0,.249,.038,1.65).rotation.z = -.58;
  box(energyFilter,'rubber',.177,.029,0,.072,.137,1.65).name = 'Undeflected neutral catcher';
  for (const z of [-.859,.859]) box(energyFilter,'rail',.004,-.064,z,.37,.51,.077);
  const rejectedNeutral = beamLine(energyFilter,'Neutral path through deceleration gap','orange',
    [point(-.202,0,0),point(.141,0,0)],.85);
  rejectedNeutral.frustumCulled = false;
  const neutralPositions = rejectedNeutral.geometry.attributes.position;
  const neutral = mesh(energyFilter,'dot','orange',0,0,0,.052,.052,.052);
  neutral.name = 'Undeflected neutral witness';
  const vacuum = pump(root, .96, .99, .46, .66);
  tube(root, 'metal', [[.97,.98,.47], [.97,1.14,.47], [.62,1.32,.47], [.60,1.57,.44]], .086);
  tube(root, 'blue', [[1.15,.76,.58],[1.55,.64,.14],[1.84,.62,-.76],[2.21,.65,-1.39]], .056);
  const terminal = group(root, 'Wafer end station', 2.9, 0, .45);
  cabinet(root, 2.65, 1.00, -1.23, 1.08, 1.1, .84);
  box(terminal, 'edge', 0, .89, 0, 1.40, .83, 1.92);
  box(terminal, 'rail', .86, 1.73,-.90,.17,1.72,.36);
  const carriage = group(terminal, 'Linear wafer stage', .05, endY, 0);
  disk(carriage, 'edge', 0, 0, 0, 1.23, .26, 'x');
  const sample = wafer(carriage, -.155, 0, 0, 1.15, 'x');
  sample.name = 'Implant wafer';
  const surface = sample.children[1];
  const waferFaceX = sample.position.x-surface.position.y-surface.scale.y/2;
  const waferRadius = surface.scale.x/2;
  const loading=implantTransfer(terminal,endY,carriage.position.x+sample.position.x);
  const angleMonitor=implantAngleMonitor(terminal,endY);
  const doseMap=implantDoseMap(sample);
  const scanArm = implantScanArm(terminal,endY);
  scanArm(carriage.position);
  implantBeamTunnel(terminal,endY);
  const cupX = -.25;
  const cupOffset = .71;
  const doseCups = [-1,1].map(side => {
    const z = side * cupOffset;
    const cup = group(terminal, side < 0 ? 'Negative-side Faraday cup' : 'Positive-side Faraday cup', cupX, endY, z);
    cup.rotation.z = Math.PI / 2;
    disk(cup, 'edge', 0, -.095, 0, .21, .10);
    arc(cup, 'ceramic', 0, -.004, 0, .083, .080, 0, tau, .034);
    arc(cup, 'metal', 0, .043, 0, .083, .037, 0, tau, .036);
    const collector = disk(cup, 'copper', 0, -.050, 0, .155, .02);
    collector.name = 'Faraday collector electrode';
    const hit = disk(cup, 'lime', 0, .016, 0, .087, .018, 'y', 'pin');
    hit.name = side < 0 ? 'Negative side current sample' : 'Positive side current sample';
    tube(terminal, 'copper', [[cupX + .10,endY,z],[.03,endY-.18,z],[.38,1.36,z],[.43,1.13,z*.71]], .033);
    return hit;
  });
  const dumpX = .40;
  box(terminal, 'rubber', dumpX + .08, endY, 0, .17, .33, 1.72);
  box(terminal, 'ceramic', dumpX, endY, 0, .048, .16, 1.58);
  const waferHit = disk(terminal, 'lime', 0, endY, 0, .061, .012, 'x', 'pin');
  waferHit.name = 'Wafer scan spot';
  const scanPath = new THREE.BufferGeometry();
  const scanPositions = new THREE.BufferAttribute(new Float32Array(126), 3);
  scanPath.setAttribute('position', scanPositions);
  const scanTrace = new THREE.Line(scanPath, new THREE.LineBasicMaterial({
    color: palette.lime, transparent: true, opacity: .65,
  }));
  scanTrace.frustumCulled = false;
  scanTrace.name = 'Terminal scan beam';
  terminal.add(scanTrace);
  const movingBeam = Array.from({length:14},()=>mesh(terminal,'dot','lime',0,0,0,.041,.041,.041));
  tube(terminal, 'orange', [[.49,1.38,-.57],[.57,1.14,-.72],[.20,.67,-.86], [-.37,.69,-1.22]], .064);
  return {
    root, shell,
    assemblies: [
      {
        ...focus('间接加热阴极与离子引出', '灯丝在弧腔外加热阴极。电子在阴极与反射极之间运动，离子从侧缝经过引出、抑制和接地极。', analyzer.sourceAt.x+.10,beamY,analyzer.sourceAt.z+.07),
        view:point(1.88,2.56,-2.67),
      },
      {
        ...focus('110° 分析磁铁与解析狭缝','不同轨迹随弯道分开。绿色束流通过中心狭缝，橙色轨迹碰到两侧石墨挡片。',-1.02,beamY,-.25),
        view:point(.48,3.24,3.68),
      },
      {
        ...focus('四极聚焦、扫描与平行校正','两组四极镜先整形束斑。扫描磁铁把束流扫成扇形，之后的两段磁铁以相反方向偏转，使束流平行出射。',1.05,beamY,.48),
        view:point(-.63,2.98,3.70),
      },
      {
        ...focus('双连杆承片台与剂量监测', '合格束流经屏蔽束道进入终端。双连杆带动晶圆上下扫描并保持片面朝向束流，两侧法拉第杯在片外取样。', 2.59, endY, .45),
        view: point(4.21, 3.00, 5.15),
      },
      {
        ...focus('全束线与末端能量筛选','从离子源追踪到选质狭缝、两级校正和能量筛选。绿色束流向下偏转，橙色直行中性粒子被挡住。',.12,beamY,.11),
        view:point(-.31,5.1,7.59),
      },
      {
        ...focus('终端传片、落座与退叉','狭缝阀打开后托叉沿导向送片。片面与终端基准合拢后，托叉撤回，离开前关阀。',2.79,1.45,-.17),
        view:point(-4.0,3.6,4.2),
      },
      {
        ...focus('纵向束角与双狭缝','转动两道窄缝，比较收集极前的束线方向与纵向基准。量规位置为模拟值。',2.64,endY,.45),
        view:point(-3.8,2.6,3.8),
      },
      {
        ...focus('九点剂量轮廓','按三条扫描带读出各点的归一化注入剂量。亮度表示模拟剂量。',2.75,endY,.45),
        view:point(-4.5,2.25,4.2),
      },
    ],
    animate(index, mode, phase) {
      const t = live(mode, phase);
      const gap = apart(mode, phase);
      const whole = index === 4;
      const beamOn = mode === 'run';
      const handling = index===5&&mode!=='shell';
      const angular= index===6&&mode!=='shell';
      const dose= index===7&&mode!=='shell';
      const verticalTest = angular&&beamOn;
      const doseTest = dose&&beamOn;
      const [doseZ,doseY]=doseMap(t,doseTest,dose?gap:0,dose);
      ionSource(index === 0 ? t : whole ? .55 : 0,index === 0 ? gap : 0,beamOn && (index === 0 || whole));
      analyzer.animate(index === 1 || whole ? t : 0,index === 1 ? gap : 0,beamOn && (index === 1 || whole));
      vacuum.rotation.y = index === 2 ? tau * 3 * t : 0;
      const scanHeight = index===3||whole ? .42*Math.sin(t*tau)+.62*gap : 0;
      carriage.position.y = endY+(doseTest ? -doseY : scanHeight);
      scanArm(carriage.position);
      sample.position.set(-.155,0,0);
      loading(t,handling?gap:0,handling,sample);
      angleMonitor(t,verticalTest,angular?gap:0,angular);
      for (const reading of doseCups) reading.parent.position.x = cupX-(index === 3 ? .32*gap : 0);
      const scanning = (index===3||whole)&&beamOn||verticalTest||doseTest;
      const showScan = index === 2 && beamOn;
      scan(index === 2 ? gap : 0,showScan || (whole && beamOn));
      const lateral = verticalTest?0:doseTest?doseZ:-cupOffset*Math.cos(t*tau*4);
      upperFilter.position.y = whole ? .48*gap : 0;
      rejectedNeutral.visible = neutral.visible = scanning;
      const neutralZ = scanning ? lateral : 0;
      neutralPositions.setZ(0,neutralZ);
      neutralPositions.setZ(1,neutralZ);
      neutralPositions.needsUpdate = true;
      neutral.position.set(scanning ? -.202+.343*((t*3)%1) : 0,0,neutralZ);
      const yAt = x => beamY-.235*step(x,2.32,2.55);
      const relativeY = endY - carriage.position.y;
      const hitsWafer = Math.hypot(relativeY, lateral) <= waferRadius;
      const hitsCup = Math.abs(Math.abs(lateral) - cupOffset) < .08;
      const endX = verticalTest?-.215:hitsCup?cupX+.04:hitsWafer?carriage.position.x+waferFaceX:dumpX-.025;
      waferHit.visible = scanning&&hitsWafer&&!verticalTest;
      waferHit.position.set(endX - .013, endY, lateral);
      doseCups[0].visible = scanning && hitsCup && lateral < 0;
      doseCups[1].visible = scanning && hitsCup && lateral > 0;
      scanTrace.visible = scanning || showScan;
      const startX = .25-terminal.position.x;
      const finishX = showScan ? 2.48-terminal.position.x : endX;
      for (let i = 0; i < scanPositions.count; i++) {
        const x = THREE.MathUtils.lerp(startX,finishX,i/(scanPositions.count-1));
        scanPositions.setXYZ(i,x,yAt(x+terminal.position.x),implantScanOffset(x+terminal.position.x,lateral));
      }
      scanPositions.needsUpdate = true;
      movingBeam.forEach((dot,i)=>{
        const x = THREE.MathUtils.lerp(startX,finishX,(t*2.4+i/movingBeam.length)%1);
        dot.visible = scanTrace.visible;
        dot.position.set(x,yAt(x+terminal.position.x),implantScanOffset(x+terminal.position.x,lateral));
      });
    },
  };
}

export function buildCutaway(id) {
  if (id === 'DP-02') return makeDeposition();
  if (id === 'ET-04') return makeEtch();
  if (id === 'IM-09') return makeImplant();
  throw new RangeError('Unknown vacuum-tool workshop ' + id);
}
