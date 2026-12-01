import * as THREE from 'three';

const { PI, sin, cos } = Math;
const TAU = 2 * PI;
const { smoothstep, lerp } = THREE.MathUtils;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const boxGeometry = new THREE.BoxGeometry();
const cylinderGeometry = new THREE.CylinderGeometry(0.5, 0.5, 1, 32);
const particleGeometry = new THREE.SphereGeometry(0.5, 8, 6);
const paint = Object.fromEntries(Object.entries({
  enamel: 0xebe8d5, panel: 0xadc4be, light: 0xe4ece7, steel: 0x81999e,
  dark: 0x29464a, frame: 0x48686c, black: 0x273138, gasket: 0x364a50,
  teal: 0x439a8c, water: 0x58cde0, waste: 0x5082a0, amber: 0xda9944, gold: 0xf9cb73,
  copper: 0xc9865a, violet: 0x8069a2, resist: 0xbf93d1, wafer: 0xbed7e7,
  pad: 0x786660, groove: 0x493a40, brush: 0x9cbbcf,
}).map(([key, color]) => [key, new THREE.MeshStandardMaterial({
  color,
  roughness: key === 'steel' || key === 'wafer' ? 0.36 : 0.68,
  metalness: key === 'steel' ? 0.28 : 0.06,
})]));

function group(parent, name, x = 0, y = 0, z = 0) {
  const object = new THREE.Group();
  object.name = name;
  object.position.set(x, y, z);
  parent.add(object);
  return object;
}

function part(parent, geometry, color, x, y, z, width = 1, height = 1, depth = 1) {
  const object = new THREE.Mesh(geometry, paint[color]);
  object.position.set(x, y, z);
  object.scale.set(width, height, depth);
  parent.add(object);
  return object;
}

function box(parent, color, x, y, z, width, height, depth) {
  return part(parent, boxGeometry, color, x, y, z, width, height, depth);
}

function disc(parent, color, x, y, z, diameter, height, axis = 'y') {
  const object = part(parent, cylinderGeometry, color, x, y, z, diameter, height, diameter);
  if (axis === 'x') object.rotation.z = PI / 2;
  if (axis === 'z') object.rotation.x = PI / 2;
  return object;
}

function sphere(parent, color, x, y, z, size) {
  return part(parent, particleGeometry, color, x, y, z, size, size, size);
}

function ring(parent, color, x, y, z, radius, gauge, arc = TAU) {
  const geometry = new THREE.TorusGeometry(radius, gauge, 6, 44, arc);
  const object = part(parent, geometry, color, x, y, z);
  object.rotation.x = PI / 2;
  return object;
}

function curvedWall(parent, color, x, y, z, radius, height) {
  const geometry = new THREE.CylinderGeometry(radius, radius, height, 42, 1, true, PI / 3, TAU - 2 * PI / 3);
  const material = paint[color].clone();
  material.side = THREE.DoubleSide;
  const object = new THREE.Mesh(geometry, material);
  object.position.set(x, y, z);
  parent.add(object);
  return object;
}

function pipe(parent, color, radius, points) {
  const path = new THREE.CurvePath();
  for (let index = 1; index < points.length; index++) {
    path.add(new THREE.LineCurve3(V(...points[index - 1]), V(...points[index])));
  }
  part(parent, new THREE.TubeGeometry(path, (points.length - 1) * 4, radius, 7, false), color, 0, 0, 0);
  return path;
}

function hardware(parent, x, y, z, width, depth) {
  for (const dx of [-width / 2, width / 2]) {
    for (const dz of [-depth / 2, depth / 2]) {
      disc(parent, 'steel', x + dx, y, z + dz, .09, .041);
      box(parent, 'black', x + dx, y + .021, z + dz, .046, .006, .013);
    }
  }
}

function fastenerRing(parent, color, y, radius, count) {
  for (let index = 0; index < count; index++) {
    const angle = index * TAU / count;
    disc(parent, color, cos(angle) * radius, y, sin(angle) * radius, .068, .045);
  }
}

