import * as THREE from 'three';

const geometry = {
  box: new THREE.BoxGeometry(),
  cylinder: new THREE.CylinderGeometry(.5, .5, 1, 32),
  torus: new THREE.TorusGeometry(.5, .035, 8, 44),
};
const palette = {
  frame: 0x4b6471, steel: 0xa4b7bd, steelDark: 0x67808a, skin: 0xeee8d6,
  charcoal: 0x293d47, blue: 0x447b98, cyan: 0x68b5bf, white: 0xdce5db,
  green: 0x4d9b77, amber: 0xe5a057, gold: 0xdcb876, copper: 0xb96b45,
  purple: 0x7273a4, red: 0xc65e62, board: 0x3e7463,
};
const materials = Object.fromEntries(Object.entries(palette).map(([name, color]) => [
  name, new THREE.MeshStandardMaterial({
    color, roughness: name === 'steel' ? .35 : .65, metalness: name.startsWith('steel') ? .45 : .1,
  }),
]));

const Y = new THREE.Vector3(0, 1, 0);
const point = (x, y, z) => new THREE.Vector3(x, y, z);
const ease = (p, start, end) => THREE.MathUtils.smoothstep(p, start, end);
const lerp = THREE.MathUtils.lerp;

function group(parent, name, x = 0, y = 0, z = 0) {
  const part = new THREE.Group();
  part.name = name;
  part.position.set(x, y, z);
  parent.add(part);
  return part;
}

function mesh(parent, shape, material, x, y, z, sx, sy, sz) {
  const part = new THREE.Mesh(geometry[shape], materials[material]);
  part.position.set(x, y, z);
  part.scale.set(sx, sy, sz);
  parent.add(part);
  return part;
}

function block(parent, material, x, y, z, width, height, depth) {
  return mesh(parent, 'box', material, x, y, z, width, height, depth);
}

function moving(part) {
  part.userData.animated = true;
  return part;
}

function batchRigidParts(root) {
  const groups = [];
  root.traverse(node => { if (node.isGroup) groups.push(node); });
  for (const parent of groups) {
    const batches = new Map();
    for (const child of parent.children) {
      if (!child.isMesh || child.userData.animated) continue;
      const key = child.geometry.id + ':' + child.material.id;
      if (!batches.has(key)) batches.set(key, []);
      batches.get(key).push(child);
    }
    for (const parts of batches.values()) {
      if (parts.length < 2) continue;
      const [first] = parts;
      const instance = new THREE.InstancedMesh(first.geometry, first.material, parts.length);
      parts.forEach((part, index) => {
        part.updateMatrix();
        instance.setMatrixAt(index, part.matrix);
      });
      parent.remove(...parts);
      parent.add(instance);
    }
  }
}

function drum(parent, material, x, y, z, diameter, height, axis = 'y') {
  const part = mesh(parent, 'cylinder', material, x, y, z, diameter, height, diameter);
  if (axis === 'x') part.rotation.z = -Math.PI / 2;
  if (axis === 'z') part.rotation.x = Math.PI / 2;
  return part;
}

function rim(parent, material, x, y, z, diameter) {
  const ring = mesh(parent, 'torus', material, x, y, z, diameter, diameter, diameter);
  ring.rotation.x = Math.PI / 2;
  return ring;
}

function conduit(parent, material, from, to, width) {
  const a = point(...from);
  const b = point(...to);
  const middle = a.clone().lerp(b, .5);
  const part = drum(parent, material, ...middle, width, a.distanceTo(b));
  part.quaternion.setFromUnitVectors(Y, b.sub(a).normalize());
}

function railPair(parent, x, y, z, spacing, length, axis = 'z') {
  for (const side of [-1, 1]) {
    const across = side * spacing / 2;
    if (axis === 'z') {
      block(parent, 'frame', x + across, y, z, .18, .13, length);
      block(parent, 'steel', x + across, y + .08, z, .09, .045, length);
    } else {
      block(parent, 'frame', x, y, z + across, length, .13, .18);
      block(parent, 'steel', x, y + .08, z + across, length, .045, .09);
    }
  }
}

