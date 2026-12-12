import * as THREE from 'three';

const ink = 0x263d42;
const white = 0xf7f3e4;
const aluminum = 0xa8bfc0;
const screen = 0x4b8085;
const amber = 0xeab15c;
const asphalt = 0xa8b3a6;
const mint = 0x93a995;
const shapes = {
  box: new THREE.BoxGeometry(),
  drum: new THREE.CylinderGeometry(1, 1, 1, 16),
  cone: new THREE.ConeGeometry(1, 1, 8),
  crown: new THREE.IcosahedronGeometry(1, 1),
  torus: new THREE.TorusGeometry(1, .07, 8, 18),
};
const finish = new THREE.MeshStandardMaterial({ roughness: .78 });

function solidBatch() {
  const marks = Object.fromEntries(Object.keys(shapes).map(shape => [shape, []]));
  const frame = new THREE.Object3D();
  const color = new THREE.Color();
  return {
    add(shape, shade, x, y, z, width, height, depth, yaw = 0, pitch = 0) {
      frame.position.set(x, y, z);
      frame.rotation.set(pitch, yaw, 0);
      frame.scale.set(width, height, depth);
      frame.updateMatrix();
      marks[shape].push({ matrix: frame.matrix.clone(), shade });
    },
    mount(scene) {
      for (const [shape, parts] of Object.entries(marks)) {
        if (!parts.length) continue;
        const mesh = new THREE.InstancedMesh(shapes[shape], finish, parts.length);
        parts.forEach(({ matrix, shade }, index) => {
          mesh.setMatrixAt(index, matrix);
          mesh.setColorAt(index, color.setHex(shade));
        });
        scene.add(mesh);
      }
    },
  };
}

function fixtures(add, x, z) {
  function box(color, dx, y, dz, w, h, d, yaw = 0) {
    add('box', color, x + dx, y, z + dz, w, h, d, yaw);
  }
  function drum(color, dx, y, dz, r, h, pitch = 0, yaw = 0) {
    add('drum', color, x + dx, y, z + dz, r, h, r, yaw, pitch);
  }
  function ring(color, dx, y, dz, r, vertical = false, yaw = 0) {
    add('torus', color, x + dx, y, z + dz, r, r, r, yaw, vertical ? 0 : Math.PI / 2);
  }
  function rail(color, dx, y, dz, width, depth) {
    box(color, dx, y, dz, width, .14, depth);
  }
  function bench(dx, dz, width = 2.2, depth = 1.05) {
    box(ink, dx, .50, dz, width - .25, .72, depth - .22);
    box(white, dx, .94, dz, width, .17, depth);
    box(mint, dx - .18, .53, dz + depth / 2 - .09, width * .58, .36, .12);
  }
  function console(dx, dz, tint = screen) {
    box(white, dx, .63, dz, .56, .94, .45);
    box(ink, dx, 1.18, dz, .74, .42, .21);
    box(tint, dx, 1.19, dz + .113, .57, .29, .025);
  }
  function rack(dx, dz, width = 1.8) {
    box(ink, dx, .9, dz, width, 1.55, .72);
    for (const height of [.38, .85, 1.32]) {
      box(aluminum, dx, height, dz + .37, width - .24, .13, .15);
      box(amber, dx + .25, height + .15, dz + .16, .39, .26, .37);
    }
  }
  return { box, drum, ring, rail, bench, console, rack };
}

function transport({ box, drum, rail, bench, rack }, accent) {
  for (const y of [-2.75, -.75, 1.25]) {
    for (const x of [-4.65, 1.28]) box(aluminum, x, 1.65, y, .22, 2.9, .28);
  }
  for (const z of [-2.6, -1.45]) rail(amber, -1.7, 2.92, z, 6, .2);
  box(white, -2.5, 2.66, -2.03, 1.54, .44, 1.02);
  rail(accent, -2.5, 2.41, -2.03, 1.44, .84);
  box(ink, -2.5, 2.08, -2.03, .12, .66, .1);
  box(accent, -2.5, 1.68, -2.03, .66, .38, .58);
  rack(3.95, -2.9, 1.45);
  rack(3.95, -.94, 1.45);
  bench(-.4, .35, 2.9);
  for (const x of [-1.13, .38]) drum(ink, x, 1.17, .35, .2, .29);
}