function motor(parent, y, radius, length) {
  disc(parent, 'dark', 0, y, 0, radius * 2, length);
  for (let index = 0; index < 8; index++) {
    const angle = index * TAU / 8;
    const fin = box(parent, 'frame', cos(angle) * radius, y, sin(angle) * radius, .13, length * .79, .047);
    fin.rotation.y = -angle;
  }
  disc(parent, 'steel', 0, y + length / 2, 0, radius * 2.1, .085);
  disc(parent, 'gold', 0, y + length / 2 + .085, 0, radius * .65, .1);
}

function wafer(parent, y, radius) {
  disc(parent, 'wafer', 0, y, 0, radius * 2, .032);
  const notch = box(parent, 'dark', 0, y + .019, radius - .04, .10, .009, .058);
  notch.rotation.y = PI / 8;
}

function jets(parent, count, color = 'water') {
  const drops = Array.from({ length: count }, () => {
    const drop = sphere(parent, color, 0, 0, 0, .055);
    drop.userData.moving = true;
    drop.visible = false;
    return drop;
  });
  return (phase, enabled, start, end) => {
    for (let index = 0; index < drops.length; index++) {
      const drop = drops[index];
      drop.visible = enabled;
      drop.position.copy(start);
      if (enabled) {
        const distance = (phase * 7 + index / drops.length) % 1;
        drop.position.lerp(end, distance);
        drop.position.x += sin(index * 5) * distance * .08;
        drop.position.z += cos(index * 5) * distance * .08;
      }
    }
  };
}

function batchRigidParts(object) {
  const families = new Map();
  for (const child of [...object.children]) {
    if (child.isGroup) {
      batchRigidParts(child);
    } else if (child.isMesh && !child.userData.moving) {
      const key = child.geometry.id + ':' + child.material.id;
      if (!families.has(key)) families.set(key, []);
      families.get(key).push(child);
    }
  }
  for (const parts of families.values()) {
    if (parts.length < 2) continue;
    const instances = new THREE.InstancedMesh(parts[0].geometry, parts[0].material, parts.length);
    for (const [index, part] of parts.entries()) {
      part.updateMatrix();
      instances.setMatrixAt(index, part.matrix);
      part.removeFromParent();
    }
    instances.computeBoundingSphere();
    object.add(instances);
  }
}

function casework(root, bays, top) {
  const shell = group(root, 'Enclosure doors and roof');
  const frame = group(root, 'Machine base and supports');
  box(frame, 'dark', 0, .14, 0, 6.93, .27, 3.64);
  box(frame, 'steel', 0, .31, 0, 6.8, .07, 3.5);
  for (const x of [-3.08, 0, 3.08]) {
    for (const z of [-1.56, 1.56]) {
      box(frame, 'gasket', x, .075, z, .25, .19, .25);
    }
  }
  for (const x of [-3.32, 3.32]) {
    for (const z of [-1.71, 1.71]) {
      box(frame, 'frame', x, top / 2 + .14, z, .115, top - .26, .115);
    }
  }
  box(frame, 'panel', 0, top / 2 + .12, -1.72, 6.67, top - .29, .09);
  box(frame, 'frame', 0, top - .04, -1.65, 6.63, .13, .16);
  box(shell, 'enamel', 0, top + .035, 0, 6.82, .12, 3.58);
  for (const x of [-3.36, 3.36]) box(shell, 'enamel', x, top / 2, 0, .09, top - .32, 3.52);
  for (let index = 0; index < bays; index++) {
    const width = 6.62 / bays;
    const x = (index + .5 - bays / 2) * width;
    box(shell, index % 2 ? 'panel' : 'enamel', x, top / 2, 1.76, width - .06, top - .45, .08);
    box(shell, 'frame', x + width * .39, top / 2, 1.82, .11, .45, .064);
    box(shell, 'dark', x, top - .53, 1.81, width * .59, .32, .04);
    for (let indicator = 0; indicator < 3; indicator++) {
      box(shell, indicator === 0 ? 'teal' : 'amber', x + .1 * indicator - .1, top - .53, 1.84, .05, .06, .04);
    }
  }
  return shell;
}