function motor(parent, x, y, z, diameter, length, axis) {
  drum(parent, 'steelDark', x, y, z, diameter, length, axis);
  for (let i = -2; i <= 2; i++) {
    drum(parent, 'charcoal', axis === 'x' ? x + i * length / 7 : x,
      axis === 'y' ? y + i * length / 7 : y,
      axis === 'z' ? z + i * length / 7 : z, diameter * 1.02, .035, axis);
  }
}

function chip(parent, x, y, z, size = .24) {
  const part = group(parent, '封装 IC', x, y, z);
  block(part, 'charcoal', 0, 0, 0, size, size * .31, size);
  for (const side of [-1, 1]) {
    for (let pin = -1; pin <= 1; pin++) {
      block(part, 'gold', side * size * .54, -.01, pin * size * .26, .05, .025, size * .12);
    }
  }
  return part;
}

function bench(parent, x, z, w, d) {
  block(parent, 'frame', x, .22, z, w, .44, d);
  block(parent, 'steel', x, .47, z, w + .08, .09, d + .08);
  for (const dx of [-w * .39, w * .39]) {
    for (const dz of [-d * .38, d * .38]) {
      block(parent, 'charcoal', x + dx, .04, z + dz, .3, .08, .28);
    }
  }
}

function casework(shell, x, y, z, w, h, d, accent) {
  block(shell, 'skin', x, y + h / 2, z - d / 2, w, h, .1);
  for (const sign of [-1, 1]) {
    block(shell, 'skin', x + sign * w / 2, y + h / 2, z, .1, h, d);
  }
  block(shell, 'skin', x, y + h, z, w + .12, .13, d + .1);
  block(shell, accent, x, y + h - .13, z + d / 2, w, .13, .09);
  block(shell, 'steelDark', x, y + .55, z + d / 2, w, 1.1, .09);
  for (const sign of [-1, 1]) {
    block(shell, 'steel', x + sign * w / 2, y + h / 2, z + d / 2, .10, h, .10);
    block(shell, 'blue', x + sign * w * .24, y + h * .64, z + d / 2,
      w * .44, h * .29, .06);
  }
  block(shell, 'amber', x + w * .05, y + h * .48, z + d / 2 + .05, .13, .05, .08);
}

function part(name, detail, target, mount, run) {
  return { name, detail, target: point(...target), mount, run };
}

