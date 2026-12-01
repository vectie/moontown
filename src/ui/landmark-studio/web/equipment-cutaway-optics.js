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

function cover(root, width, depth, height) {
  const result = group(root);
  const west = -width / 2, east = width / 2, front = depth / 2;
  box(result, 'shell', 0, height, 0, width, .18, depth);
  for (const x of [west, east]) box(result, 'shell', x, (height + .35) / 2, 0, .15, height - .35, depth);
  for (const x of [west * .52, east * .52]) {
    box(result, 'shell', x, 1.19, front, width * .47, 1.63, .15);
    box(result, 'glass', x, height * .70, front, width * .43, height * .33, .19);
    box(result, 'dark', x + width * .15, 1.48, front + .11, .08, .44, .08);
  }
  return result;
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

function unit(width, depth, height) {
  const root = new THREE.Group();
  const motions = [];
  platform(root, width, depth, height);
  const shell = cover(root, width, depth, height);
  function assembly(name, detail, center, offset, build) {
    const node = group(root, ...center);
    const { run, mount } = build(node) ?? {};
    motions.push({ name, detail, target: vector(...center), node, offset: vector(...offset), run, mount });
    return node;
  }
  function result() {
    const assemblies = motions.map(({ name, detail, target }) => ({ name, detail, target }));
    return {
      root, shell, assemblies,
      animate(index, mode, phase) {
        const p = THREE.MathUtils.clamp(phase, 0, 1);
        for (const [current, motion] of motions.entries()) {
          const active = current === index;
          const mounted = mode === 'assemble' && active ? p : 1;
          motion.node.position.copy(motion.target).addScaledVector(motion.offset, 1 - mounted);
          motion.mount?.(mounted);
          motion.run?.(0);
        }
        if (mode === 'run') motions[index]?.run?.(p);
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

function lithography() {
  const { root, assembly, result } = unit(7.1, 4.1, 3.92);
  cabinet(root, -2.78, 1.01, -.91, .78, 1.17, .72, 'green');
  cabinet(root, 2.89, 1.02, -.89, .64, 1.16, .7, 'purple');
  box(root, 'steel', .38, 1.38, -.89, 3.48, .16, .35);
  line(root, 'cable', [[-2.9,.49,-1.2],[-2.9,.49,.6],[-1.21,.49,.6],[-1.21,1.22,.6]]);
  const sourceCenter = [-2.22, 2.18, -.55];
  assembly('锡滴光源与集光镜', '气密模块沿底座入位。两次示意脉冲依次整形锡滴、产生等离子体，集光镜把 EUV 送入照明光路。', sourceCenter, [-.7,.4,.85], node => {
    box(node, 'dark', 0, -.72, 0, 1.48, .17, 1.10);
    fasten(node, 0, -.61, 0, 1.27, .92);
    disc(node, 'frame', -.1, -.2, -.09, .89, .64, 'x');
    for (const x of [-.44,.29]) flange(node, x, -.2, -.09, .94, 'x');
    disc(node, 'mirror', .25, -.1, .34, .61, .12, 'x');
    disc(node, 'steel', -.28, .46, .31, .24, .24);
    disc(node, 'copper', -.28, .25, .31, .13, .27);
    line(node, 'copper', [[-.28,.57,.31],[-.70,.57,.31],[-.70,.57,-.55],[-.70,-.46,-.55]]);
    for (let i=0; i<6; i++) disc(node,'dark',-.73+i*.101,-.29,.49,.17,.055,'x');
    const droplet = sphere(node, 'steel', -.28, .1, .31, .094);
    const plasma = sphere(node, 'pulse', -.28, -.11, .31, .19);
    const incoming = span(node, 'laser', [-.85,-.11,.31],[-.28,-.11,.31],.035);
    return { run(p) {
      droplet.position.y = .15 - p * .36;
      droplet.scale.set(p>.39 && p<.59 ? .15 : .094, p>.39 && p<.59 ? .045 : .094, .094);
      incoming.visible = (p>.35 && p<.43) || (p>.57 && p<.67);
      plasma.visible = p>.57 && p<.73;
    }};
  });
  assembly('反射镜组与掩模台', '支架承载照明镜、反射式掩模与投影镜。光路以紫色示意，剖视中的镜面布置用于说明反射顺序。', [.22,2.54,-.23], [.18,.69,.9], node => {
    box(node,'dark', .04, .02, -.59, 2.13, 1.54, .16);
    box(node,'frame', .06, .81, -.11, 2.03, .11, .99);
    box(node,'frame', .06, -.76, -.11, 2.03, .11, .99);
    const stops = [[-1.55,-.42,-.02],[-.68,.21,.14],[-.20,.64,.14],[.44,.42,.14],[.05,.11,.14],[.65,-.25,.14],[.27,-.56,.14],[.37,-1.29,.14]];
    for (const [i, [x,y,z]] of stops.slice(1,-1).entries()) {
      if (i === 1) continue;
      const mount = group(node,x,y,z);
      mount.rotation.z = i % 2 ? -.39 : .42;
      disc(mount,'dark',0,0,-.015,.41,.17,'z');
      disc(mount,'mirror',0,0,.083,.31,.05,'z');
      for (const dx of [-.19,.19]) box(mount,'steel',dx,0,-.03,.052,.31,.16);
      line(mount,'cable',[[.16,.11,-.12],[.26,.24,-.28],[.26,.24,-.51]]);
    }
    const reticle = group(node,-.20,.64,.14);
    box(reticle,'dark',0,.02,0,.49,.15,.41);
    box(reticle,'steel',0,.105,0,.33,.036,.29);
    for (let i=-2;i<=2;i++) box(reticle,'purple',i*.043,.129,0,.018,.015,.19);
    const beam = group(node);
    line(beam,'light',stops,.044);
    const trace = sphere(node,'pulse',0,0,0,.095);
    return { run(p) {
      reticle.position.z = .14 + Math.sin(2 * Math.PI * p) * .12;
      beam.visible = p > .05 && p < .98;
      trace.visible = beam.visible;
      const travel = p * (stops.length - 1);
      const index = Math.min(stops.length - 2, Math.floor(travel));
      trace.position.copy(vector(...stops[index]).lerp(vector(...stops[index+1]),travel-index));
    }};
  });
  assembly('曝光与量测双台', '两台独立移动的工件台使用同一底座。一台进行曝光扫描时，另一台定位下一片晶圆。', [.59,.97,.07], [.3,0,1.45], node => {
    box(node,'frame',0,-.18,0,3.06,.18,1.83);
    guide(node,0,-.03,-.49,2.79);
    guide(node,0,-.03,.49,2.79);
    const exposure = stage(node,-.64,.08,-.49,.77);
    const measure = stage(node,.54,.08,.49,.77);
    box(node,'glass',1.02,.5,.49,.29,.23,.31);
    box(node,'frame',1.13,.25,.49,.085,.66,.14);
    box(node,'warm',-.22,.76,-.49,.077,.06,.67);
    return { run(p) {
      exposure.position.x = -.64 + .42 * Math.sin(p * Math.PI * 2);
      measure.position.x = .54 + .3 * Math.sin(p * Math.PI * 4 + Math.sin(p * Math.PI * 2));
    }};
  });
  assembly('真空装载与闸阀', '闸阀沿导轨抬起后，机械臂把晶圆转入交换位置；回收时先收回机械臂，再闭合闸阀。', [2.43,1.65,.53], [.38,.46,.82], node => {
    box(node,'dark',0,-.52,0,1.27,.22,1.52);
    box(node,'frame',0,-.30,-.63,1.21,.7,.14);
    flange(node, -.24,-.16,-.52,.43,'z');
    const gate = group(node,-.5,-.02,-.18);
    box(gate,'steel',0,0,0,.09,.64,.81);
    box(gate,'dark',-.054,0,0,.046,.44,.62);
    const arm = group(node,.28,-.30,.28);
    disc(arm,'dark',0,0,0,.28,.2);
    box(arm,'steel',-.29,.12,0,.72,.10,.17);
    wafer(arm,-.62,.19,0,.50);
    return { run(p) {
      gate.position.y = -.02 + .57 * Math.sin(Math.PI * p) ** 2;
      arm.rotation.y = -Math.PI * .55 * Math.sin(Math.PI * p) ** 4;
    }};
  });
  return result();
}

function metrology() {
  const { root, assembly, result } = unit(5.6, 3.8, 3.98);
  box(root, 'steel', .14, .65, -.2, 3, .20, 2.0);
  box(root, 'dark', .17, 1.18, -.80, 2.05, 1.08, .19);
  for (const x of [-.74, .92]) {
    box(root,'frame',x,2.08,-.65,.23,2.08,.23);
    fasten(root,x,1.25,-.68,.28,.35);
  }
  cabinet(root, 2.1, .92, .15, .66, .93, .94, 'glass');
  line(root,'cable',[[2.06,1.33,-.33],[2.06,2.67,-.33],[.87,2.67,-.33],[.87,2.32,.18]]);
  line(root,'copper',[[-.8,.84,-.84],[-.8,.84,.63],[-.18,.84,.63]]);
  assembly('隔振基座与定位台', '隔振支脚支撑测量基座。两层正交导轨把套刻靶标移动到固定测量头下。', [.06,.92,.34], [-.28,.33,1.12], node => {
    box(node,'dark',0,-.15,0,2.68,.15,1.81);
    for (const x of [-1.04,1.04]) for (const z of [-.68,.68]) disc(node,'green',x,-.29,z,.29,.16);
    guide(node,0,-.025,0,2.29);
    const slide = group(node);
    box(slide,'frame',0,.08,0,1.21,.13,1.24);
    guide(slide,0,.18,0,1.08,true);
    const table = stage(slide,0,.28,0,.92);
    for (let i=-2;i<=2;i++) box(table, 'purple', i*.043,.328,.05,.016,.018,.22);
    line(node,'cable',[[.94,-.04,-.60],[1.21,-.04,-.60],[1.21,.11,.02],[.51,.11,.02]]);
    return { run(p) {
      slide.position.x = .51 * Math.sin(2 * Math.PI * p);
      table.position.z = .24 * Math.sin(4 * Math.PI * p);
    }};
  });
  assembly('照明头与聚焦轴', '调焦轴移动照明头的镜筒，将光斑对到晶圆上的套刻标记。这里放大了光斑与行程。', [.06,2.58,.34], [0,.65,.92], node => {
    box(node,'frame',0,.44,-.04,1.2,.25,.80);
    fasten(node,0,.59,-.04,1.03,.62);
    for (const x of [-.26,.26]) disc(node,'steel',x,.10,-.08,.077,.64);
    const head = group(node,0,.03,0);
    disc(head,'dark',0,.02,0,.57,.38);
    disc(head,'steel',0,-.22,0,.44,.14);
    disc(head,'glass',0,-.30,0,.32,.08);
    flange(head,0,.26,0,.56,'y');
    const lamp = span(node,'light',[0,-.27,0],[0,-1.08,0],.062);
    const spot = disc(node,'read',0,-1.08,0,.145,.014);
    return { run(p) {
      head.position.y = .03 - .19 * Math.sin(Math.PI*p);
      lamp.visible = p>.3 && p<.93;
      spot.visible = lamp.visible;
      lamp.scale.y = .81 - .19 * Math.sin(Math.PI*p);
      lamp.position.y = -.675 - .095 * Math.sin(Math.PI*p);
    }};
  });
  assembly('衍射接收与信号板', '两个示意方向的衍射信号到达接收器，电缆把读数送入控制器。接收器角度和信号灯为教学示意。', [.06,1.96,.34], [.12,.29,1.03], node => {
    box(node,'frame',0,.52,-.48,1.88,.09,.63);
    const controls = [];
    for (const side of [-1,1]) {
      const sensor = group(node,side*.76,.20,-.08);
      sensor.rotation.z = side * .56;
      box(sensor,'glass',0,.09,0,.31,.44,.31);
      disc(sensor,'steel',0,-.153,0,.23,.065);
      disc(sensor,'dark',0,-.20,0,.15,.052);
      controls.push(box(sensor,'read',0,.16,.16,.09,.055,.017));
      line(node,'cable',[[side*.80,.46,-.08],[side*.80,.53,-.43],[side*1.02,.53,-.44]]);
    }
    const traces = group(node);
    line(traces,'light',[[-.76,.03,-.04],[0,-.46,0],[.76,.03,-.04]],.044);
    const origin = vector(0,-.46,0);
    const signals = [-1,1].map(side => ({
      pulse: sphere(traces,'pulse',0,-.46,0,.085),
      receiver: vector(side*.76,.03,-.04),
    }));
    box(node,'circuit',1.00,.51,-.42,.37,.055,.39);
    for (let i=0;i<6;i++) box(node,'copper',.87+i*.046,.553,-.41,.02,.018,.22);
    return { run(p) {
      traces.visible = p > .18 && p < .94;
      for (const { pulse, receiver } of signals) {
        pulse.position.copy(origin).lerp(receiver, THREE.MathUtils.smoothstep(p,.18,.64));
        pulse.visible = p < .7;
      }
      controls.forEach((lamp,i) => { lamp.visible = p > .30 + i*.13 && p < .94; });
    }};
  });
  assembly('晶圆传片与定位夹', '转臂托住晶圆边缘，抬起后旋转到测量台一侧。定位夹和吸附面在开放视角中可见。', [-1.82,1.26,.58], [-.42,.62,1.03], node => {
    box(node,'dark',0,-.41,0,.76,.28,1.13);
    flange(node,0,-.16,.18,.43,'y');
    guide(node,0,-.31,-.35,.69,true);
    const arm = group(node,0,-.11,.18);
    disc(arm,'green',0,.07,0,.31,.23);
    box(arm,'steel',.37,.18,0,.88,.10,.16);
    for (const z of [-.18,.18]) box(arm,'steel',.79,.20,z,.46,.067,.085);
    wafer(arm,.82,.24,0,.49);
    return { run(p) {
      arm.position.y = -.11 + .18*Math.sin(Math.PI*p);
      arm.rotation.y = -.53 * Math.PI * Math.sin(Math.PI*p) ** 2;
    }};
  });
  return result();
}

function probing() {
  const { root, assembly, result } = unit(6.15, 4.05, 3.68);
  let zSlide;
  const zContact = p =>
    .19 + .20 * Math.sin(Math.PI * THREE.MathUtils.clamp((p-.15)/.78,0,1)) ** 2;
  cabinet(root, 2.24, .96, -.61, .96, 1.13, 1.06, 'green');
  cabinet(root, -2.18, .91, -.57, .97, 1.03, .71, 'frame');
  box(root,'frame',.23,1.66,-.81,2.28,.13,.26);
  box(root,'dark',.25,1.17,-.83,1.81,.91,.18);
  for (const x of [-.81,1.28]) {
    box(root,'frame',x,1.37,-.63,.16,1.93,.19);
    fasten(root,x,.49,-.63,.26,.41);
  }
  assembly('对位滑台与 Z 轴吸盘', 'XY 滑台把待测芯粒对准针尖。随后 Z 轴抬起晶圆吸盘，让焊盘接触针尖。', [.23,.89,.43], [.23,.21,1.03], node => {
    box(node,'dark',0,-.34,0,2.57,.18,1.62);
    guide(node,0,-.18,0,2.32);
    const xy = group(node);
    box(xy,'steel',0,-.025,0,1.14,.20,1.10);
    guide(xy,0,.10,0,.93,true);
    zSlide = group(xy,0,.19,0);
    disc(zSlide,'frame',0,.09,0,.48,.22);
    disc(zSlide,'dark',0,.24,0,.73,.09);
    wafer(zSlide,0,.306,0,.97);
    return { run(p) {
      xy.position.x = .33 * Math.sin(4*Math.PI*p) * Math.max(0,1-p*2);
      zSlide.position.y = zContact(p);
    }};
  });
  assembly('探针卡与固定环', '探针卡沿定位柱装入固定环。测试时卡座保持固定，晶圆吸盘抬升，使焊盘碰到向内倾斜的探针尖。', [.23,1.91,.43], [0,.61,1.06], node => {
    const holder = group(node);
    box(holder,'dark',0,.18,0,1.08,.12,.98);
    disc(holder,'steel',0,.07,0,.94,.16);
    disc(holder,'circuit',0,-.046,0,.76,.078);
    for (const x of [-.44,.44]) for (const z of [-.37,.37]) {
      disc(holder,'steel',x,.20,z,.105,.17);
      disc(holder,'dark',x,.28,z,.145,.055);
    }
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      const dx=Math.cos(a), dz=Math.sin(a);
      span(holder,'copper',[dx*.30,-.092,dz*.30],[dx*.092,-.28,dz*.092],.026);
      sphere(holder,'steel',dx*.092,-.28,dz*.092,.041);
    }
    const contact = disc(node,'read',0,-.307,0,.18,.018);
    return {
      mount(p) { holder.position.y=.30*(1-p); },
      run(p) {
        zSlide.position.y = zContact(p);
        contact.visible = zSlide.position.y > .38;
      },
    };
  });
  assembly('测试头与线缆接口', '测试头经接口板和探针卡发送激励，读回应答。沿线移动的光点表示测试信号。', [.23,2.61,.43], [.44,.49,.87], node => {
    box(node,'frame',0,.43,-.16,1.42,.26,1.01);
    box(node,'dark',0,.17,0,1.16,.39,.86);
    box(node,'circuit',0,-.069,0,.83,.09,.67);
    fasten(node,0,.58,-.16,1.36,.84);
    const path = [[-.45,.21,-.43],[-.79,.21,-.39],[-.79,.03,.25],[-.40,-.18,.32],[0,-.44,.19],[0,-.67,0]];
    for (let i=0;i<6;i++) {
      box(node,'steel',-.48+i*.19,.15,.439,.095,.12,.071);
      const z=i*.027;
      line(node,'copper',path.map(([x,y,at])=>[x,y,at+z]),.032);
    }
    const dot = sphere(node,'pulse',0,0,0,.105);
    const ports = Array.from({length:5},(_,i)=>box(node,'read',-.4+i*.19,.28,.446,.041,.034,.022));
    return { run(p) {
      const sample = (p>.5 ? 1-p : p)*2*(path.length-1);
      const index=Math.min(path.length-2,Math.floor(sample));
      dot.position.copy(vector(...path[index]).lerp(vector(...path[index+1]),sample-index));
      dot.visible = p>.03 && p<.98;
      ports.forEach((port,i)=>{port.visible = p > i*.15 && p < i*.15+.22;});
    }};
  });
  assembly('晶圆盒升降与取片臂', '取片臂沿升降柱选择晶圆盒货位，伸出后托起晶圆。缩回时，晶圆与取片叉一起移动。', [-1.82,1.56,.65], [-.41,.26,1.12], node => {
    box(node,'frame',-.22,-.33,0,1.14,.25,1.28);
    box(node,'dark',-.48,.03,0,.13,.67,1.06);
    for (const z of [-.44,.44]) disc(node,'steel',-.11,.21,z,.097,1.09);
    for (const y of [-.18,.10,.38]) {
      box(node,'green',-.55,y,.09,.54,.08,.70);
      disc(node,'wafer',-.57,y+.063,.09,.48,.038);
    }
    const carriage = group(node,-.13,.24,0);
    box(carriage,'frame',0,0,0,.21,.19,1.0);
    const fork = group(carriage);
    for (const z of [-.19,.19]) box(fork,'steel',.28,.04,z,.64,.06,.063);
    wafer(fork,.42,.093,0,.48);
    return { run(p) {
      carriage.position.y = .24 + .32 * Math.sin(Math.PI*p);
      fork.position.x = .43 * Math.sin(Math.PI*p) ** 2;
    }};
  });
  return result();
}

export function buildCutaway(id) {
  const models = { 'LI-03': lithography, 'IN-05': metrology, 'TE-06': probing };
  if (!models[id]) throw new RangeError('Unknown optics cutaway: ' + id);
  return models[id]();
}