function mechanicalRig(name, bays, height) {
  const root = new THREE.Group();
  root.name = name;
  const shell = casework(root, bays, height);
  const rigs = [];
  return {
    root,
    add(name, detail, target, run) {
      const items = [];
      rigs.push({ name, detail, target: V(...target), items, run });
      return (object, dx, dy, dz) => {
        items.push({ object, seated: object.position.clone(), exploded: V(dx, dy, dz) });
      };
    },
    result() {
      batchRigidParts(root);
      shell.visible = false;
      return {
        root,
        shell,
        assemblies: rigs.map(({ name, detail, target }) => ({ name, detail, target })),
        animate(active, mode, phase) {
          for (const [index, rig] of rigs.entries()) {
            const selected = index === active;
            const exploded = selected && mode === 'assemble' ? 1 - smoothstep(phase, 0, 1) : 0;
            for (const { object, seated, exploded: offset } of rig.items) {
              object.position.copy(seated).addScaledVector(offset, exploded);
            }
            const operating = selected && mode === 'run';
            rig.run(operating ? phase : 0, operating);
          }
        },
      };
    },
  };
}

function spinBowl(parent, radius, accent) {
  disc(parent, 'steel', 0, -.08, 0, (radius + .12) * 2, .13);
  disc(parent, 'dark', 0, -.018, 0, (radius + .015) * 2, .08);
  curvedWall(parent, accent, 0, .16, 0, radius, .32);
  // The front opening exposes the dish interior and the drain slot.
  for (const y of [.08, .34]) {
    const rim = ring(parent, 'steel', 0, y, 0, radius, .025, TAU - 2 * PI / 3);
    rim.rotation.z = 5 * PI / 6;
  }
  fastenerRing(parent, 'steel', -.008, radius + .07, 10);
}

function valveManifold(parent, color, count) {
  box(parent, 'steel', 0, .10, 0, count * .38, .22, .28);
  const plungers = [];
  for (let index = 0; index < count; index++) {
    const x = (index + .5 - count / 2) * .38;
    disc(parent, color, x, .28, 0, .21, .21);
    disc(parent, 'steel', x, .40, 0, .13, .065);
    const plunger = disc(parent, 'gold', x, .47, 0, .085, .11);
    plunger.userData.moving = true;
    plungers.push(plunger);
    disc(parent, 'gasket', x, .13, .18, .14, .12, 'z');
    disc(parent, 'steel', x, .13, .25, .08, .07, 'z');
  }
  return plungers;
}