function dicing(root, shell) {
  // DFD6363 and AD830Plus are separate reference enclosures in the same cell.
  const left = -1.96;
  const right = 1.96;
  bench(root, left, 0, 3.35, 3.65);
  bench(root, right, 0, 3.35, 3.65);
  casework(shell, left, .53, 0, 3.28, 2.65, 3.35, 'copper');
  casework(shell, right, .53, 0, 3.28, 2.65, 3.35, 'amber');

  const stage = group(root, '真空走台', left, .8, .28);
  railPair(root, left, .62, .24, 1.13, 3.0);
  block(stage, 'steelDark', 0, 0, 0, 1.43, .14, 1.52);
  drum(stage, 'frame', 0, .18, 0, 1.46, .25);
  drum(stage, 'cyan', 0, .32, 0, 1.42, .145);
  rim(stage, 'steel', 0, .4, 0, 1.47);
  drum(stage, 'blue', 0, .4, 0, 1.15, .024);
  for (let line = -4; line <= 4; line++) {
    const offset = line * .10;
    const chord = 2 * Math.sqrt(.54 ** 2 - offset ** 2);
    block(stage, 'steel', offset, .414, 0, .009, .006, chord);
    block(stage, 'steel', 0, .414, offset, chord, .006, .009);
  }
  for (const x of [-.63, .63]) {
    const clamp = group(stage, '框架卡扣', x, .29, 0);
    block(clamp, 'gold', 0, .12, 0, .18, .08, .26);
    drum(clamp, 'charcoal', 0, .14, .07, .07, .08);
  }

  for (const x of [-1.35, 1.35]) {
    block(root, 'frame', left + x, 1.5, -.80, .25, 2, .31);
  }
  block(root, 'steelDark', left, 2.35, -.81, 2.64, .28, .28);
  const saws = [];
  const blades = [];
  for (const side of [-1, 1]) {
    const saw = group(root, '相向主轴', left + side * .78, 1.56, side * .16);
    const blade = group(saw, '刀片', -side * .54, 0, 0);
    motor(saw, side * .08, 0, 0, .39, .64, 'x');
    drum(saw, 'copper', -side * .3, 0, 0, .29, .19, 'x');
    drum(blade, 'steel', 0, 0, 0, .72, .04, 'x');
    drum(blade, 'frame', -side * .024, 0, 0, .31, .075, 'x');
    for (let i = 0; i < 5; i++) {
      const angle = Math.PI * 2 * i / 5;
      block(blade, 'gold', -side * .025, Math.sin(angle) * .265,
        Math.cos(angle) * .265, .011, .055, .055);
    }
    conduit(saw, 'copper', [side * .44, -.08, .19], [-side * .43, -.22, .22], .035);
    saws.push({ saw, side });
    blades.push(blade);
  }

  const frame = group(root, '供料转盘', right - .58, .99, .63);
  drum(frame, 'steelDark', 0, 0, 0, .91, .16);
  drum(frame, 'blue', 0, .10, 0, .78, .04);
  rim(frame, 'steel', 0, .123, 0, .85);
  for (let x = -2; x <= 2; x++) {
    for (let z = -2; z <= 2; z++) {
      if (Math.abs(x) + Math.abs(z) > 3 || (x === 0 && z === 0)) continue;
      block(frame, 'gold', x * .11, .13, z * .11, .079, .022, .084);
    }
  }
  const die = moving(block(root, 'gold', right - .58, 1.13, .63, .12, .04, .12));
  const substrate = group(root, '封装基板导轨', right + .68, 1.11, .55);
  railPair(root, right + .46, .71, .59, .37, 1.58, 'x');
  block(substrate, 'board', 0, 0, 0, .52, .08, .31);
  for (let x = -2; x <= 2; x++) {
    block(substrate, 'gold', x * .081, .047, 0, .065, .015, .121);
  }
  const alignment = group(root, '视觉定位模组', right + .52, 2.23, -.49);
  block(root, 'frame', right, 1.44, -.88, 2.50, 1.76, .43);
  block(alignment, 'charcoal', 0, 0, 0, .47, .34, .43);
  drum(alignment, 'steel', 0, -.25, .09, .31, .17);
  drum(alignment, 'cyan', 0, -.345, .09, .22, .045);
  for (let i = 0; i < 5; i++) block(alignment, 'blue', -.16 + i * .08, .185, .03, .04, .04, .26);

  const arm = group(root, '旋转吸嘴臂', right + .05, 1.81, .63);
  motor(root, right + .05, 1.31, .63, .33, .99, 'y');
  drum(arm, 'steel', 0, .022, 0, .45, .17);
  block(arm, 'copper', .32, .04, 0, .64, .14, .29);
  block(arm, 'charcoal', .58, .03, 0, .32, .26, .27);
  const nozzle = group(arm, '真空吸针', .63, -.11, 0);
  drum(nozzle, 'steel', 0, -.08, 0, .15, .25);
  drum(nozzle, 'steelDark', 0, -.24, 0, .068, .09);
  conduit(arm, 'blue', [.04, .145, .04], [.54, .145, .04], .035);
  conduit(arm, 'blue', [.54, .145, .04], [.64, .047, .04], .035);
  const vacuum = group(root, '真空歧管', right + 1.17, .79, -.40);
  block(vacuum, 'steel', 0, 0, 0, .60, .18, .29);
  for (let i = 0; i < 4; i++) drum(vacuum, 'copper', -.21 + i * .14, .12, 0, .075, .11);
  conduit(root, 'blue', [right + .05, .92, .60], [right + 1.17, .9, -.40], .055);

  return [
    part('真空走台', '限位卡扣固定贴膜框架，真空承片台沿两根导轨送料。', [left, .99, .45],
      t => { stage.position.set(left, .8 + .25 * (1 - t), .28 + 1.55 * (1 - t)); },
      p => { stage.position.z = .28 + Math.sin(p * Math.PI * 2) * .62; }),
    part('相向双主轴', '两个独立主轴各带一张刀片，冷却喷管对准刀缘。走台从刀片下通过。', [left, 1.53, 0],
      t => {
        saws.forEach(({ saw, side }, i) => {
          saw.position.set(left + side * (.78 + .47 * (1 - t)), 1.56 + .38 * (1 - t), side * .16);
          blades[i].rotation.x = 0;
        });
      },
      p => {
        blades.forEach((blade, i) => { blade.rotation.x = p * Math.PI * (i === 0 ? -12 : 12); });
        stage.position.z = .28 + Math.sin(p * Math.PI * 2) * .70;
      }),
    part('晶粒与基板定位', '供料台转位，视觉模组在拾取前识别晶粒。基板导轨把下一处键合位置送到工位。', [right + .14, 1.37, .45],
      t => {
        alignment.position.set(right + .52, 2.23 + (1 - t) * .75, -.49);
        frame.position.set(right - .58, .99 + .16 * (1 - t), .63 + .68 * (1 - t));
        frame.rotation.y = 0;
        substrate.position.x = right + .68 + .60 * (1 - t);
        die.position.set(right - .58, 1.13 + .16 * (1 - t), .63 + .68 * (1 - t));
      },
      p => {
        frame.rotation.y = p * Math.PI;
        alignment.position.x = right + .52 + Math.sin(p * Math.PI * 2) * .23;
        substrate.position.x = right + .68 + ease(p, .30, .74) * .36;
      }),
    part('旋转贴装头', '吸针下降拾取晶粒，回升后绕转台摆向基板，再下降贴装。', [right + .04, 1.48, .65],
      t => {
        arm.position.y = 1.81 + .65 * (1 - t);
        arm.rotation.y = Math.PI;
        nozzle.position.y = -.11 - .32 * (1 - t);
      },
      p => {
        const sweep = ease(p, .25, .65);
        const dip = (ease(p, 0, .11) - ease(p, .13, .24)) * .28
          + (ease(p, .68, .79) - ease(p, .82, .98)) * .26;
        arm.rotation.y = Math.PI * (1 - sweep);
        nozzle.position.y = -.11 - dip;
        die.position.set(right - .58, 1.13, .63);
        if (p >= .13 && p < .82) {
          die.position.set(right + .05 + Math.cos(arm.rotation.y) * .63,
            arm.position.y + nozzle.position.y - .29,
            .63 - Math.sin(arm.rotation.y) * .63);
        } else if (p >= .82) {
          die.position.set(right + .68, 1.18, .63);
        }
      }),
  ];
}

