import * as THREE from 'three';

const shapes = {
  box: new THREE.BoxGeometry(),
  drum: new THREE.CylinderGeometry(.5, .5, 1, 24),
  ball: new THREE.SphereGeometry(.5, 16, 10),
  ring: new THREE.TorusGeometry(.5, .055, 8, 24),
};
const colors = {
  pearl: 0xebe6d5, navy: 0x2b4350, steel: 0x76949b, silver: 0xafbdbe,
  teal: 0x4b9a93, amber: 0xe3a449, copper: 0xb96b4f, rubber: 0x28323a,
  glass: 0x91c2cf, white: 0xf7f3e5, green: 0x73bf8d,
};
const materials = new Map();

function material(value) {
  const color = colors[value] ?? value;
  if (!materials.has(color)) {
    materials.set(color, new THREE.MeshStandardMaterial({color, roughness:.66, metalness:.14}));
  }
  return materials.get(color);
}

function group(parent, name, x=0, y=0, z=0) {
  const node = new THREE.Group();
  node.name = name;
  node.position.set(x, y, z);
  parent.add(node);
  return node;
}

function mesh(parent, type, paint, x, y, z, w, h, d) {
  const node = new THREE.Mesh(shapes[type], material(paint));
  node.position.set(x, y, z);
  node.scale.set(w, h, d);
  parent.add(node);
  return node;
}

function axis(node, direction) {
  if (direction === 'x') node.rotation.z = -Math.PI / 2;
  if (direction === 'z') node.rotation.x = Math.PI / 2;
  return node;
}

function box(parent, paint, x,y,z,w,h,d) {
  return mesh(parent, 'box', paint, x,y,z,w,h,d);
}

function drum(parent, paint, x,y,z,d,h,direction='y') {
  return axis(mesh(parent, 'drum', paint, x,y,z,d,h,d), direction);
}

function ball(parent, paint, x,y,z,w,h,d) {
  return mesh(parent, 'ball', paint, x,y,z,w,h,d);
}

function ring(parent, paint, x,y,z,direction,diameter) {
  const node = mesh(parent, 'ring', paint, x,y,z,diameter,diameter,diameter);
  if (direction === 'y') node.rotation.x = -Math.PI / 2;
  if (direction === 'x') node.rotation.y = Math.PI / 2;
  return node;
}

function link(parent, paint, from, to, diameter) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const delta = b.clone().sub(a);
  const center = a.lerp(b, .5);
  const tube = drum(parent, paint, center.x, center.y, center.z, diameter, delta.length());
  tube.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
  return tube;
}

function bolts(parent, points, direction='y', diameter=.075, paint='silver') {
  return points.map(([x,y,z]) => drum(parent, paint, x,y,z,diameter,diameter * .45,direction));
}

export const rig = {group, box, drum, ball, ring, link, bolts, material};

export function assembly(name, detail, x, y, z, mount, run) {
  return {name, detail, target:new THREE.Vector3(x,y,z), mount, run};
}

export function machine(root, shell, assemblies) {
  return {
    root, shell, assemblies,
    animate(index, mode, phase) {
      assemblies.forEach(({mount,run}) => {
        mount(1);
        run(0);
      });
      const part = assemblies[index];
      if (mode === 'assemble') part.mount(THREE.MathUtils.smoothstep(phase,0,1));
      else part.run(phase);
    },
  };
}