function buildCleaner() {
  const rig = mechanicalRig('WC-07 Single-wafer cleaner', 3, 2.77);
  const { root } = rig;
  const pedestal = group(root, 'Chamber base', -.42, .97, .14);
  box(pedestal, 'frame', 0, -.34, 0, 2.72, .51, 2.49);
  hardware(pedestal, 0, -.065, 0, 2.31, 2.09);
  const cup = group(pedestal, 'Spin cup and seal');
  spinBowl(cup, 1.15, 'teal');
  const rotorMount = group(pedestal, 'Spindle and motor cartridge');
  motor(rotorMount, -.35, .32, .37);
  disc(rotorMount, 'steel', 0, .017, 0, .8, .10);
  const spindle = group(rotorMount, 'Chuck drive');
  disc(spindle, 'frame', 0, .17, 0, 1.28, .15);
  disc(spindle, 'steel', 0, .26, 0, 1.43, .056);
  wafer(spindle, .325, .76);
  for (let index = 0; index < 3; index++) {
    const finger = group(spindle, 'Bevel seat');
    finger.rotation.y = index * TAU / 3;
    box(finger, 'gold', .77, .28, 0, .115, .074, .065);
  }
  const rotorAssembly = rig.add(
    '旋转卡盘与集液杯', '主轴从杯底座装入，三枚边缘指托住晶圆。外杯收集被甩出的液体。',
    [-.42, 1.22, .15], phase => { spindle.rotation.y = phase * TAU * 2; },
  );
  rotorAssembly(cup, 0, .92, 0);
  rotorAssembly(rotorMount, .53, .39, .48);

  const armMount = group(root, 'Spray arm motor', .70, 1.19, -.47);
  disc(armMount, 'frame', 0, .10, 0, .61, .18);
  fastenerRing(armMount, 'steel', .21, .24, 6);
  motor(armMount, .31, .19, .26);
  const arm = group(armMount, 'Swinging spray head', 0, .56, 0);
  box(arm, 'light', -.47, 0, 0, .99, .13, .19);
  pipe(arm, 'water', .028, [[0, .09, .06], [-.86, .09, .06], [-.89, -.09, .06]]);
  disc(arm, 'copper', -.90, -.085, 0, .12, .16);
  disc(arm, 'steel', -.90, -.18, 0, .073, .038);
  const spray = jets(arm, 9);
  const sprayAssembly = rig.add(
    '喷淋臂与伺服座', '伺服座带动供液臂扫过片面，喷嘴随臂移动，末段停止喷淋。',
    [.58, 1.65, -.43], (phase, active) => {
      arm.rotation.y = .28 + .68 * sin(phase * PI);
      spray(phase, active && phase > .08 && phase < .82, V(-.90, -.21, 0), V(-.90, -.44, 0));
      if (active) spindle.rotation.y = phase * TAU * 2;
    },
  );
  sprayAssembly(arm, 0, .72, .28);

  const supply = group(root, 'Supply valves and sensors', -2.57, .80, -.35);
  box(supply, 'frame', 0, .32, -.20, 1.13, 1.27, .54);
  hardware(supply, 0, .982, -.20, .86, .38);
  const manifold = group(supply, 'Feed manifold', 0, .59, .23);
  const valves = valveManifold(manifold, 'teal', 3);
  const feed = pipe(supply, 'water', .046, [[-.37, -.28, .15], [-.37, .15, .15], [0, .15, .15], [0, .59, .15]]);
  pipe(supply, 'amber', .025, [[.45, .10, .15], [.45, 1.06, .15], [.10, 1.06, .15], [.10, .91, .23]]);
  const tracer = sphere(supply, 'gold', 0, 0, 0, .11);
  tracer.userData.moving = true;
  const supplyAssembly = rig.add(
    '阀组与供液', '三只阀体落在同一歧管上。阀芯抬升时，供液从下方支路进入歧管。',
    [-2.57, 1.55, -.20], (phase, active) => {
      valves.forEach((valve, index) => { valve.position.y = .47 + .11 * Math.max(0, sin(TAU * phase - index * .9)); });
      tracer.visible = active;
      tracer.position.copy(feed.getPoint(phase));
    },
  );
  supplyAssembly(manifold, -.30, .43, .53);

  const drain = group(root, 'Drain manifold', 1.98, .45, .67);
  const tray = group(drain, 'Drain trap');
  box(tray, 'gasket', 0, .11, 0, 1.64, .23, .83);
  box(tray, 'steel', 0, .25, 0, 1.38, .10, .66);
  hardware(tray, 0, .303, 0, 1.26, .53);
  disc(tray, 'dark', .54, .37, .03, .32, .17);
  const drainage = pipe(drain, 'waste', .067, [[-1.39, .56, 0], [-.83, .50, 0], [-.73, .36, 0], [-.33, .33, 0], [.51, .33, 0], [.63, .24, .33], [1.07, .14, .49]]);
  const witness = sphere(drain, 'water', 0, 0, 0, .12);
  witness.userData.moving = true;
  const drainAssembly = rig.add(
    '回液槽与排放', '外杯下方的低位排液进入接液槽，经接头离开设备。片面在停喷后继续旋转。',
    [1.80, .80, .78], (phase, active) => {
      witness.visible = active;
      witness.position.copy(drainage.getPoint(phase));
      if (active) {
        spindle.rotation.y = phase * TAU * 3;
      }
    },
  );
  drainAssembly(tray, .38, .46, .48);
  return rig.result();
}

function moduleFrame(parent, width, depth) {
  box(parent, 'frame', 0, -.18, 0, width, .34, depth);
  box(parent, 'steel', 0, 0, 0, width - .065, .07, depth - .065);
  for (const x of [-width / 2 + .13, width / 2 - .13]) {
    box(parent, 'panel', x, .22, -.16, .10, .45, depth - .3);
  }
  hardware(parent, 0, .045, 0, width - .20, depth - .19);
}