function deposition({ box, drum, ring, bench, console }, accent) {
  box(ink, -.62, .42, -1.8, 6.45, .56, 2.36);
  for (const x of [-2.8, -.6, 1.62]) {
    drum(white, x, .98, -1.8, .91, 1.18);
    drum(accent, x, 1.55, -1.8, .84, .24);
    ring(aluminum, x, 1.72, -1.8, .64);
    drum(ink, x, 1.66, -1.8, .29, .12);
    box(aluminum, x, .94, -.92, .57, .38, .26);
  }
  bench(-3.8, .8, 2.0);
  drum(accent, -3.8, 1.17, .8, .56, .27);
  console(3.8, -.5);
}

function optics({ box, drum, ring, rail, bench, console }, accent) {
  box(ink, -.30, .37, -1.52, 7.54, .44, 2.88);
  box(white, -.30, .76, -1.52, 7.45, .37, 2.78);
  for (const x of [-3.65, -1.1, 1.5, 3.35]) {
    box(aluminum, x, 1.12, -1.52, .26, .44, 1.72);
    ring(accent, x, 1.83, -1.52, .64, true, Math.PI / 2);
  }
  rail(accent, -.12, 1.82, -1.52, 7.07, .085);
  drum(white, 3.36, 1.13, -1.52, .54, .48, Math.PI / 2, Math.PI / 2);
  bench(-3.65, .69, 1.75);
  console(3.85, .35);
}

function etch({ box, drum, ring, rack, bench }, accent) {
  const centers = [[-3.03, -1.7], [0, -1.7]];
  for (const [x, z] of centers) {
    box(aluminum, x, .51, z, 2.43, .72, 2.22);
    drum(ink, x, 1.08, z, 1.07, .39);
    drum(white, x, 1.39, z, .93, .28);
    drum(accent, x, 1.6, z, .58, .18);
    ring(aluminum, x, 1.71, z, .38);
    box(accent, x, .76, z + 1.14, .49, .29, .18);
  }
  rack(3.74, -2.89, 2.2);
  bench(3.4, -.55, 2.1);
  drum(accent, 3.35, 1.23, -.56, .48, .42);
}

function metrology({ box, drum, bench, console }, accent) {
  box(white, -1.42, .47, -1.36, 4.78, .68, 3.02);
  for (const x of [-3.45, .58]) box(aluminum, x, 1.36, -1.36, .30, 1.52, 2.58);
  box(ink, -1.43, 2.13, -1.36, 4.3, .25, 1.34);
  box(ink, -1.45, .90, -1.35, 3.36, .18, 1.83);
  drum(aluminum, -1.46, 1.06, -1.36, .63, .15);
  drum(accent, -1.46, 1.15, -1.36, .51, .045);
  drum(white, -1.46, 1.76, -1.36, .38, .52);
  console(2.58, -1.34, accent);
  bench(3.69, .51, 1.54);
}

function probe({ box, drum, rail, console, bench }, accent) {
  for (const x of [-3.1, .16]) {
    box(white, x, .48, -1.9, 2.62, .65, 2.34);
    box(ink, x, 1.05, -1.9, 2.28, .30, 2.01);
    drum(aluminum, x, 1.27, -1.9, .61, .16);
    box(accent, x, 1.84, -2.87, .68, 1.74, .26);
    rail(aluminum, x, 2.04, -2.36, 1.04, .9);
    drum(amber, x, 1.78, -1.94, .34, .52);
    console(x + .87, -.08, accent);
  }
  bench(3.72, -2.45, 1.62);
  box(accent, 3.66, 1.24, -2.43, .91, .41, .65);
}

function cleaning({ box, drum, ring, rail, rack }, accent) {
  box(white, -.60, .67, -1.5, 6.85, 1.04, 2.75);
  for (const x of [-2.9, -.6, 1.7]) {
    ring(accent, x, 1.32, -1.50, .82);
    drum(ink, x, 1.22, -1.5, .72, .19);
    drum(aluminum, x, 1.36, -1.5, .42, .12);
    box(accent, x + .58, 1.55, -1.52, .18, .57, .18);
    rail(aluminum, x + .28, 1.81, -1.52, .64, .16);
    box(accent, x, .60, -.10, 1.29, .38, .07);
  }
  rack(4.08, -2.56, 1.15);
}