function testCell(root, shell) {
  const rackX = -2.59;
  const handlerX = 1.02;
  bench(root, rackX, -.05, 1.89, 3.3);
  bench(root, handlerX, -.05, 4.6, 3.65);
  casework(shell, handlerX, .53, -.05, 4.51, 2.60, 3.45, 'purple');
  casework(shell, rackX, .53, -.05, 1.77, 2.66, 3.12, 'blue');

  for (const x of [rackX - .75, rackX + .75]) {
    block(root, 'frame', x, 1.78, -.51, .10, 2.49, 1.34);
  }
  block(root, 'charcoal', rackX, 1.78, -1.19, 1.53, 2.50, .1);
  for (const y of [.56, 1.03, 1.5, 1.98, 2.49, 3.03]) {
    block(root, 'frame', rackX, y, -.50, 1.53, .08, 1.35);
  }
  const cards = [];
  for (let i = 0; i < 4; i++) {
    const card = group(root, '测试仪通道卡', rackX, .79 + i * .48, -.46);
    block(card, 'board', 0, 0, 0, 1.33, .06, .97);
    block(card, 'steelDark', 0, -.035, .52, 1.43, .34, .11);
    block(card, 'steel', -.45, -.02, .59, .13, .23, .07);
    for (let j = 0; j < 6; j++) {
      block(card, 'charcoal', -.46 + j * .18, .07, -.12, .12, .09, .46);
      block(card, 'gold', -.46 + j * .18, .057, .35, .09, .035, .12);
    }
    const led = moving(block(card, 'green', .51, 0, .593, .09, .05, .035));
    for (let j = 0; j < 5; j++) block(card, 'charcoal', -.29 + j * .11, -.11, .593, .076, .035, .037);
    cards.push({ card, led });
  }
  const leads = group(root, '信号线束', rackX + .8, 1.82, -.98);
  for (let i = 0; i < 4; i++) {
    const z = i * -.08;
    conduit(leads, i % 2 ? 'green' : 'blue', [0, 0, z], [.65, 0, z], .048);
    conduit(leads, i % 2 ? 'green' : 'blue', [.65, 0, z], [1.55, -.61, z], .048);
    conduit(leads, i % 2 ? 'green' : 'blue', [1.55, -.61, z], [2.72, -.61, z + .26], .048);
  }

  const pulses = [];
  for (let i = 0; i < 4; i++) {
    const pulse = moving(drum(leads, 'gold', 0, 0, 0, .10, .12, 'x'));
    pulse.visible = false;
    pulses.push(pulse);
  }

  const trays = [];
  for (const [i, name, color] of [
    [0, '上料盘', 'blue'], [1, '合格盘', 'green'], [2, '复核盘', 'red'],
  ]) {
    const x = handlerX - 1.17 + i * 1.17;
    const lift = group(root, name, x, .96, .96);
    motor(root, x, .69, 1.06, .14, .34, 'y');
    block(lift, 'frame', 0, -.11, 0, .97, .13, .84);
    block(lift, color, 0, 0, 0, .87, .11, .74);
    for (let col = -1; col <= 1; col++) {
      for (let row = -1; row <= 1; row++) {
        block(lift, 'steelDark', col * .255, .064, row * .22, .17, .025, .15);
        if (i === 0 && (col !== 0 || row !== 0)) chip(lift, col * .255, .097, row * .22, .12);
      }
    }
    trays.push(lift);
  }

  const inputX = trays[0].position.x;
  const inputZ = trays[0].position.z;
  const socketX = handlerX + .14;
  const socketZ = -.66;
  const outputX = trays[1].position.x;
  const trayChipY = 1.064;
  const contactChipY = 1.400;
  const airborneChipY = 1.576;
  const activeChip = chip(root, inputX, trayChipY, inputZ, .18);
  const socket = group(root, '温控插座', socketX, 1.18, socketZ);
  block(root, 'blue', socketX, .77, socketZ, 1.12, .48, .89);
  block(socket, 'steel', 0, -.13, 0, 1.05, .17, .77);
  block(socket, 'board', 0, -.025, 0, .78, .082, .62);
  block(socket, 'charcoal', 0, .085, 0, .52, .18, .41);
  for (const side of [-1, 1]) {
    for (let i = -2; i <= 2; i++) {
      block(socket, 'gold', side * .19, .183, i * .05, .054, .02, .032);
    }
  }
  const lid = group(socket, '压接头', 0, .44, 0);
  block(lid, 'copper', 0, 0, 0, .37, .11, .31);
  for (const x of [-.25, .25]) drum(lid, 'steel', x, 0, 0, .083, .29);
  const indicator = moving(block(socket, 'amber', .37, .17, .26, .12, .10, .08));
  conduit(root, 'blue', [socketX - .42, .63, socketZ], [socketX - .66, .71, socketZ - .49], .075);
  conduit(root, 'copper', [socketX + .42, .63, socketZ], [socketX + .63, .71, socketZ - .49], .075);

  for (const side of [-1, 1]) {
    block(root, 'frame', handlerX + side * 1.85, 1.47, -.83, .19, 1.87, .25);
    block(root, 'frame', handlerX + side * 1.85, 1.47, 1.38, .19, 1.87, .25);
  }
  railPair(root, handlerX, 2.36, .24, 2.21, 3.95, 'x');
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

  return [
    part('料盘与升降机构', '升降台将输入盘送到取料面，输出盘接收合格和复核器件。', [handlerX, 1.04, .92],
      t => {
        trays.forEach((tray, i) => {
          tray.position.y = .96 + .25 * (1 - t);
          tray.position.z = .96 + (.65 + i * .10) * (1 - t);
        });
        activeChip.position.set(inputX, trayChipY + .25 * (1 - t), inputZ + .65 * (1 - t));
      },
      p => {
        trays[0].position.y = .96 + (ease(p, 0, .35) - ease(p, .68, 1)) * .28;
        trays[1].position.y = .96 + (ease(p, .45, .66) - ease(p, .83, 1)) * .21;
        activeChip.position.y = trays[0].position.y + trayChipY - .96;
      }),
    part('XY 取放桥', '滑架沿两条轴线把器件送往插座；测完以后由吸头带到输出盘。', [handlerX, 1.77, .32],
      t => {
        bridge.position.set(inputX, 2.31 + .59 * (1 - t), .21);
        head.position.z = inputZ - bridge.position.z;
        pickup.position.y = -.19;
        activeChip.position.set(inputX, trayChipY, inputZ);
      },
      p => {
        const intoTest = ease(p, .16, .36);
        const toOutput = ease(p, .72, .88);
        bridge.position.x = lerp(lerp(inputX, socketX, intoTest), outputX, toOutput);
        head.position.z = lerp(lerp(inputZ, socketZ, intoTest), inputZ, toOutput) - bridge.position.z;
        const trayStroke = (ease(p, .01, .08) - ease(p, .09, .16)
          + ease(p, .89, .95) - ease(p, .95, 1)) * (airborneChipY - trayChipY);
        const socketStroke = (ease(p, .37, .46) - ease(p, .47, .53)
          + ease(p, .60, .65) - ease(p, .65, .72)) * (airborneChipY - contactChipY);
        const dip = trayStroke + socketStroke;
        pickup.position.y = -.19 - dip;
        lid.position.z = .62;
        if ((p >= .08 && p < .46) || (p >= .65 && p < .95)) {
          activeChip.position.set(bridge.position.x, airborneChipY - dip, bridge.position.z + head.position.z);
        } else if (p >= .46 && p < .65) {
          activeChip.position.set(socketX, contactChipY, socketZ);
        } else if (p >= .95) {
          activeChip.position.set(outputX, trayChipY, inputZ);
        }
      }),
    part('温控插座', '插座将器件端子接到负载板。压头下降保持接触，底部送回温控流体。', [socketX, 1.49, socketZ],
      t => {
        socket.position.y = 1.18 + (1 - t) * .39;
        lid.position.set(0, .44 + (1 - t) * .39, 0);
        indicator.material = materials.amber;
      },
      p => {
        const pressed = ease(p, .17, .38) - ease(p, .72, .92);
        lid.position.y = .44 - .14 * pressed;
        activeChip.position.set(socketX, contactChipY, socketZ);
        indicator.material = pressed > .95 ? materials.green : materials.amber;
      }),
    part('自动测试机柜', '可抽换通道卡接到测试头，经线束和负载板把信号送到器件触点。', [rackX, 1.66, .17],
      t => {
        cards.forEach(({ card, led }, i) => {
          card.position.z = -.46 + (1 - t) * (1.36 - .19 * i);
          led.material = materials.green;
          pulses[i].visible = false;
          pulses[i].position.set(0, 0, i * -.08);
        });
      },
      p => {
        cards.forEach(({ led }, i) => {
          const position = p * 3.1 - i * .28;
          const signal = pulses[i];
          signal.visible = position > 0 && position < 2.72;
          signal.position.set(position, -.61 * THREE.MathUtils.clamp((position - .65) / .9, 0, 1),
            i * -.08 + .26 * THREE.MathUtils.clamp((position - 1.55) / 1.17, 0, 1));
          led.material = signal.visible ? materials.amber : materials.green;
        });
        indicator.material = p > .5 ? materials.green : materials.amber;
      }),
  ];
}

export function buildCutaway(id) {
  const root = new THREE.Group();
  root.name = id;
  const shell = group(root, '面板和上盖');
  let parts;
  if (id === 'PK-11') parts = dicing(root, shell);
  else if (id === 'FT-12') parts = testCell(root, shell);
  else throw new RangeError('Unsupported packaging cutaway: ' + id);
  batchRigidParts(root);

  return {
    root,
    shell,
    assemblies: parts.map(({ name, detail, target }) => ({ name, detail, target })),
    animate(index, mode, phase) {
      const current = parts[index];
      const t = THREE.MathUtils.clamp(phase, 0, 1);
      for (const entry of parts) entry.mount(1);
      if (mode === 'assemble') current.mount(ease(t, 0, 1));
      else current.run(t);
    },
  };
}