function bakeStation(parent, x, y, z, scale = 1) {
  const base = group(parent, 'Stacked hotplate module', x, y, z);
  base.scale.setScalar(scale);
  moduleFrame(base, 1.45, 1.55);
  disc(base, 'gasket', 0, .09, 0, 1.24, .12);
  disc(base, 'copper', 0, .16, 0, 1.16, .078);
  for (const radius of [.15, .29, .43]) ring(base, 'gold', 0, .205, 0, radius, .012);
  wafer(base, .219, .51);
  const lid = group(base, 'Driven cover', 0, .54, 0);
  disc(lid, 'steel', 0, .055, 0, 1.24, .17);
  disc(lid, 'dark', 0, .20, 0, .47, .16);
  fastenerRing(lid, 'steel', .153, .46, 6);
  pipe(base, 'amber', .032, [[-.64, -.05, 0], [-.68, .25, -.53], [0, .26, -.67]]);
  return { base, lid };
}

function trackSpin(parent, x, z, accent, label) {
  const base = group(parent, label, x, .94, z);
  moduleFrame(base, 1.65, 1.77);
  const bowl = group(base, 'Cup with front inspection opening', 0, .045, 0);
  spinBowl(bowl, .69, accent);
  const rotor = group(base, 'Wafer and spindle');
  disc(rotor, 'gasket', 0, .16, 0, 1.10, .18);
  wafer(rotor, .29, .56);
  const coating = disc(rotor, 'resist', 0, .31, 0, 1.05, .012);
  coating.userData.moving = true;
  const tower = group(base, 'Metered nozzle assembly', .59, .47, -.53);
  box(tower, 'light', 0, .06, .30, .15, .13, .67);
  disc(tower, 'steel', 0, -.048, .61, .12, .16);
  pipe(tower, accent, .027, [[0, .16, -.18], [0, .16, .57], [0, .01, .61]]);
  const supply = jets(tower, 6, accent);
  return { base, bowl, rotor, tower, coating, supply };
}