function coating({ box, drum, ring, console }, accent) {
  box(ink, -.18, .37, -1.63, 7.58, .44, 2.8);
  for (const [index, x] of [-2.8, 0, 2.8].entries()) {
    box(white, x, 1.12, -1.63, 2.18, 1.31, 2.70);
    box(aluminum, x, 1.26, -.25, 1.68, .77, .14);
    if (index === 1) {
      for (const y of [1.9, 2.11, 2.32]) {
        box(accent, x, y, -1.65, 1.75, .14, 1.86);
      }
    } else {
      ring(accent, x, 1.86, -1.64, .71);
      drum(ink, x, 1.78, -1.64, .59, .15);
    }
  }
  console(3.88, .65, accent);
}

function implantation({ box, drum, ring, console }, accent) {
  box(white, -3.36, .91, -2.45, 2.16, 1.54, 2.30);
  box(ink, 3.4, 1.04, -.33, 1.8, 1.80, 2.30);
  drum(aluminum, -1.23, 1.25, -2.43, .38, 2.48, Math.PI / 2, Math.PI / 2);
  drum(accent, .32, 1.22, -2.43, .67, 1.15, Math.PI / 2, Math.PI / 2);
  box(aluminum, 1.14, 1.24, -1.58, 1.98, .56, .55, -.82);
  for (const x of [-1.9, -.7, .80]) ring(ink, x, 1.24, -2.43, .46, true, Math.PI / 2);
  box(accent, 3.4, 1.08, .85, 1.31, 1.13, .08);
  console(-3.56, .33, accent);
}

function polishing({ box, drum, ring, rail, bench }, accent) {
  box(white, -.74, .61, -1.53, 6.7, .90, 2.68);
  for (const x of [-2.9, -.63, 1.65]) {
    drum(ink, x, 1.2, -1.54, .86, .28);
    drum(accent, x, 1.41, -1.54, .78, .14);
    ring(white, x, 1.48, -1.54, .60);
    box(aluminum, x + .69, 1.56, -2.43, .20, .93, .23);
    rail(aluminum, x + .29, 2.02, -1.99, .96, .19);
    drum(amber, x - .16, 1.92, -1.94, .25, .20);
  }
  bench(3.99, -2.23, 1.4, 1.6);
  drum(accent, 3.96, 1.16, -2.24, .43, .3);
}

function dicing({ box, drum, rail, console }, accent) {
  box(white, -2.09, .60, -1.65, 4.38, .90, 2.64);
  box(ink, -2.10, 1.12, -1.65, 3.21, .2, 1.55);
  drum(aluminum, -2.1, 1.27, -1.65, .60, .14);
  for (const x of [-3.39, -.78]) {
    box(accent, x, 1.88, -1.65, .51, 1.56, .68);
    drum(amber, x, 1.59, -1.65, .32, .09, Math.PI / 2, Math.PI / 2);
  }
  box(white, 2.46, .67, -1.40, 2.40, 1.06, 2.36);
  rail(aluminum, 2.46, 2.24, -1.41, 2.4, .25);
  box(accent, 2.38, 1.93, -1.41, .37, .60, .37);
  console(3.87, .53, accent);
}

function test({ box, rail, console, rack }, accent) {
  for (const x of [-3.71, -2.58, -1.45]) {
    rack(x, -2.56, .87);
    box(accent, x, 1.47, -2.17, .60, .16, .08);
  }
  box(white, 2.15, .65, -1.28, 4.07, .99, 2.79);
  for (const x of [.8, 2.14, 3.48]) {
    box(accent, x, 1.25, -1.3, 1.07, .16, 1.03);
    for (const z of [-1.58, -1.31, -1.04]) box(ink, x, 1.36, z, .71, .08, .12);
  }
  rail(aluminum, 2.15, 2.1, -1.34, 4.1, .2);
  box(amber, 2.41, 1.72, -1.34, .38, .78, .32);
  console(4.19, .64, accent);
}

