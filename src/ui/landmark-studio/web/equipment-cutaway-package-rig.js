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
  return part;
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

function bench(parent, x, z, w, d) {
  block(parent, 'frame', x, .22, z, w, .44, d);
  block(parent, 'steel', x, .47, z, w + .08, .09, d + .08);
  for (const dx of [-w * .39, w * .39]) {
    for (const dz of [-d * .38, d * .38]) {
      block(parent, 'charcoal', x + dx, .04, z + dz, .3, .08, .28);
    }
  }
}

const guardingGlass = materials.steelDark.clone();
guardingGlass.transparent = true;
guardingGlass.depthWrite = false;
guardingGlass.opacity = .38;

function glazing(parent, x, y, z, width, height, depth) {
  const pane = block(parent, 'steelDark', x, y, z, width, height, depth);
  pane.material = guardingGlass;
  return pane;
}

function signalTower(parent, x, y, z) {
  drum(parent, 'steelDark', x, y+.153, z, .061, .306);
  for (const [level, color] of ['green','amber','red'].entries()) {
    drum(parent, color, x, y+.34+level*.086, z, .120, .084);
  }
}

function emergencyStop(parent, x, y, z) {
  drum(parent, 'amber', x, y, z, .155, .027, 'z');
  drum(parent, 'red', x, y, z+.028, .099, .045, 'z');
}

function operatorScreen(parent, x, y, z, width, height) {
  block(parent, 'charcoal', x, y, z, width+.088, height+.10, .085);
  block(parent, 'steelDark', x, y, z+.05, width, height, .021);
  block(parent, 'white', x-.04*width, y+.34*height, z+.065, .8*width, .065*height, .009);
  for (const side of [-1,1]) {
    block(parent, 'steel', x+side*.23*width, y-.061*height, z+.065, .37*width, .44*height, .008);
  }
}

function vents(parent, x, y, z, width, height) {
  block(parent, 'charcoal', x, y, z, width, height, .024);
  for (let index=1; index<8; index++) {
    block(parent, 'steelDark', x, y+height*(index/8-.5), z+.015, width*.97, .023, .016);
  }
}

function part(name, detail, target, mount, run, view) {
  return { name, detail, target: point(...target), mount, run, view };
}

function makeInspection(root, shell, parts, beforePose = () => {}) {
  batchRigidParts(root);
  return {
    root,
    shell,
    assemblies: parts.map(({ name, detail, target, view }) => ({ name, detail, target, view })),
    animate(index, mode, phase) {
      const current = parts[index];
      const t = THREE.MathUtils.clamp(phase, 0, 1);
      beforePose(index);
      for (const entry of parts) {
        const selected = entry === current;
        entry.mount(1, selected && mode === 'run', selected && mode !== 'shell');
      }
      if (mode === 'assemble') current.mount(ease(t, 0, 1), false, true);
      else current.run(t);
    },
  };
}

export {
  geometry, materials, point, ease, lerp, group, mesh, block, moving,
  batchRigidParts, drum, rim, conduit, railPair, motor, bench, glazing,
  signalTower, emergencyStop, operatorScreen, vents, part, makeInspection,
};