function buildTrack() {
  const rig = mechanicalRig('CT-08 Coat and develop track', 4, 3.45);
  const { root } = rig;
  for (const z of [.58, .91]) {
    box(root, 'dark', 0, .56, z, 6.26, .17, .12);
    box(root, 'steel', 0, .66, z, 6.20, .041, .056);
  }
  for (const x of [-2.65, -1.53, -.43, .67, 1.77, 2.88]) {
    box(root, 'frame', x, .46, .745, .11, .34, .57);
  }
  const shuttle = group(root, 'Horizontal transfer carriage', -2.58, .71, .76);
  box(shuttle, 'frame', 0, .10, 0, .68, .19, .63);
  hardware(shuttle, 0, .196, 0, .51, .45);
  box(shuttle, 'steel', 0, .68, .25, .17, 1.09, .16);
  const fork = group(shuttle, 'Vertical fork', 0, .42, -.13);
  box(fork, 'dark', 0, 0, -.16, .64, .09, .48);
  box(fork, 'steel', 0, -.023, .15, .21, .042, .49);
  for (const x of [-.24, .24]) box(fork, 'steel', x, .045, -.40, .12, .05, .54);
  const transferWafer = group(fork, 'Transferred wafer', 0, .045, -.36);
  wafer(transferWafer, .053, .53);
  const cassette = group(root, 'Load cassette', -2.57, 1.05, -.40);
  moduleFrame(cassette, 1.33, 1.34);
  for (let level = 0; level < 6; level++) {
    for (const x of [-.48, .48]) box(cassette, 'teal', x, .29 + .15 * level, 0, .14, .055, 1.02);
  }
  box(cassette, 'panel', 0, 1.2, -.10, 1.20, .10, 1.21);
  const transferAssembly = rig.add(
    '横向搬送与升降叉', '升降叉先从卡匣托起晶圆，再随滑车沿双轨对准模块。末段伸叉模拟交接。',
    [-2.26, 1.06, .65], phase => {
      shuttle.position.x = lerp(-2.58, 2.49, smoothstep(phase, .24, .72));
      fork.position.y = .42 + .41 * sin(PI * smoothstep(phase, 0, .85));
      fork.position.z = -.13 - .30 * smoothstep(phase, .76, .94);
    },
  );
  transferAssembly(transferWafer, 0, .43, .19);

  const coat = trackSpin(root, -.96, -.52, 'violet', 'Spin coater');
  box(root, 'frame', -.96, 1.88, -.63, 1.72, .11, 1.48);
  const upperCoat = trackSpin(root, -.96, -.61, 'violet', 'Upper coat chamber');
  upperCoat.base.position.y = 2.11;
  upperCoat.base.scale.setScalar(.85);
  upperCoat.coating.scale.set(.78, .012, .78);
  const coatAssembly = rig.add(
    '旋涂杯与定量喷嘴', '杯体用法兰定位。喷嘴移动到片心上方，旋转卡盘把光刻胶向外铺开。',
    [-.93, 1.35, -.43], (phase, active) => {
      coat.tower.rotation.y = -1.09 * smoothstep(phase, 0, .22);
      coat.rotor.rotation.y = TAU * 2.5 * phase;
      const film = .008 + smoothstep(phase, .22, .73) * 1.038;
      coat.coating.scale.set(film, .012, film);
      coat.supply(phase, active && phase > .22 && phase < .54, V(0, -.14, .61), V(0, -.15, .61));
    },
  );
  coatAssembly(coat.bowl, 0, .69, .26);

  const bake = bakeStation(root, .81, 1.03, -.50);
  const upperBake = bakeStation(root, .81, 2.31, -.50, .79);
  box(root, 'frame', .81, 1.99, -.60, 1.53, .15, 1.42);
  const upperBakeAssembly = rig.add(
    '热板叠仓与升降盖', '热板独立布置在叠仓里。升降盖靠近热板完成烘烤示意，再升起让出交接空间。',
    [.81, 1.42, -.3], phase => {
      const stroke = .285 * (smoothstep(phase, 0, .28) - smoothstep(phase, .69, .99));
      bake.lid.position.y = .54 - stroke;
      upperBake.lid.position.y = .54 - .285 * (smoothstep(phase, .15, .37) - smoothstep(phase, .78, .99));
    },
  );
  upperBakeAssembly(bake.base, .21, .32, .51);
  upperBakeAssembly(upperBake.base, -.07, .59, .17);

  const develop = trackSpin(root, 2.49, -.53, 'teal', 'Developer and rinse bowl');
  develop.coating.scale.set(1.06, .012, 1.06);
  const pattern = group(develop.rotor, 'Pattern left after developing', 0, .324, 0);
  for (let row = -2; row <= 2; row++) {
    for (let column = -2; column <= 2; column++) {
      const x = column * .16;
      const z = row * .16;
      if (Math.hypot(x, z) < .45) {
        box(pattern, 'violet', x, 0, z, .098, .006, .085);
      }
    }
  }
  const developWaste = group(root, 'Separate developer drain', 2.52, .47, -.35);
  box(developWaste, 'gasket', 0, .06, 0, 1.43, .18, .77);
  pipe(developWaste, 'waste', .06, [[.42, .48, 0], [.42, .14, 0], [.42, .14, .42], [.74, .10, .47]]);
  box(root, 'frame', 2.49, 1.95, -.52, 1.56, .14, 1.33);
  const secondDevelop = trackSpin(root, 2.49, -.61, 'teal', 'Upper develop module');
  secondDevelop.base.position.y = 2.12;
  secondDevelop.base.scale.setScalar(.78);
  const developAssembly = rig.add(
    '显影杯与废液回路', '曝光后的示例回片进入显影杯。显影、冲洗和废液回收在独立模块内进行。',
    [2.52, 1.39, -.40], (phase, active) => {
      develop.rotor.rotation.y = phase * TAU;
      develop.tower.rotation.y = -1.09 * smoothstep(phase, 0, .24);
      develop.coating.visible = phase < .65;
      pattern.visible = phase >= .65;
      develop.supply(phase, active && phase > .24 && phase < .74, V(0, -.14, .61), V(0, -.15, .61));
    },
  );
  developAssembly(develop.bowl, 0, .64, .2);
  developAssembly(developWaste, .29, .19, .49);
  return rig.result();
}