const workshops = [
  ['ST-01', '天车与库架', '洁净搬运系统从装配、试车到安装和首次接盒。', 0x147b73, transport],
  ['DP-02', '薄膜沉积', '在装配台合装反应腔、气体分布板和转位台，再测膜厚均匀性。', 0x477da6, deposition],
  ['LI-03', 'EUV 光刻', '汇合光源、反射光学与工件台，在总装台做整机测试。', 0x7a68a2, optics],
  ['ET-04', '等离子刻蚀', '装配真空腔、射频模块和静电吸盘，安排气密及刻蚀检查。', 0x8a6595, etch],
  ['IN-05', '光学量测', '在隔振基座上装配光学头、探测器和样品台，用标定片复测。', 0x427b91, metrology],
  ['TE-06', '晶圆探针', '装配承片台和探针卡接口，用参考片验证接触与信号。', 0x5e895a, probe],
  ['WC-07', '单片清洗', '成套装配旋转卡盘、喷淋臂和集液杯，再跑一次湿试。', 0x3d928b, cleaning],
  ['CT-08', '涂胶显影', '把旋涂、热板和显影单元接入传片机构，验证交接。', 0xb87548, coating],
  ['IM-09', '离子注入', '分段装配离子源、分析磁铁、束线和晶圆终端。', 0xb18546, implantation],
  ['CP-10', 'CMP 抛光', '把载头、抛光盘、修整器和清洗模块合成整机。', 0x927556, polishing],
  ['PK-11', '划片与贴装', '独立装配划片主轴和贴装头，再分别验证走台和拾取。', 0xb06f60, dicing],
  ['FT-12', '封装终测', '把测试机柜与分选机联调，用参考芯片验证进出盘。', 0x746a9d, test],
];

function shopShell(add, x, z, accent, serial) {
  const { box, bench, rack } = fixtures(add, x, z);
  box(0x536961, 0, .00, 0, 12.75, .28, 10);
  box(0xf0ebd7, 0, .16, 0, 12.5, .21, 9.76);
  box(0xd8e1d1, -.25, .276, -1.14, 10.46, .035, 6.77);
  box(0xf5eee0, 0, .291, 3.66, 12.13, .06, 1.82);
  box(accent, 0, .329, 3.02, 12.10, .018, .082);
  box(white, 0, 1.14, -4.74, 12.46, 1.77, .29);
  box(accent, 0, 1.97, -4.73, 12.46, .20, .40);
  for (const dx of [-5.6, -2.8, 0, 2.8, 5.6]) {
    box(0xe2e1d3, dx, 1.21, -4.52, .21, 1.53, .17);
  }
  for (const dx of [-6.05, 6.05]) {
    box(white, dx, .66, -.93, .24, .77, 7.48);
    box(accent, dx, 1.1, -.93, .33, .14, 7.48);
    for (const dz of [-4.17, .43, 3.8]) box(aluminum, dx, 1.26, dz, .30, 1.90, .28);
  }
  for (const dx of [-4.48, -3.86, -3.24]) {
    box(white, dx, .08, 5.23, .33, .02, 1.0);
  }
  if (serial % 3 === 0) {
    rack(-4.65, -3.6, 1.15);
  } else {
    bench(4.42, 1.72, 1.4, .75);
  }
  box(accent, -5.08, .54, 3.66, .43, .48, .72);
  box(amber, 5.05, .52, 3.68, .63, .44, .65);
}

function plant(add, x, z, style) {
  const scale = [.95, 1.12, .82][style];
  const foliage = [0x7fa975, 0x5d906f, 0x9bb676][style];
  add('drum', 0xa5b18b, x, .014, z, .91, .04, .68);
  add('drum', 0x836f54, x, .60, z, .12, 1.19, .12);
  if (style === 1) {
    for (const [y, radius] of [[1.4, .87], [2.04, .72], [2.67, .53]]) {
      add('cone', foliage, x, y, z, radius, 1.39, radius, .35);
    }
  } else {
    add('crown', foliage, x, 1.48, z, .94 * scale, 1.05 * scale, .88 * scale, .4);
    add('crown', 0xa2bf83, x - .35, 1.78, z - .29, .64 * scale, .78 * scale, .60 * scale);
  }
}

