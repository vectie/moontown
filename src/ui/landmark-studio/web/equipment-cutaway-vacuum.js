import * as THREE from 'three';

// Functional assembly studies based on Lam VECTOR/Kiyo and published
// Applied Materials and Axcelis beamline diagrams. Layouts are representative.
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

function beamFlange(parent, x, diameter) {
  const radius = diameter / 2;
  const face = new THREE.RingGeometry(radius * .59, radius, 28);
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

function envelope(parent, width, height, depth) {
  const shell = group(parent, 'Service panels');
  const y = .47 + height / 2;
  box(shell, 'shell', 0, y + height / 2, 0, width, .16, depth);
  for (const x of [-width / 2, width / 2]) box(shell, 'shell', x, y, 0, .12, height, depth);
  box(shell, 'shell', 0, y, -depth / 2, width, height, .13);
  for (const x of [-width * .33, 0, width * .33]) {
    const pz = depth / 2;
    box(shell, 'shell', x, y, pz, width * .31, height, .14);
    box(shell, 'glass', x, y + height * .165, pz + .079, width * .22, height * .33, .035);
    box(shell, 'metal', x + width * .12, y - .24, pz + .113, .043, .33, .072);
  }
  return shell;
}

function wafer(parent, x, y, z, diameter, axis = 'y') {
  const puck = group(parent, 'Wafer', x, y, z);
  disk(puck, 'rubber', 0, 0, 0, diameter, .044);
  disk(puck, 'wafer', 0, .03, 0, diameter * .97, .024);
  box(puck, 'ceramic', 0, .048, diameter * .435, .057, .015, .06);
  if (axis === 'x') puck.rotation.z = -Math.PI / 2;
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

function makeDeposition() {
  const root = group(null, 'DP-02 · Deposition platform');
  const shell = envelope(root, 7.15, 2.96, 4.61);
  base(root, 7.34, 4.8);
  const body = group(root, 'Shared vacuum chamber', .97, 0, 0);
  disk(body, 'frame', 0, .75, 0, 3.98, .60);
  disk(body, 'metal', 0, 1.05, 0, 4.02, .14);
  arc(body, 'rail', 0, 1.48, 0, 1.92, .86, Math.PI * .56, Math.PI * .95, .14);
  flange(body, 0, 1.04, 0, 4.02, 'y', 'metal', false);
  const carousel = group(body, 'Indexing rotor', 0, 1.18, 0);
  disk(carousel, 'edge', 0, .02, 0, 3.12, .16);
  disk(carousel, 'metal', 0, .15, 0, .59, .14);
  flange(carousel, 0, .15, 0, .57, 'y', 'ceramic', false);
  const heads = group(body, 'Gas showerheads and manifold', 0, 2.18, 0);
  const cups = [[0, 1.12], [1.12, 0], [0, -1.12], [-1.12, 0]];
  const front = group(carousel, 'Leading heated chuck', 0, 0, 1.12);
  const lifted = group(front, 'Pin lift and wafer', 0, .22, 0);
  const gas = [];
  let receivingWafer;
  for (const [index, [x, z]] of cups.entries()) {
    const station = index === 0 ? front : group(carousel, 'Station ' + (index + 1), x, 0, z);
    disk(station, index === 0 ? 'copper' : 'olive', 0, .15, 0, 1.04, .17);
    disk(station, 'ceramic', 0, .24, 0, .98, .074);
    for (const a of [0, tau / 3, tau * 2 / 3]) disk(station, 'frame', Math.sin(a) * .31, .283, Math.cos(a) * .31, .07, .04);
    if (index === 0) {
      for (const a of [0, tau / 3, tau * 2 / 3]) disk(lifted, 'metal', Math.sin(a) * .31, -.035, Math.cos(a) * .31, .059, .17);
      wafer(lifted, 0, .081, 0, .84);
    } else {
      const cargo = wafer(station, 0, .286, 0, .84);
      if (index === 3) receivingWafer = cargo;
    }
    disk(heads, 'edge', x, 0, z, 1.07, .19);
    disk(heads, 'ceramic', x, -.126, z, .94, .075);
    flange(heads, x, .105, z, 1.06, 'y', 'metal', false);
    disk(heads, 'rail', x, .23, z, .31, .33);
    tube(heads, 'brass', [[x, .41, z], [x, .58, z], [x + .12, .65, z - .12], [x + .12, .65, -1.72]]);
    for (const a of [0, tau / 4, tau / 2, tau * 3 / 4]) {
      const gx = x + Math.sin(a) * .27;
      const gz = z + Math.cos(a) * .27;
      disk(heads, 'rail', gx, -.171, gz, .043, .02, 'y', 'pin');
      gas.push(mesh(heads, 'dot', 'lime', gx, -.21, gz, .062, .084, .062));
    }
  }
  box(heads, 'frame', 0, .67, -1.76, 2.92, .18, .18);
  for (const x of [-1.70, 1.70]) box(body, 'rail', x, 2.10, -1.7, .14, 2.02, .15);
  cabinet(root, -2.72, .89, -1.6, .97, .9, .61);
  box(root, 'metal', -2.51, 1.20, 0, 1.28, .38, 1.08);
  box(root, 'rail', -2.52, 1.36, -.52, 1.43, .29, .10);
  mounts(root, [-3.09, -1.96], [-.46, .45], 1.41);
  const blade = group(root, 'Wafer paddle and load', -2.63, 1.45, 0);
  box(blade, 'edge', -.05, -.068, 0, 1.0, .067, .26);
  const incomingWafer = wafer(blade, .48, .035, 0, .84);
  const shutter = transferGate(root, -1.43, 1.29);
  tube(root, 'teal', [[-.39, .65, -1.48], [-.98, .63, -1.51], [-1.58, .63, -1.51], [-2.73, .66, -1.33]], .083);
  return {
    root, shell,
    assemblies: [
      focus('装载与隔离阀', '阀片上抬后，平移托臂才把晶圆送进共用真空腔。', -1.83, 1.47, .08),
      focus('四工位转位台', '转盘和晶圆托座同步分度，固定在上方的喷淋盘保持原位。', .97, 1.33, .1),
      focus('气体分配总成', '独立供气支管接到四个喷淋盘。点流动画表示工艺气体向下分配。', .97, 2.48, .24),
      focus('加热承片与顶针', '陶瓷承片台与加热底座叠装，顶针抬起晶圆以留出传片间隙。', .97, 1.49, 1.14),
    ],
    animate(index, mode, phase) {
      const t = live(mode, phase);
      const gap = apart(mode, phase);
      shutter.position.y = index === 0 ? .55 * wave(t) + .79 * gap : 0;
      blade.position.x = -2.63 + (index === 0 ? 2.00 * (step(t, .2, .48) - step(t, .60, .82)) - .66 * gap : 0);
      const loading = index === 0 && mode === 'run';
      incomingWafer.visible = !loading || t < .55;
      receivingWafer.visible = !loading || t >= .55;
      carousel.rotation.y = index === 1 ? Math.PI / 2 * step(t, .18, .69) : 0;
      carousel.position.y = 1.18 + (index === 1 ? .68 * gap : 0);
      heads.position.y = 2.18 + (index === 2 ? .93 * gap : index === 1 ? .38 * gap : 0);
      front.position.y = index === 3 ? .60 * gap : 0;
      lifted.position.y = .22 + (index === 3 ? .24 * wave(t) + .24 * gap : 0);
      gas.forEach((dot, i) => {
        const fall = (t * 2.32 + i * .22) % 1;
        dot.position.y = -.205 - .39 * fall;
        dot.visible = index === 2 && mode === 'run';
      });
    },
  };
}

function makeEtch() {
  const root = group(null, 'ET-04 · Plasma etch');
  const shell = envelope(root, 7.18, 3.64, 4.48);
  base(root, 7.4, 4.64);
  const x = .38;
  const chamber = group(root, 'Symmetric chamber', x);
  disk(chamber, 'frame', 0, .68, 0, 3.03, .45);
  disk(chamber, 'edge', 0, .95, 0, 3.12, .20);
  arc(chamber, 'rail', 0, 1.47, 0, 1.39, 1.02, Math.PI * .53, Math.PI * .96, .12);
  flange(chamber, 0, 1.02, 0, 3.08, 'y', 'metal', false);
  for (const u of [-1.37, 1.37]) {
    box(chamber, 'edge', u, 2.2, -1.05, .14, 2.36, .14);
    mounts(chamber, [u], [-1.17, -.93], 1.06);
  }
  const electrode = group(chamber, 'Inductive source lid', 0, 2.32, 0);
  disk(electrode, 'metal', 0, .04, 0, 2.95, .17);
  disk(electrode, 'ceramic', 0, -.095, 0, 2.68, .15);
  flange(electrode, 0, .137, 0, 2.94, 'y', 'ceramic', false);
  const antennaPath = [];
  for (let i = 0; i <= 48; i++) {
    const r = .18 + 1.0 * i / 48;
    const a = i / 48 * tau * 2.35;
    antennaPath.push([r * Math.sin(a), .24, r * Math.cos(a)]);
  }
  tube(electrode, 'copper', antennaPath, .052);
  disk(electrode, 'ceramic', 0, .26, 0, .25, .34);
  disk(electrode, 'edge', 0, .47, 0, .29, .10);
  tube(electrode, 'copper', [[0,.49,0], [-.15,.70,-.22], [-.85,.73,-.88], [-1.62,.47,-1.66]], .062);
  cabinet(root, -1.22, 2.75, -1.63, .97, .84, .68, 'lavender');
  const chuck = group(chamber, 'Electrostatic chuck', 0, 1.16, 0);
  disk(chuck, 'teal', 0, -.07, 0, 1.71, .22);
  disk(chuck, 'ceramic', 0, .095, 0, 1.62, .116);
  const ring = group(chamber, 'Replaceable edge ring', 0, 1.255, 0);
  arc(ring, 'olive', 0, 0, 0, .655, .11, 0, tau, .22);
  const pins = group(chuck, 'Three lift pins', 0, .12, 0);
  for (let i = 0; i < 3; i++) {
    const a = i * tau / 3;
    disk(pins, 'metal', Math.sin(a) * .46, 0, Math.cos(a) * .46, .061, .24);
  }
  const chamberWafer = wafer(pins, 0, .072, 0, 1.26);
  const glowMaterial = new THREE.MeshBasicMaterial({ color: 0xd273ff, opacity: .21, transparent: true, depthWrite: false });
  const plasma = disk(chamber, glowMaterial, 0, 1.84, 0, 2.17, .22);
  const particles = Array.from({ length: 16 }, (_, index) => {
    const a = index * 2.39996;
    const r = Math.sqrt(index / 16) * .67;
    return mesh(chamber, 'dot', 'purple', r * Math.cos(a), 1.76, r * Math.sin(a), .038, .11, .038);
  });
  const shutter = transferGate(root, -1.24, 1.26, 0);
  shutter.parent.scale.z = 1.48;
  box(root, 'frame', -2.32, .91, 0, 1.62, .59, 1.34);
  box(root, 'rail', -2.32, 1.21, 0, 1.59, .09, 1.37);
  const fork = group(root, 'Load fork', -2.77, 1.33, 0);
  for (const z of [-.14, .14]) box(fork, 'metal', .42, 0, z, 1.08, .046, .091);
  const loadingWafer = wafer(fork, .65, .023, 0, 1.26);
  mounts(root, [-3.03, -1.60], [-.59, .59], 1.29);
  const exhaust = group(root, 'Exhaust and throttle mount', 2.63, .64, -.40);
  const rotor = pump(exhaust, 0, .08, 0, .78);
  disk(exhaust, 'frame', 0, -.114, 0, .93, .15);
  tube(root, 'edge', [[1.20,.60,-.42], [1.85,.58,-.42], [2.27,.58,-.42], [2.57,.66,-.42]], .13);
  const valve = group(root, 'Butterfly throttle', 1.98, .64, -.40);
  flange(valve, 0, 0, 0, .39, 'x', 'metal', false);
  const throttle = disk(valve, 'copper', 0, 0, 0, .28, .032, 'x');
  disk(valve, 'metal', 0, .23, 0, .087, .26);
  tube(root, 'blue', [[2.66,.61,-.74], [2.66,.52,-1.02], [2.66,.53,-1.83], [2.10,.61,-1.83]], .054);
  cabinet(root, 2.71, 1.19, -1.45, .78, 1.31, .78, 'blue');
  tube(root, 'orange', [[2.57,1.36,-1.15], [2.43,1.43,-1.03], [1.85,1.02,-.89], [1.51,1.02,-.56]]);
  return {
    root, shell,
    assemblies: [
      focus('狭缝阀与传片臂', '阀片抬起后，传片叉穿过狭缝，送片后撤回。', -1.65, 1.43, .06),
      focus('感应线圈与介质盖', '射频线圈在介质盖外耦合能量。腔内高亮表示等离子体。', .38, 2.03, -.02),
      focus('静电吸盘与边缘环', '吸盘承托晶圆，周围的边缘环影响晶圆边缘的工艺环境。顶针只在装卸时抬片。', .38, 1.30, .18),
      focus('真空泵与节流阀', '涡轮泵提供抽气，蝶形阀调整抽气通道的开度。', 2.21, .77, -.32),
    ],
    animate(index, mode, phase) {
      const t = live(mode, phase);
      const gap = apart(mode, phase);
      shutter.position.y = index === 0 ? .63 * wave(t) + .78 * gap : 0;
      fork.position.x = -2.77 + (index === 0 ? 2.50 * (step(t, .26, .45) - step(t, .56, .76)) - .54 * gap : 0);
      const loading = index === 0 && mode === 'run';
      loadingWafer.visible = !loading || t < .53;
      chamberWafer.visible = !loading || t >= .53;
      electrode.position.y = 2.32 + (index === 1 ? .92 * gap : index === 2 ? .40 * gap : 0);
      ring.position.y = 1.255 + (index === 2 ? .52 * gap : 0);
      pins.position.y = .12 + (index === 2 ? .25 * wave(t) + .11 * gap : 0);
      rotor.rotation.y = index === 3 ? tau * 3 * t : 0;
      exhaust.position.y = .64 + (index === 3 ? .35 * gap : 0);
      throttle.rotation.set(0, index === 3 ? .84 * wave(t) : 0, Math.PI / 2);
      plasma.visible = index === 1 && mode === 'run';
      glowMaterial.opacity = .12 + .20 * wave(t);
      particles.forEach((dot, i) => {
        dot.visible = plasma.visible;
        dot.position.y = 2.02 - .55 * ((t * 2.2 + i * .321) % 1);
      });
    },
  };
}

function makeImplant() {
  const root = group(null, 'IM-09 · Ion implantation');
  const shell = envelope(root, 7.52, 3.1, 3.85);
  base(root, 7.7, 4.0);
  const beamY = 1.88;
  const source = group(root, 'Source and extraction stack', -2.78, beamY, -.45);
  cabinet(root, -2.97, .86, -.45, 1.05, .83, .95, 'orange');
  for (const z of [-.77, -.13]) {
    box(root, 'rail', -2.99, 1.41, z, .64, .30, .11);
    box(root, 'metal', -2.99, 1.26, z, .74, .09, .20);
    mounts(root, [-3.24, -2.76], [z], 1.32);
  }
  const cathode = group(source, 'Ceramic-insulated ion source');
  disk(cathode, 'frame', -.46, 0, 0, .77, .22, 'x');
  disk(cathode, 'copper', -.28, 0, 0, .49, .16, 'x');
  for (let i = 0; i < 5; i++) disk(cathode, 'ceramic', -.15 + i * .077, 0, 0, .59 - i * .024, .054, 'x');
  const electrodes = group(source, 'Extraction electrodes', .37);
  for (let i = 0; i < 3; i++) {
    flange(electrodes, .12 * i, 0, 0, .49 - i * .075, 'x', 'metal', false);
    box(electrodes, 'metal', .12 * i, .158, 0, .060, .080, .34 - i * .04);
    box(electrodes, 'metal', .12 * i, -.158, 0, .060, .080, .34 - i * .04);
  }
  tube(source, 'orange', [[-.47,.20,.21], [-.64,.27,.31], [-.65,.62,.23], [-.53,.77,.12]], .055);
  const sourceGlow = mesh(source, 'dot', 'lime', -.03, 0, 0, .29, .17, .17);
  const magnet = group(root, 'Mass analysis dipole', -1.12, beamY, -.19);
  box(magnet, 'frame', 0, -.56, -.08, 1.48, .29, 1.72);
  box(magnet, 'edge', 0, .018, -.78, 1.46, .88, .27);
  for (const u of [-.51,.51]) {
    box(magnet, 'rail', u, -1.07, -.19, .22, .75, .94);
    box(magnet, 'metal', u, -1.38, -.19, .38, .075, 1.06);
    mounts(magnet, [u], [-.65,.27], -1.32);
  }
  const poles = group(magnet, 'Upper coil and pole shoe', 0, .46, -.07);
  box(poles, 'edge', 0, .09, 0, 1.48, .24, 1.48);
  box(poles, 'metal', 0, -.101, .23, .91, .18, .76).rotation.y = .38;
  box(magnet, 'metal', 0, -.287, .23, .91, .15, .76).rotation.y = .38;
  for (const side of [-1, 1]) {
    for (let d = 0; d < 7; d++) {
      const offset = -.56 + d * .185;
      box(poles, 'copper', offset, .229, 0, .086, .09, 1.21);
      box(poles, 'copper', offset, .066, .61, .086, .29, .077);
      box(magnet, 'copper', offset, -.43, side * .62, .083, .20, .071);
    }
  }
  mounts(poles, [-.66, .66], [-.59, .59], .237);
  const mask = group(root, 'Resolving slit with collector', -.036, beamY, .45);
  for (const z of [-1, 1]) {
    box(mask, 'edge', 0, 0, z * .182, .12, .46, .23);
    disk(mask, 'metal', 0, .18, z * .24, .066, .12);
  }
  box(mask, 'rail', -.04, -.263, 0, .40, .11, .75);
  box(mask, 'orange', .14, 0, -.48, .16, .34, .22);
  const chosen = [[-2.91,beamY,-.45], [-2.30,beamY,-.45], [-1.73,beamY,-.45], [-1.11,beamY,-.18],
    [-.60,beamY,.24], [-.11,beamY,.45], [.47,beamY,.45], [1.44,beamY,.45], [2.87,beamY,.45]];
  const rejected = chosen.slice(0, 4).concat([[-.63,beamY,-.25], [-.25,beamY,-.16], [.10,beamY,-.03]]);
  const ray = new THREE.CatmullRomCurve3(chosen.map(values => point(...values)));
  const rejectRay = new THREE.CatmullRomCurve3(rejected.map(values => point(...values)));
  const beam = Array.from({ length: 13 }, () => mesh(root, 'dot', 'lime', 0, 0, 0, .078, .078, .078));
  const reject = Array.from({ length: 6 }, () => mesh(root, 'dot', 'orange', 0, 0, 0, .072, .072, .072));
  const scan = group(root, 'Scanner and vacuum fittings', .86, beamY, .45);
  for (const dx of [-.54, .44]) beamFlange(scan, dx, .60);
  box(scan, 'rail', 0, -.28, -.04, .94, .16, .68);
  box(scan, 'copper', -.05, .16, -.20, .44, .15, .13);
  box(scan, 'copper', -.05, .16, .20, .44, .15, .13);
  const scanGuide = group(scan, 'Upper scan guide');
  box(scanGuide, 'edge', -.05, .35, 0, .62, .11, .62);
  for (const z of [-.21, .21]) tube(scanGuide, 'orange', [[-.27,.35,z], [.35,.36,z], [.55,.22,z + .09], [.59,-.42,z + .16]]);
  const vacuum = pump(root, .96, .99, .46, .66);
  tube(root, 'metal', [[.97,.98,.47], [.97,1.14,.47], [.62,1.32,.47], [.60,1.57,.44]], .086);
  tube(root, 'blue', [[1.15,.76,.58],[1.55,.64,.14],[1.84,.62,-.76],[2.21,.65,-1.39]], .056);
  const terminal = group(root, 'Wafer end station', 2.9, 0, .45);
  cabinet(root, 2.65, 1.00, -1.23, 1.08, 1.1, .84);
  box(terminal, 'edge', 0, .89, 0, 1.40, .83, 1.92);
  box(terminal, 'rail', .46, 1.9, -.82, .19, 2.1, .19);
  box(terminal, 'rail', .46, 1.9, .82, .19, 2.1, .19);
  box(terminal, 'edge', .44, 3.03, 0, .34, .14, 1.82);
  const carriage = group(terminal, 'Linear wafer stage', .05, beamY, 0);
  disk(carriage, 'edge', 0, 0, 0, 1.23, .26, 'x');
  const sample = wafer(carriage, -.155, 0, 0, 1.15, 'x');
  disk(terminal, 'metal', -.44, beamY, .64, .23, .35, 'x');
  disk(terminal, 'rubber', -.633, beamY, .64, .155, .055, 'x');
  tube(terminal, 'copper', [[-.36,beamY,.69], [.10,beamY,.8], [.35,1.39,.8], [.42,1.12,.5]], .048);
  tube(terminal, 'orange', [[.49,1.38,-.57],[.57,1.14,-.72],[.20,.67,-.86], [-.37,.69,-1.22]], .064);
  return {
    root, shell,
    assemblies: [
      focus('离子源与引出电极', '陶瓷绝缘件和多片引出电极同轴安装。亮点示意形成并引出的离子。', -2.66, beamY, -.30),
      focus('质量分析磁铁与狭缝', '磁场令离子束转弯。绿色路径穿过解析狭缝，橙色轨迹在挡板终止。', -.77, beamY, .04),
      focus('扫描段与真空接口', '扫描元件改变束斑位置，真空泵通过支管维持束路环境。', .83, beamY, .48),
      focus('终端承片台与剂量监测', '承片台沿导向机构扫过束斑。旁边的法拉第杯采样束流。', 2.78, beamY, .51),
    ],
    animate(index, mode, phase) {
      const t = live(mode, phase);
      const gap = apart(mode, phase);
      cathode.position.x = index === 0 ? -.61 * gap : 0;
      electrodes.position.x = .37 + (index === 0 ? .51 * gap : 0);
      sourceGlow.visible = index === 0 && mode === 'run';
      sourceGlow.scale.x = .19 + wave(t) * .18;
      poles.position.y = .46 + (index === 1 ? .74 * gap : 0);
      mask.position.z = .45 + (index === 1 ? .62 * gap : 0);
      scanGuide.position.y = index === 2 ? .58 * gap : 0;
      vacuum.rotation.y = index === 2 ? tau * 3 * t : 0;
      carriage.position.y = beamY + (index === 3 ? .43 * Math.sin(t * tau) + .62 * gap : 0);
      sample.rotation.x = index === 3 ? tau * .23 * wave(t) : 0;
      const from = [.00, .18, .56, .75][index] ?? 0;
      const to = [.30, .67, .87, 1.0][index] ?? 1;
      beam.forEach((dot, i) => {
        const u = THREE.MathUtils.lerp(from, to, (t * 2.4 + i / beam.length) % 1);
        dot.visible = mode === 'run';
        dot.position.copy(ray.getPointAt(u));
        if (index === 2) dot.position.z += Math.sin(t * tau * 2) * Math.max(0, u - .57) * .80;
      });
      reject.forEach((dot, i) => {
        dot.visible = index === 1 && mode === 'run';
        dot.position.copy(rejectRay.getPointAt(.29 + .71 * ((t * 2 + i / reject.length) % 1)));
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