function brushRoller(parent, y) {
  const holder = group(parent, 'Roller bearings', 0, y, -.14);
  for (const x of [-.65, .65]) {
    box(holder, 'steel', x, 0, 0, .17, .30, .34);
    box(holder, 'frame', x, 0, .192, .22, .38, .092);
  }
  const roller = group(holder, 'Brush core and ribs');
  disc(roller, 'steel', 0, 0, 0, .165, 1.42, 'x');
  disc(roller, 'brush', 0, 0, 0, .37, 1.15, 'x');
  for (let index = 0; index < 11; index++) {
    const angle = index * TAU / 11;
    const rib = box(roller, index % 2 ? 'light' : 'brush', 0, sin(angle) * .186, cos(angle) * .186, 1.13, .043, .047);
    rib.rotation.x = -angle;
  }
  return roller;
}

function buildPolisher() {
  const rig = mechanicalRig('CP-10 CMP and brush clean', 3, 3.15);
  const { root } = rig;
  const basin = group(root, 'Platen and spindle frame', -.93, .97, .02);
  box(basin, 'frame', 0, -.41, 0, 3.51, .54, 2.98);
  hardware(basin, 0, -.13, 0, 3.24, 2.76);
  motor(basin, -.26, .42, .43);
  const platenMount = group(basin, 'Platen bearing cartridge');
  disc(platenMount, 'steel', 0, .01, 0, 2.82, .19);
  fastenerRing(platenMount, 'gold', .129, 1.32, 14);
  const platen = group(platenMount, 'Grooved polishing pad');
  disc(platen, 'pad', 0, .147, 0, 2.51, .105);
  for (const radius of [.21, .37, .53, .71, .89, 1.06, 1.20]) ring(platen, 'groove', 0, .204, 0, radius, .013);
  for (let index = 0; index < 12; index++) {
    const angle = index * TAU / 12;
    const mark = box(platen, index === 0 ? 'gold' : 'groove', cos(angle) * 1.19, .211, sin(angle) * 1.19, .095, .018, .034);
    mark.rotation.y = -angle;
  }
  const platenAssembly = rig.add(
    '抛光盘与主轴', '抛光垫装在独立主轴上，环槽帮助浆料分布。外缘标记可看出转盘与载头的相对旋转。',
    [-.94, 1.18, .02], phase => { platen.rotation.y = -phase * TAU * 2; },
  );
  platenAssembly(platen, 0, .52, .45);
  platenAssembly(platenMount, -.15, .27, 0);

  const bridge = group(root, 'Carrier head swing bridge', -1.08, 2.36, -.93);
  box(bridge, 'panel', 0, -.33, 0, .36, 1.55, .36);
  box(bridge, 'steel', .38, .10, .42, 1.46, .25, 1.10);
  hardware(bridge, .38, .247, .42, 1.25, .84);
  disc(bridge, 'frame', .46, -.19, .85, .40, .47);
  const headLift = group(bridge, 'Carrier head Z actuator', .46, -.34, .85);
  disc(headLift, 'steel', 0, .02, 0, .27, .84);
  const head = group(headLift, 'Rotating pressure zones');
  disc(head, 'copper', 0, -.27, 0, 1.13, .27);
  disc(head, 'gasket', 0, -.428, 0, 1.18, .070);
  disc(head, 'gold', 0, -.471, 0, 1.05, .045);
  disc(head, 'wafer', 0, -.505, 0, 1.03, .029);
  fastenerRing(head, 'steel', -.107, .45, 8);
  box(head, 'amber', .48, -.26, .21, .13, .13, .10);
  pipe(bridge, 'amber', .033, [[-.10, .28, -.2], [-.1, .28, .85], [.46, .21, .85]]);
  const headAssembly = rig.add(
    '载头与下压机构', '晶圆正面朝下，载头沿升降轴把晶圆移向抛光垫。载头和抛光盘分别由各自的驱动转动。',
    [-.62, 1.85, -.08], (phase, active) => {
      const press = smoothstep(phase, 0, .22) - smoothstep(phase, .79, .99);
      headLift.position.y = -.34 - .33 * press;
      head.rotation.y = phase * TAU * 2;
      if (active) platen.rotation.y = -phase * TAU * 1.5;
    },
  );
  headAssembly(head, .28, .52, .38);

  const conditioner = group(root, 'Conditioner pivot post', -2.54, 1.12, -.98);
  motor(conditioner, .22, .17, .39);
  const sweep = group(conditioner, 'Conditioner swing arm', 0, .44, 0);
  box(sweep, 'steel', .48, 0, 0, 1.08, .12, .17);
  disc(sweep, 'dark', 1.04, -.13, 0, .13, .27);
  const diamond = group(sweep, 'Rotating conditioning disk', 1.04, -.28, 0);
  disc(diamond, 'amber', 0, 0, 0, .38, .064);
  for (let index = 0; index < 6; index++) {
    const angle = index * TAU / 6;
    box(diamond, 'gold', cos(angle) * .14, .035, sin(angle) * .14, .047, .037, .047);
  }
  const slurry = group(root, 'Slurry delivery and rinse rail', -.89, 1.35, .97);
  pipe(slurry, 'water', .046, [[-.74, -.63, .29], [-.74, 0, .29], [-.74, 0, -.08], [-.15, .05, -.17]]);
  disc(slurry, 'steel', -.15, -.035, -.17, .095, .12);
  const slurryDrops = jets(slurry, 7, 'gold');
  const conditionerAssembly = rig.add(
    '垫面修整与供浆', '修整盘扫过抛光垫以维护表面，独立喷嘴把浆料送至垫上。',
    [-1.89, 1.45, -.45], (phase, active) => {
      sweep.rotation.y = -.17 - .83 * sin(PI * phase);
      diamond.position.y = -.28 - .075 * sin(PI * phase);
      diamond.rotation.y = TAU * 3 * phase;
      slurryDrops(phase, active && phase < .89, V(-.15, -.09, -.17), V(-.15, -.14, -.17));
      if (active) platen.rotation.y = phase * TAU * 1.5;
    },
  );
  conditionerAssembly(sweep, -.24, .55, .22);

  const scrub = group(root, 'Separate brush scrub bay', 2.19, 1.11, .33);
  box(scrub, 'frame', 0, -.44, 0, 1.84, .71, 2.34);
  box(scrub, 'steel', 0, -.045, 0, 1.71, .089, 2.20);
  for (const x of [-.58, .58]) box(scrub, 'gasket', x, .17, 0, .14, .13, 1.91);
  const topRoller = brushRoller(scrub, .40);
  const bottomRoller = brushRoller(scrub, .015);
  const washWafer = group(scrub, 'Post-polish wafer', 0, .19, .65);
  wafer(washWafer, 0, .50);
  pipe(scrub, 'water', .038, [[-.63, .02, -.78], [-.63, .58, -.78], [.63, .58, -.78]]);
  for (const x of [-.42, 0, .42]) {
    disc(scrub, 'steel', x, .51, -.78, .10, .12);
    disc(scrub, 'water', x, .435, -.78, .065, .03);
  }
  const washAssembly = rig.add(
    '上下刷辊与喷洗', '抛光后的晶圆在独立清洗站穿过相对旋转的双刷辊，再经过喷洗管。',
    [2.13, 1.31, .33], phase => {
      topRoller.rotation.x = phase * TAU * 3;
      bottomRoller.rotation.x = -phase * TAU * 3;
      washWafer.position.z = lerp(.65, -.89, smoothstep(phase, .15, .94));
    },
  );
  washAssembly(topRoller, .18, .49, .26);
  washAssembly(bottomRoller, -.18, -.12, .32);
  return rig.result();
}

export function buildCutaway(id) {
  switch (id) {
    case 'WC-07': return buildCleaner();
    case 'CT-08': return buildTrack();
    case 'CP-10': return buildPolisher();
    default: throw new Error('Unknown wet process station: ' + id);
  }
}