function buildLandscape(add) {
  const { box, rail } = fixtures(add, 0, 0);
  box(0x728b71, 0, -.48, 0, 62.9, .48, 48.9);
  box(0xc8d3aa, 0, -.18, 0, 62.9, .16, 48.9);
  box(asphalt, 0, -.082, 0, 57.8, .032, 43.4);
  for (const z of [-8.2, 7.4, 21.82, -21.67]) {
    box(0xdbcdb3, 0, -.051, z, 57.5, .024, .62);
  }
  for (const x of [-28.86, -.05, 28.81]) box(0xddd0b9, x, -.049, 0, .52, .024, 43.8);
  for (const z of [-7.6, 8.15]) {
    for (let x = -25; x < 27; x += 2) {
      box(0xf5ead2, x, -.048, z, .84, .018, .095);
    }
  }
  for (const x of [-29.89, 29.89]) {
    box(0x9eb47f, x, -.019, 0, 1.92, .08, 45.4);
    for (let i = 0; i < 9; i++) plant(add, x, -19.9 + i * 4.86, i % 3);
  }
  for (const z of [-23.0, 23.04]) {
    box(0xb1c18f, 0, -.018, z, 57.2, .08, 1.8);
    for (let x = -24; x <= 24; x += 6) {
      if (Math.abs(x) > .1) plant(add, x, z, Math.abs(x / 6) % 3);
    }
  }
  for (const x of [-14.6, 14.6]) {
    for (const z of [-7.54, 7.98]) {
      box(0xafc092, x, -.02, z, 1.45, .13, 1.35);
      plant(add, x, z, x > 0 ? 1 : 0);
      rail(white, x, .28, z + .9, .96, .26);
    }
  }
  for (let x = -26.7; x <= 27; x += 7.6) {
    for (const z of [-22.16, 22.25]) {
      box(ink, x, .76, z, .07, 1.48, .07);
      box(white, x, 1.49, z - .16, .26, .1, .45);
    }
  }
}

function serviceCart(scene, z, color, phase) {
  const cart = new THREE.Group();
  cart.position.z = z;
  const batch = solidBatch();
  const { box } = fixtures(batch.add, 0, 0);
  box(ink, 0, .27, 0, 1.35, .26, .63);
  box(color, -.36, .49, 0, .52, .41, .63);
  box(amber, .28, .43, 0, .48, .33, .51);
  box(0x57777f, -.31, .60, .326, .33, .19, .035);
  for (const x of [-.48, .47]) {
    for (const z of [-.27, .27]) box(ink, x, .1, z, .23, .20, .13);
  }
  batch.mount(cart);
  scene.add(cart);
  return { cart, phase };
}

// An embedded inspection only needs the catalogue entry. Keep the anchor,
// geometry and vehicle allocation on the walkable campus path.
export function inspectionRoom(id) {
  const match = workshops.find(([key]) => key === id);
  return match && { id, name:match[1] };
}

export function buildCampus(scene) {
  const batch = solidBatch();
  buildLandscape(batch.add);
  const rooms = workshops.map(([id, name, work, color, install], index) => {
    const x = (index % 4 - 1.5) * 14.63;
    const z = (Math.floor(index / 4) - 1) * 14.84;
    shopShell(batch.add, x, z, color, index);
    install(fixtures(batch.add, x, z), color);
    return { id, name, work, color, position: new THREE.Vector3(x, 1.3, z + 3.54) };
  });
  batch.mount(scene);
  const carts = [
    serviceCart(scene, -5.83, 0xeee6d5, .0),
    serviceCart(scene, 8.53, 0x82a49b, .44),
    serviceCart(scene, 22.4, 0xc4a877, .7),
  ];
  function animate(time = 0) {
    for (const { cart, phase } of carts) {
      const progress = ((time / 47 + phase) % 1 + 1) % 1;
      const out = progress < .5 ? progress * 2 : (1 - progress) * 2;
      cart.position.x = -26.4 + 52.8 * out;
      cart.rotation.y = progress < .5 ? Math.PI : 0;
    }
  }
  animate();
  return { rooms, animate };
}
