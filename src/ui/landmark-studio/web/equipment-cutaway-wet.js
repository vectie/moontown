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
  dark: 0x29464a, frame: 0x48686c, rail: 0x637e86, black: 0x273138, gasket: 0x364a50,
  teal: 0x439a8c, water: 0x58cde0, waste: 0x5082a0, amber: 0xda9944, gold: 0xf9cb73,
  copper: 0xc9865a, violet: 0x8069a2, resist: 0xbf93d1, wafer: 0xbed7e7,
  pad: 0x786660, groove: 0x493a40, brush: 0x9cbbcf,
  fascia: 0x787eaf, header: 0x619ccc, carrier: 0xa96839, stop: 0xbf553e,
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

// THK SSR15XW has a 15 mm rail, 12.5 mm rail height and a 34 × 24 × 56.9 mm assembled block envelope.
function railSlider(parent, name, x, y, z, unit) {
  const slider = group(parent, name, x, y, z);
  for (const sign of [-1,1]) {
    box(slider,'rail',sign*12.325*unit,12.9*unit,0,9.35*unit,22.2*unit,56.9*unit);
  }
  box(slider,'steel',0,18.4*unit,0,34*unit,11.2*unit,56.9*unit);
  return slider;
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
  const face = disc(parent, 'wafer', 0, y, 0, radius * 2, .032);
  const notch = box(parent, 'dark', 0, y + .019, radius - .04, .10, .009, .058);
  notch.rotation.y = PI / 8;
  return face;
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

function casework(root, top, buildCover) {
  const shell = group(root, 'Enclosure doors and roof');
  const frame = group(root, 'Machine base and supports');
  box(frame, 'dark', 0, .14, 0, 6.93, .27, 3.64);
  box(frame, 'steel', 0, .31, 0, 6.8, .07, 3.5);
  for (const x of [-3.08, 0, 3.08]) {
    for (const z of [-1.56, 1.56]) {
      box(frame, 'gasket', x, .075, z, .25, .19, .25);
    }
  }
  buildCover(shell, frame, top);
  return shell;
}

function mechanicalRig(name, height, buildCover) {
  const root = new THREE.Group();
  root.name = name;
  const shell = casework(root, height, buildCover);
  const rigs = [];
  return {
    root,
    add(name, detail, target, run, view) {
      const items = [];
      rigs.push({ name, detail, target: V(...target), items, run, view });
      return (object, dx, dy, dz) => {
        items.push({ object, seated: object.position.clone(), exploded: V(dx, dy, dz) });
      };
    },
    result(afterAnimate) {
      batchRigidParts(root);
      shell.visible = false;
      return {
        root,
        shell,
        assemblies: rigs.map(({ name, detail, target, view }) => ({ name, detail, target, view })),
        animate(active, mode, phase) {
          for (const [index, rig] of rigs.entries()) {
            const selected = index === active;
            const exploded = selected && mode === 'assemble' ? 1 - smoothstep(phase, 0, 1) : 0;
            for (const { object, seated, exploded: offset } of rig.items) {
              object.position.copy(seated).addScaledVector(offset, exploded);
            }
            const operating = selected && mode === 'run';
            rig.run(operating ? phase : 0, operating, selected && mode !== 'shell', exploded);
          }
          afterAnimate?.(active,mode,phase);
        },
      };
    },
  };
}

function wetLoadPort(parent, index, x, front, installedCarrier) {
  const port = group(parent, `FOUP load port ${index}`, x, 1.02, front);
  const door = group(port, 'Front-opening dock door');
  box(door, 'black', 0, .44, 0, 1.34, .89, .06);
  box(door, 'light', 0, .42, .045, 1.25, .80, .07);
  for (const offset of [-.41, .41]) {
    disc(door, 'gasket', offset, .53, .089, .074, .028, 'z');
    disc(door, 'steel', offset, .53, .108, .031, .011, 'z');
  }
  const seatDepth = installedCarrier ? .94 : .79;
  const seatZ = seatDepth/2;
  box(port, 'light', 0, -.37, seatZ, 1.45, .68, seatDepth);
  box(port, 'light', 0, .015, seatZ+.026, 1.43, .085, seatDepth+.06);
  box(port, 'steel', 0, .085, seatZ, 1.21, .077, seatDepth-.03);
  for (const [px, pz] of [[-.38,.64],[.38,.64],[0,.25]]) {
    disc(port, 'gasket', px, .137, pz, .075, .030);
  }
  if (!installedCarrier) return;
  // Spectra outline ratios preserve the published 416 × 333 × 335 mm envelope.
  const width = 1.16;
  const depth = width*333/416;
  const height = width*335/416;
  const carrier = group(port, 'Seated wafer carrier', 0, .15, seatZ);
  box(carrier,'carrier',0,(height-.055)/2,0,width,height-.055,depth);
  box(carrier,'copper',0,height*.46,depth/2-.012,1.00,height*.76,.024);
  box(carrier,'carrier',0,height-.089,0,1.07,.070,depth-.037);
  box(carrier,'dark',0,height-.0275,0,.52,.055,.36);
  for (const offset of [-1,1]) {
    for (let rib = 0; rib < 5; rib++) {
      box(carrier, 'copper', offset*(.38+.038*rib), height*.46,depth/2-.012,.013,height*.78,.024);
    }
  }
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

function diaphragmValve(root) {
  const backplate = group(root,'Supply valve bracket');
  box(backplate,'frame',0,.31,-.32,1.34,1.34,.12);
  box(backplate,'steel',0,-.043,-.05,1.38,.10,.63);
  hardware(backplate,0,.017,-.06,1.21,.49);
  const valve = group(root,'Sectioned pneumatic diaphragm valve');
  // An open longitudinal section of the liquid chamber. The weir spans the bore.
  box(valve,'panel',0,.036,0,.84,.072,.32);
  box(valve,'panel',0,.16,-.14,.60,.211,.054);
  const shape = new THREE.Shape().moveTo(-.175,.072).lineTo(.175,.072);
  shape.quadraticCurveTo(.082,.072,.037,.153).lineTo(-.037,.153)
    .quadraticCurveTo(-.082,.072,-.175,.072);
  const weir = part(valve,new THREE.ExtrudeGeometry(shape,{
    depth:.243,bevelEnabled:false,curveSegments:12,
  }),'enamel',0,0,-.1215);
  weir.name = 'Diaphragm weir seat';
  const sectionMetal = paint.steel.clone();
  sectionMetal.side = THREE.DoubleSide;
  for(const side of [-1,1]) {
    for(const [offset,radius,width] of [[.295,.105,.110],[.377,.094,.056],[.44,.071,.082]]) {
      const union = part(valve,new THREE.CylinderGeometry(radius,radius,width,8,1,true,
        PI/2,PI),'steel',side*offset,.15,0);
      union.material = sectionMetal;
      union.rotation.z = -PI/2;
    }
    box(valve,'panel',side*.236,.255,0,.050,.056,.32);
  }
  box(valve,'steel',0,.257,-.167,.49,.068,.065);
  const diaphragmGeometry = new THREE.PlaneGeometry(.45,.34,24,16);
  diaphragmGeometry.rotateX(-PI/2);
  const membrane = part(valve,diaphragmGeometry,'light',0,0,0);
  membrane.name = 'Flexible valve diaphragm';
  membrane.material = membrane.material.clone();
  membrane.material.side = THREE.DoubleSide;
  membrane.frustumCulled = false;
  const vertices = diaphragmGeometry.getAttribute('position');
  vertices.setUsage(THREE.DynamicDrawUsage);
  const profile = Array.from({length:vertices.count},(_,i) =>
    (1-smoothstep(Math.abs(vertices.getX(i)),.039,.225))*
    (1-smoothstep(Math.abs(vertices.getZ(i)),.122,.17)));
  const bonnet = group(root,'Sectioned actuator bonnet');
  curvedWall(bonnet,'teal',0,.56,0,.214,.49);
  disc(bonnet,'steel',0,.813,0,.459,.052);
  disc(bonnet,'dark',0,.852,0,.212,.047);
  fastenerRing(bonnet,'steel',.849,.178,6);
  const piston = group(valve,'Diaphragm piston and stem');
  disc(piston,'gold',0,.528,0,.362,.069);
  ring(piston,'dark',0,.524,0,.183,.014);
  disc(piston,'steel',0,.357,0,.072,.34);
  disc(piston,'steel',0,.178,0,.108,.050);
  const coil = new THREE.CatmullRomCurve3(Array.from({length:63},(_,i)=>{
    const t = i/62;
    return V(.106*cos(t*TAU*4),.216*t,.106*sin(t*TAU*4));
  }));
  const springGeometry = new THREE.TubeGeometry(coil,62,.008,6,false);
  const spring = part(valve,springGeometry,'copper',0,.572,0);
  spring.name = 'Diaphragm return spring';
  spring.userData.moving = true;
  const wire = springGeometry.getAttribute('position');
  const wireRest = wire.array.slice();
  wire.setUsage(THREE.DynamicDrawUsage);
  const inlet = pipe(bonnet,'amber',.027,[[.53,.46,-.19],[.40,.46,-.19],[.28,.46,-.07],[.17,.46,0]]);
  const pilots = Array.from({length:3},()=>sphere(valve,'gold',0,0,0,.032));
  const liquid = Array.from({length:9},()=>sphere(valve,'water',0,0,.064,.041));
  for (const drop of [...pilots,...liquid]) drop.userData.moving = true;
  pilots.forEach(drop=>{drop.name = 'Pilot air marker';});
  liquid.forEach(drop=>{drop.name = 'Valve liquid marker';});
  const pipes = group(valve,'Inlet and outlet pipes');
  pipe(pipes,'water',.044,[[-.67,-.16,0],[-.57,-.16,0],[-.57,.15,0],[-.48,.15,0]]);
  pipe(pipes,'water',.044,[[.48,.15,0],[.56,.15,0],[.56,-.16,0],[.66,-.16,0]]);
  let lastLift = -1;
  return {
    valve,bonnet,
    run(phase,active) {
      const lift = .137*(smoothstep(phase,.19,.37)-smoothstep(phase,.67,.85));
      piston.position.y = lift;
      spring.position.y = .572+lift;
      if (lift!==lastLift) {
        for (let i=0;i<vertices.count;i++) vertices.setY(i,.278-(.125-lift)*profile[i]);
        for (let i=0;i<wire.count;i++) wire.setY(i,wireRest[3*i+1]-lift*Math.floor(i/7)/62);
        vertices.needsUpdate = true;
        wire.needsUpdate = true;
        diaphragmGeometry.computeVertexNormals();
        springGeometry.computeVertexNormals();
        lastLift = lift;
      }
      const airOn = active && phase>.11 && phase<.71;
      pilots.forEach((dot,i)=>{
        const progress = (phase*5+i/pilots.length)%1;
        dot.visible = airOn;
        inlet.getPoint(progress,dot.position);
      });
      liquid.forEach((dot,i)=>{
        const progress = (phase*3+i/liquid.length)%1;
        const open = lift>.061;
        const x = lerp(-.445,open ? .445 : -.146,progress);
        dot.position.set(x,.15+.034*Math.max(0,1-Math.abs(x)/.19),.063);
        dot.visible = active && phase>.03 && phase<.96;
      });
    },
  };
}

function cleaningStream(parent,name,count,color,size) {
  const drops = Array.from({length:count},()=>{
    const drop = sphere(parent,color,0,0,0,size);
    drop.name = name;
    drop.userData.moving = true;
    return drop;
  });
  return (phase,on,pointAt)=>{
    for (const [i,drop] of drops.entries()) {
      drop.visible = on;
      if (!on) {
        drop.position.set(0,0,0);
        continue;
      }
      pointAt((phase*7+i/count)%1,drop.position,i);
    }
  };
}

function cleanerNozzles(arm,reach) {
  const head = group(arm,'Internal mixing nozzle',-reach,0,0);
  const section = part(head,new THREE.LatheGeometry([
    [.090,-.204],[.122,-.204],[.122,-.043],[.090,-.043],[.090,-.204],
  ].map(([r,y])=>new THREE.Vector2(r,y)),36,PI*.48,PI*1.04),'steel',0,0,0);
  section.material = paint.steel.clone();
  section.material.side = THREE.DoubleSide;
  const cartridge = group(head,'Sectioned atomizer outlet');
  const mouth = part(cartridge,new THREE.LatheGeometry([
    [.021,-.298],[.053,-.298],[.105,-.200],[.079,-.200],[.021,-.298],
  ].map(([r,y])=>new THREE.Vector2(r,y)),36),'copper',0,0,0);
  mouth.name = 'Atomizer outlet bore';
  const mixing = V(0,-.193,0);
  const inletRoutes = [
    ['water',[[.058,.076,-.061],[.026,.005,-.047],[.023,-.138,-.028]]],
    ['amber',[[.043,.064,.071],[.087,-.045,.057],[.066,-.152,.038]]],
  ].map(([color,path])=>{
    const tail = path.at(-1);
    pipe(head,color,.017,path);
    return pipe(head,color,.009,[tail,mixing.toArray()]);
  });
  for (const [z,color] of [[-.061,'water'],[.071,'amber']]) {
    pipe(arm,color,.024,[[0,.080,z],[-reach+.086,.080,z]]);
    disc(head,'dark',.060,.080,z,.066,.033,'x');
  }

  const rinseHead = group(arm,'Independent front rinse nozzle',-reach+.228,0,0);
  pipe(rinseHead,'water',.018,[[.02,.071,-.103],[.019,-.037,-.103],[0,-.156,0]]);
  part(rinseHead,new THREE.LatheGeometry([
    [.022,-.231],[.042,-.231],[.051,-.145],[.022,-.145],[.022,-.231],
  ].map(([r,y])=>new THREE.Vector2(r,y)),28),'light',0,0,0);

  const wetting = cleaningStream(rinseHead,'Front pre-rinse tracer',5,'water',.028);
  const feeds = ['water','amber'].map((color,i)=>cleaningStream(head,'Atomizer inlet tracer '+i,4,color,.027));
  const spray = cleaningStream(head,'Mixed spray tracer',11,'water',.029);
  const activeImpact = part(arm,new THREE.RingGeometry(.031,.067,24),'water',0,0,0);
  activeImpact.rotation.x = -PI/2;
  activeImpact.name = 'Front spray impact';
  const frontHit = V(0,0,0);
  const rinseHit = V(0,0,0);
  const waferLocal = V(0,0,0);
  const outlet = V(0,-.298,0);
  const rinseOutlet = V(0,-.231,0);
  return (phase,rinsing,mixingOn,sample,gap)=>{
    cartridge.position.y = -.18*gap;
    frontHit.set(0,head.worldToLocal(sample.getWorldPosition(waferLocal)).y+.016,0);
    rinseHit.set(0,rinseHead.worldToLocal(sample.getWorldPosition(waferLocal)).y+.016,0);
    for (const [i,feed] of feeds.entries()) {
      feed(phase,mixingOn,(t,out)=>out.copy(inletRoutes[i].getPoint(t)));
    }
    spray(phase,mixingOn,(t,out,i)=>{
      out.lerpVectors(mixing,frontHit,t);
      const fan = .058*Math.max(0,(outlet.y-out.y)/(outlet.y-frontHit.y));
      out.x += cos(i*2.4)*fan;
      out.z += sin(i*2.4)*fan;
    });
    wetting(phase,rinsing,(t,out)=>out.lerpVectors(rinseOutlet,rinseHit,t));
    activeImpact.visible = rinsing || mixingOn;
    activeImpact.position.copy(mixingOn ? frontHit : rinseHit);
    activeImpact.position.x += (mixingOn ? head : rinseHead).position.x;
    activeImpact.position.y += .003;
    return activeImpact;
  };
}

function cleanerRecovery(cup) {
  const angle = .81;
  const radial = (r,y) => [r*sin(angle),y,r*cos(angle)];
  const liquidPort = radial(1.096,-.187);
  const airPort = radial(.815,-.187);
  const floor = new THREE.Shape().absarc(0,0,1.214,0,TAU);
  floor.holes.push(new THREE.Path().absarc(0,0,.516,0,TAU,true));
  for (const [[x,,z],r] of [[liquidPort,.047],[airPort,.042]]) {
    floor.holes.push(new THREE.Path().absarc(x,-z,r,0,TAU,true));
  }
  const tray = part(cup,new THREE.ExtrudeGeometry(floor,{
    depth:.04,bevelEnabled:false,curveSegments:32,
  }),'steel',0,-.227,0);
  tray.name = 'Cleaner recovery floor with two ports';
  tray.rotation.x = -PI/2;
  function section(parent,name,color,profile,start=.94,sweep=TAU-1.50) {
    const contour = profile.map(([r,y])=>new THREE.Vector2(r,y));
    const surface = part(parent,new THREE.LatheGeometry(
      contour,36,start,sweep,
    ),color,0,0,0);
    surface.material = surface.material.clone();
    surface.material.side = THREE.DoubleSide;
    surface.name = name;
    if (sweep < TAU) {
      const cap = new THREE.ShapeGeometry(new THREE.Shape(contour));
      for (const theta of [start,start+sweep]) {
        const face = new THREE.Mesh(cap,surface.material);
        face.rotation.y = theta - PI/2;
        parent.add(face);
      }
    }
  }
  const outer = group(cup,'Cleaner outer splash cup');
  section(outer,'Turned outer splash hood','teal',[
    [1.178,-.187],[1.214,-.187],[1.214,.323],[1.088,.455],
    [1.055,.455],[1.178,.308],[1.178,-.187],
  ]);
  section(outer,'Outer cup clamping flange','steel',[
    [1.183,-.137],[1.274,-.137],[1.274,-.088],[1.183,-.088],[1.183,-.137],
  ]);
  const inner = group(cup,'Cleaner chevron guide and hanging skirt');
  section(inner,'Annular sloped drip guide','panel',[
    [.640,.062],[.686,.108],[1.026,.022],[1.026,-.110],
    [.995,-.110],[.995,.001],[.686,.084],[.640,.039],[.640,.062],
  ]);
  const weir = group(cup,'Cleaner mist separation baffle');
  section(weir,'Raised annular separating wall','amber',[
    [.893,-.187],[.930,-.187],[.930,-.054],[.919,-.044],
    [.893,-.044],[.893,-.187],
  ]);
  section(cup,'Inner exhaust plenum wall','frame',[
    [.635,-.187],[.672,-.187],[.672,.064],[.635,.064],[.635,-.187],
  ]);
  for (const [[x,,z],r,color] of [[liquidPort,.047,'waste'],[airPort,.042,'teal']]) {
    section(group(cup,'Port flange',x,-.228,z),'Bored outlet fitting',color,[
      [r,-.071],[r+.021,-.071],[r+.021,.001],[r,.001],[r,-.071],
    ],0,TAU);
  }

  const gutter = radial(1.096,-.165);
  const wasteLine = [gutter,liquidPort,radial(1.096,-.315),
    [1.25,-.316,.751],[1.52,-.361,.751],[2.47,-.361,.751]];
  const exhaustLine = [airPort,radial(.815,-.283),[.683,-.283,.482],
    [1.14,-.283,.380],[1.62,-.127,.318],[2.47,-.127,.318]];
  function plumbing(color,radius,points) {
    pipe(cup,color,radius,points);
    const body = cup.children.at(-1);
    body.material = body.material.clone();
    body.material.transparent = true;
    body.material.opacity = .40;
    body.material.depthWrite = false;
  }
  plumbing('waste',.054,[radial(1.096,-.296),...wasteLine.slice(2)]);
  plumbing('teal',.049,exhaustLine.slice(1));
  for (const [name,y,z,r,color] of [
    ['Cleaner liquid outlet flange',-.361,.751,.077,'waste'],
    ['Cleaner exhaust outlet flange',-.127,.318,.071,'teal'],
  ]) {
    const joint = group(cup,name,2.46,y,z);
    joint.rotation.z = -PI/2;
    section(joint,'Through-bore downstream flange',color,[
      [r-.022,-.045],[r,-.045],[r,.045],[r-.022,.045],[r-.022,-.045],
    ],0,TAU);
  }
  function route(points) {
    const path = new THREE.CurvePath();
    points.slice(1).forEach((v,i)=>path.add(new THREE.LineCurve3(V(...points[i]),V(...v))));
    return path;
  }
  const shed = route([
    radial(.760,.401),radial(.970,.363),radial(1.166,.270),
    radial(1.166,-.125),gutter,
  ]);
  const drain = route(wasteLine);
  const mist = route([
    radial(1.085,.259),radial(1.085,-.146),radial(.962,-.146),
    radial(.962,-.015),radial(.838,-.015),...exhaustLine,
  ]);
  const routes = [
    [shed,cleaningStream(cup,'Cleaner shed liquid tracer',8,'water',.033),.13,.64],
    [drain,cleaningStream(cup,'Cleaner waste outlet tracer',11,'water',.033),.19,.82],
    [mist,cleaningStream(cup,'Cleaner exhaust tracer',16,'gold',.029),.035,.96],
  ];
  return {
    outer,inner,weir,
    run(phase,active) {
      for (const [path,drops,start,end] of routes) {
        drops(phase,active && phase > start && phase < end,(progress,out)=>path.getPoint(progress,out));
      }
    },
  };
}

function cleanerLiquidSeparation(parent) {
  const station = group(parent,'CELLESTA-i chemistry recovery study');
  function wall(owner,name,color,profile,start=.94,sweep=TAU-1.50) {
    const face = part(owner,new THREE.LatheGeometry(
      profile.map(([r,y])=>new THREE.Vector2(r,y)),32,start,sweep,
    ),color,0,0,0);
    face.name = name;
    face.material = paint[color].clone();
    face.material.side = THREE.DoubleSide;
  }
  const selector = group(station,'Cleaner lifted drain selector');
  wall(selector,'Two-tier guard lip','panel',[
    [.866,.378],[.937,.347],[1.009,.280],[1.009,.191],[.977,.191],
    [.977,.276],[.926,.320],[.866,.349],[.866,.378],
  ]);
  wall(selector,'Guard lower return skirt','steel',[
    [.981,.201],[1.013,.201],[1.013,.067],[.981,.067],[.981,.201],
  ]);
  const selectorRods = [-1,1].map(side=>{
    const cylinder = group(station,'Cup selector cylinder',side*1.16,0,-.32);
    disc(cylinder,'frame',0,-.041,0,.112,.23);
    disc(cylinder,'steel',0,.067,0,.134,.033);
    box(selector,'steel',side*1.04,.278,-.32,.31,.042,.106);
    return disc(cylinder,'steel',0,.16,0,.043,.24);
  });
  const outletAngle = .81;
  const radial = (r,y)=>[r*sin(outletAngle),y,r*cos(outletAngle)];
  const branches = [[.887,'water','waste'],[1.108,'gold','teal']].map(([r,fluid,hardware],index)=>{
    const [x,,z] = radial(r,-.19);
    const limits = index ? [1.033,1.198] : [.809,.963];
    for (const [edge,inner] of [[limits[0],limits[0]+.023],[limits[1],limits[1]-.023]]) {
      wall(station,'Gutter upstand',hardware,[[edge,-.189],[edge,.031],[inner,.031],[inner,-.189],[edge,-.189]]);
    }
    const floor = new THREE.Shape().absarc(0,0,limits[1],0,TAU);
    for (const [fx,fz,radius] of [[0,0,limits[0]],[x,z,.037]]) {
      floor.holes.push(new THREE.Path().absarc(fx,-fz,radius,0,TAU,true));
    }
    const gutter = part(station,new THREE.ExtrudeGeometry(floor,{
      depth:.035,bevelEnabled:false,curveSegments:24,
    }),hardware,0,-.189,0);
    gutter.rotation.x = -PI/2;
    gutter.name = index ? 'Cleaner reuse gutter' : 'Cleaner rinse gutter';
    const fitting = group(station,index ? 'Cleaner reuse port' : 'Cleaner rinse port',x,-.182,z);
    wall(fitting,'Drain nipple with open bore',hardware,[[.037,-.112],[.055,-.112],
      [.055,0],[.037,0],[.037,-.112]],0,TAU);
    const y = index ? -.340 : -.424;
    const terminal = index ? .38 : .92;
    const route = [radial(r,-.285),[1.19,y,z],[1.50,y,terminal],[2.13,y,terminal]];
    const line = pipe(station,hardware,.045,route);
    const sleeve = station.children.at(-1);
    sleeve.material = paint[hardware].clone();
    sleeve.material.transparent = true;
    sleeve.material.opacity = .45;
    sleeve.material.depthWrite = false;
    const joint = group(station,index ? 'Cleaner chemistry return' : 'Cleaner rinse discharge',2.12,y,terminal);
    joint.rotation.z = -PI/2;
    wall(joint,'Bored hose union',hardware,[[.044,-.06],[.072,-.06],[.072,.06],[.044,.06],[.044,-.06]],0,TAU);
    const flow = cleaningStream(station,index ? 'Cleaner reuse stream' : 'Cleaner rinse stream',12,fluid,.042);
    const fall = cleaningStream(station,index ? 'Cleaner reuse falling liquid' : 'Cleaner rinse falling liquid',7,fluid,.036);
    return {line,flow,fall,from:V(...radial(.760,.403)),at:V(...radial(r,index ? .32 : .35)),to:V(...radial(r,-.285))};
  });
  return {station,selector,animate(phase,active,selected,exploded) {
    station.visible = selected;
    const raised = smoothstep(phase,.44,.57)-smoothstep(phase,.86,.97);
    selector.position.y = .130*raised+.44*exploded;
    for (const rod of selectorRods) {
      rod.scale.y = .22+selector.position.y;
      rod.position.y = .061+rod.scale.y/2;
    }
    for (const [index,{line,flow,fall,from,at,to}] of branches.entries()) {
      const enabled = active && (index ? phase>.58 && phase<.86 : phase>.14 && phase<.40);
      flow(phase,enabled,(progress,out)=>out.copy(line.getPoint(progress)));
      fall(phase,enabled,(progress,out)=>progress<.3 ?
        out.lerpVectors(from,at,progress/.3) : out.lerpVectors(at,to,(progress-.3)/.7));
    }
  }};
}

function cleanerCover(shell, frame, top) {
  // TEL's CELLESTA-i product photograph shows four front ports and two
  // swept dark bands across the violet right-side chamber fascia.
  shell.userData.inspectionDirection = [.70,.22,1];
  const front = 2.88;
  const back = -1.77;
  const center = (back + front) / 2;
  const depth = front - back;
  const outer = group(shell, 'CELLESTA-i four-port enclosure');
  box(outer, 'light', 0, top + .045, center, 6.79, .11, depth + .085);
  box(outer, 'light', -3.357, top / 2 + .16, center, .10, top - .28, depth);
  box(outer, 'light', 0, top / 2 + .16, -1.73, 6.70, top - .28, .09);
  box(frame, 'steel', 0, .43, -1.66, 6.62, .17, .13);
  box(outer, 'light', 0, top / 2 + .16, front - .075, 6.76, top - .28, .09);
  box(outer, 'gasket', 0, .15, 2.28, 6.76, .25, 1.05);
  box(outer, 'light', 0, top - .41, front, 6.76, .83, .085);
  for (const x of [-1.70, 1.70]) {
    box(outer, 'light', x, top - 1.03, front + .01, 3.36, .50, .088);
  }
  const loader = group(shell, 'CELLESTA-i front load island');
  for (const [index, x] of [-2.52,-.84,.84,2.52].entries()) {
    wetLoadPort(loader, index + 1, x, front, false);
  }
  const bank = group(shell, 'CELLESTA-i right process fascia');
  box(bank, 'light', 3.36, top / 2 + .16, center, .09, top - .28, depth);
  box(bank, 'black', 3.418, top / 2 + .13, 1.28, .028, top - .25, .20);
  for (const y of [1.15, 1.80, 2.39]) {
    box(bank, 'fascia', 3.42, y, -.235, .028, .59, 2.807);
  }
  for (const y of [1.47, 2.09]) {
    const band = new THREE.Shape();
    band.moveTo(-.99,-.09);
    band.quadraticCurveTo(.04,.091,.99,-.068);
    band.lineTo(.99,.071);
    band.quadraticCurveTo(.06,.134,-.99,.058);
    band.closePath();
    const insert = part(bank, new THREE.ShapeGeometry(band,8), 'black',3.44,y,-.235,1.407);
    insert.rotation.y = PI / 2;
  }
  const console = group(shell, 'CELLESTA-i corner operator panel', 3.425, 1.53, 2.15);
  box(console, 'black', 0, 0, 0, .034, .73, .50);
  box(console, 'gasket', .025, -.15, 0, .020, .28, .36);
  disc(console, 'gold', .025, .243, .134, .114, .021, 'x');
  disc(console, 'stop', .040, .243, .134, .070, .024, 'x');
  for (const z of [-.125,-.037,.052]) box(console,'panel',.021,.135,z,.014,.037,.049);
}

function buildCleaner() {
  const rig = mechanicalRig('WC-07 Single-wafer cleaner', 2.77, cleanerCover);
  const { root } = rig;
  const pedestal = group(root, 'Chamber base', -.42, .97, .14);
  box(pedestal, 'frame', 0, -.512, 0, 2.72, .164, 2.49);
  box(pedestal, 'frame', 0, -.326, -1.121, 2.72, .26, .180);
  for (const x of [-1.246,1.246]) {
    box(pedestal,'rail',x,-.317,-.754,.18,.27,.66);
    box(pedestal,'rail',x,-.317,1.030,.18,.27,.31);
  }
  hardware(pedestal, 0, -.203, 0, 2.49, 2.01);
  const cup = group(pedestal, 'Spin cup and seal');
  const recovery = cleanerRecovery(cup);
  const rotorMount = group(pedestal, 'Spindle and motor cartridge');
  motor(rotorMount, -.35, .32, .37);
  disc(rotorMount, 'steel', 0, .017, 0, .8, .10);
  const spindle = group(rotorMount, 'Cleaner spin chuck');
  disc(spindle, 'frame', 0, .135, 0, .80, .15);
  const chuckRim = ring(spindle, 'steel', 0, .222, 0, .87, .053);
  const sectionRim = paint.steel.clone();
  sectionRim.transparent = true;
  sectionRim.opacity = .24;
  sectionRim.depthWrite = false;
  ring(spindle, 'dark', 0, .159, 0, .87, .032);
  const sample = group(spindle, 'Cleaner edge-held wafer');
  wafer(sample, 0, .76).name = 'Cleaner wafer face';
  group(spindle,'Cleaner chuck handoff datum',0,.387,0);
  const wetFilm = disc(sample,'water',0,.019,0,.12,.004);
  wetFilm.name = 'Cleaner rotating wet film';
  wetFilm.material = paint.water.clone();
  wetFilm.material.transparent = true;
  wetFilm.material.opacity = .28;
  wetFilm.material.depthWrite = false;
  wetFilm.userData.moving = true;
  const runoutGauge = group(pedestal,'Cleaner spindle runout gauge',0,.387,0);
  group(runoutGauge,'Cleaner runout probe tip',-.76,0,0);
  box(runoutGauge,'frame',-.97,-.081,.21,.18,.46,.19);
  disc(runoutGauge,'gold',-.92,0,.14,.15,.05,'z');
  box(runoutGauge,'steel',-.84,0,.092,.18,.025,.035);
  const clampedWaferY = .387;
  const pivots = [];
  for (let index = 0; index < 3; index++) {
    const bracket = group(spindle, 'Pin mount');
    bracket.rotation.y = (index + .14) * TAU / 3;
    box(bracket, 'frame', .57, .164, .05, .62, .08, .14);
    disc(bracket, 'steel', .854, .24, 0, .18, .101);
    disc(bracket, 'dark', .854, .295, 0, .14, .028);
    const pin = group(bracket, 'Cleaner eccentric pin', .854, .27, 0);
    disc(pin, 'gold', 0, .028, 0, .103, .121);
    box(pin, 'copper', -.070, .069, .060, .19, .056, .116);
    const ramp = box(pin, 'gold', -.151, .049, .117, .254, .032, .094);
    ramp.rotation.z = .28;
    for (const side of [-1, 1]) {
      const lip = box(pin, 'gold', -.050, .117 + side * .030, .123, .096, .028, .098);
      lip.rotation.z = -side * .28;
    }
    box(pin, 'steel', -.022, .176, .138, .182, .034, .124).rotation.z = -.26;
    pivots.push(pin);
  }
  const rotorAssembly = rig.add(
    '旋转卡盘与集液杯', '三枚偏心销先托片，再转入 V 槽夹住边缘。卡盘停稳后，销才松开晶圆。',
    [-.42, 1.27, .29], (phase, active) => {
      const grip = active
        ? smoothstep(phase, .10, .27) - smoothstep(phase, .83, .97)
        : 1;
      for (const pin of pivots) pin.rotation.y = .92 * (1 - grip);
      if (sample.parent!==spindle) spindle.add(sample);
      sample.position.set(0,lerp(.317,clampedWaferY,grip),0);
      spindle.rotation.y = TAU * 2 * smoothstep(phase, .31, .79);
    },
  );
  rotorAssembly(cup, 0, .92, 0);
  rotorAssembly(rotorMount, .53, .39, .48);

  // TEL US5685039A shows a fixed catch shell and a guided movable splash cup.
  const cupLift = group(pedestal,'Cleaner splash cup lift drives');
  const cupRods = [-1.21,1.21].map(x=>{
    const drive = group(cupLift,'Vertical cup actuator',x,-.39,-.68);
    disc(drive,'frame',0,0,0,.166,.34);
    disc(drive,'dark',0,.177,0,.171,.045);
    disc(drive,'steel',.162,.300,0,.041,.651);
    const lift = group(drive,'Cup piston and guide carriage');
    disc(lift,'steel',0,-.157,0,.058,.39);
    disc(lift,'rail',.162,.027,0,.070,.077);
    box(lift,'frame',-.122*Math.sign(x),0,0,.39,.067,.116);
    return lift;
  });

  const armMount = group(root, 'Spray arm motor', .70, 1.19, -.47);
  disc(armMount, 'frame', 0, .10, 0, .61, .18);
  fastenerRing(armMount, 'steel', .21, .24, 6);
  motor(armMount, .31, .19, .26);
  const aligned = Math.atan2(pedestal.position.z-armMount.position.z,armMount.position.x-pedestal.position.x);
  const reach = Math.hypot(armMount.position.x-pedestal.position.x,pedestal.position.z-armMount.position.z);
  const heightGauge = group(pedestal,'Cleaner nozzle height gauge',.96,.662,.25);
  disc(heightGauge,'steel',0,-.24,0,.045,.48);
  box(heightGauge,'gold',0,-.012,0,.22,.024,.11);
  const parked = aligned-1.15;
  const arm = group(armMount,'Swinging spray head',0,.74,0);
  disc(arm,'frame',0,-.140,0,.203,.282);
  disc(arm,'steel',0,.017,0,.258,.050);
  box(arm,'light',-.59,0,0,1.17,.112,.185);
  const frontSpray = cleanerNozzles(arm,reach);
  const backside = group(pedestal,'Backside and bevel nozzle',.57,.109,.24);
  const outlet = V(0,.103,0);
  const undersideHit = V(.077,clampedWaferY-.016-backside.position.y,.056);
  const body = group(backside,'Angled back rinse tip',...outlet);
  body.quaternion.setFromUnitVectors(V(0,1,0),undersideHit.clone().sub(outlet).normalize());
  part(body,new THREE.LatheGeometry([
    [.019,-.085],[.052,-.085],[.052,-.032],[.019,-.032],[.019,-.085],
  ].map(([r,y])=>new THREE.Vector2(r,y)),24),'steel',0,0,0);
  part(body,new THREE.LatheGeometry([
    [.019,-.030],[.039,-.030],[.030,0],[.019,0],[.019,-.030],
  ].map(([r,y])=>new THREE.Vector2(r,y)),24),'amber',0,0,0);
  pipe(backside,'water',.025,[[.43,-.20,-.25],[.19,-.18,-.04],[0,-.06,0],[0,.041,0]]);
  const underside = cleaningStream(backside,'Backside rinse tracer',7,'water',.027);
  const backOrigin = V(0,0,0);
  const wetFootprint = V(0,0,0);
  const sprayAssembly = rig.add(
    '双流体喷头与背洗', '纯水先润湿片面。纯水与氮气在喷嘴内汇合，摆臂从中心扫向外缘。背洗走独立喷嘴，停液后转盘甩干。',
    [-.22,1.52,.30], (phase,active,selected,gap) => {
      const sweep = .56+(arm.userData.sweepError??0);
      const swing = lerp(parked,aligned,smoothstep(phase,.02,.13))+sweep*smoothstep(phase,.24,.57);
      const operating = selected ? lerp(swing,parked,smoothstep(phase,.58,.76)) : parked;
      arm.rotation.y = lerp(operating,aligned,smoothstep(gap,0,.21));
      const frontRinse = active && phase >= .13 && phase < .231;
      const mixed = active && phase >= .24 && phase < .578;
      const impact = frontSpray(phase,frontRinse,mixed,sample,gap);
      wetFilm.visible = mixed;
      if (mixed) {
        sample.worldToLocal(impact.getWorldPosition(wetFootprint));
        const diameter = 2*Math.min(.76,Math.hypot(wetFootprint.x,wetFootprint.z)+.058);
        wetFilm.scale.x = wetFilm.scale.z = diameter;
      } else {
        wetFilm.scale.x = wetFilm.scale.z = .12;
      }
      undersideHit.y = backside.worldToLocal(sample.getWorldPosition(backOrigin)).y-.016;
      underside(phase,active && phase >= .613 && phase < .803,(t,out)=>out.lerpVectors(outlet,undersideHit,t));
      if (active) spindle.rotation.y = TAU*(1.45*phase+9.5*smoothstep(phase,.20,.61)+1.52*smoothstep(phase,.80,.97));
    },V(.75,1.66,4.61),
  );
  sprayAssembly(arm,0,.37,.19);

  const supply = group(root,'Cleaner supply',-2.44,1.33,.20);
  const {valve,bonnet,run} = diaphragmValve(supply);
  const supplyAssembly = rig.add(
    '气控隔膜阀与供液', '气压抬起活塞，压缩弹簧并带动隔膜离开阀座，液体才流到出口。卸压后弹簧压回隔膜。',
    [-2.44,1.65,.23],run,V(.42,.58,2.98),
  );
  supplyAssembly(bonnet,0,.57,-.08);
  supplyAssembly(valve,-.24,0,.20);

  const drainAssembly = rig.add(
    '回液与气液分离', '蓝色废液落入外槽，金色气流绕过挡板进入独立排气口。停液后，晶圆继续甩干并排气。',
    [.59, 1.05, .47], (phase, active, selected) => {
      recovery.run(phase,active);
      chuckRim.material = selected ? sectionRim : paint.steel;
      if (active) {
        spindle.rotation.y = TAU*(2.15*smoothstep(phase,.06,.68)+1.10*smoothstep(phase,.65,.94));
        arm.rotation.y = lerp(parked,aligned,smoothstep(phase,.02,.08)-smoothstep(phase,.60,.68));
        frontSpray(phase,phase>.09 && phase<.60,false,sample,0);
      }
    },V(.94,1.26,4.88),
  );
  drainAssembly(recovery.outer, .12, .69, 0);
  drainAssembly(recovery.inner, -.05, .38, .06);
  drainAssembly(recovery.weir, 0, .13, 0);

  // The guide remains on the wet-module frame while the raised transfer fork overtravels.
  const loadRails = group(pedestal,'Cleaner wafer loader guide',0,-.28,0);
  const loaderUnit = .0055;
  const bridge = group(loadRails,'Cleaner transfer bridge');
  for (const x of [-.48,.48]) {
    box(loadRails,'frame',x,-.052,1.98,.13,.104,1.50);
    box(loadRails,'steel',x,6.25*loaderUnit,1.98,15*loaderUnit,12.5*loaderUnit,1.50);
    railSlider(bridge,'Cleaner transfer recirculating carriage',x,0,0,loaderUnit);
  }
  box(bridge,'frame',0,.167,0,1.14,.071,.19);
  const forkLift = group(bridge,'Cleaner fork lift cylinder');
  disc(forkLift,'frame',0,.300,0,.15,.23);
  const forkLiftRod = disc(forkLift,'steel',0,0,0,.062,1);
  forkLiftRod.userData.moving = true;
  const forkTelescope = group(pedestal,'Cleaner second-stage transfer slides');
  for (const x of [-.45,.45]) box(forkTelescope,'steel',x,0,0,.057,.041,1);
  const loadFork = group(pedestal,'Cleaner wafer delivery fork',0,.585,2.04);
  box(loadFork,'frame',0,-.065,.53,1.14,.125,.22);
  box(loadFork,'steel',0,-.195,.54,.31,.23,.18);
  for (const [index,x] of [-.42,.42].entries()) {
    box(loadFork,'steel',x,-.037,.076,.115,.038,.91);
    const support=box(loadFork,'gold',x,-.010,-.24,.096,.020,.112);
    support.name=`Cleaner transfer fork contact ${index+1}`;
    support.userData.moving=true;
  }
  const loaderAssembly = rig.add(
    '送料叉与卡盘交接','两只滑块沿固定导轨前进，伸缩叉把晶圆送过杯沿。升降缸随叉降到卡盘，再退出。',
    [-.42,1.37,1.30],(phase,active)=>{
      if (active) {
        const approach=smoothstep(phase,.14,.49);
        const seat=smoothstep(phase,.49,.61);
        const lower=smoothstep(phase,.61,.70);
        const retract=smoothstep(phase,.70,.93);
        loadFork.position.set(0,lerp(.585,.371,seat)-.083*lower,2.04*(1-approach+retract));
      }
      bridge.position.z = lerp(1.45,2.43,Math.min(1,loadFork.position.z/2.04));
      const liftY = loadFork.position.y-.12-loadRails.position.y;
      forkLiftRod.scale.y = liftY-.34;
      forkLiftRod.position.y = (.34+liftY)/2;
      const forkEnd = loadFork.position.z+.53;
      const carriageEnd = bridge.position.z+loadRails.position.z;
      forkTelescope.position.set(loadFork.position.x,loadFork.position.y-.12,(forkEnd+carriageEnd)/2);
      forkTelescope.scale.z = Math.abs(forkEnd-carriageEnd)+.12;
      if (!active) return;
      for (const pin of pivots) pin.rotation.y=.92*(1-smoothstep(phase,.59,.65));
      if (phase<.61) {
        loadFork.add(sample);
        sample.position.set(0,.016,0);
      }
    },V(.65,2.70,5.73),
  );
  loaderAssembly(loadRails,0,.28,.23);
  loaderAssembly(loadFork,.24,.36,.16);
  const separation = cleanerLiquidSeparation(pedestal);
  rig.add('分类回收与排液','提升导流杯切换集液槽。蓝色冲洗液和金色回收液依次进入各自的出口。',
    [.24,1.13,.50],(phase,active,selected,exploded)=>{
      separation.animate(phase,active,selected,exploded);
      cup.visible = !selected;
      loadRails.visible = loadFork.visible = !selected;
      cupLift.visible = !selected;
      if (active) spindle.rotation.y = TAU*2*smoothstep(phase,.1,.9);
    },V(1.58,1.44,4.51),
  );
  return rig.result((index,mode,phase)=>{
    if (index===4 && mode==='run') {
      const retract = smoothstep(phase,.06,.14)-smoothstep(phase,.92,.99);
      recovery.outer.position.y = -.145*retract;
    }
    for (const rod of cupRods) rod.position.y = .278+cup.position.y+recovery.outer.position.y;
  });
}

function moduleFrame(parent, width, depth, sectioned = false) {
  const frameDepth = sectioned ? depth*.56 : depth;
  const frameZ = (frameDepth-depth)/2;
  box(parent, 'frame', 0, -.18, frameZ, width, .34, frameDepth);
  box(parent, 'steel', 0, 0, frameZ, width - .065, .07, frameDepth - .065);
  if (sectioned) {
    for (const x of [-width/2+.06,width/2-.06]) {
      box(parent,'steel',x,-.018,depth*.19,.10,.09,depth*.58);
      box(parent,'frame',x,-.17,depth*.35,.10,.32,.12);
    }
  }
  for (const x of [-width / 2 + .13, width / 2 - .13]) {
    box(parent, 'panel', x, .22, -.16, .10, .45, depth - .3);
  }
  hardware(parent, 0, .045, frameZ, width - .20, frameDepth - .19);
}

function bakeStation(parent, x, y, z, scale = 1) {
  const base = group(parent, 'Stacked hotplate module', x, y, z);
  base.scale.setScalar(scale);
  moduleFrame(base, 1.45, 1.55);
  ring(base,'gasket',0,.106,0,.595,.044);
  ring(base,'frame',0,.034,0,.595,.055);
  const plateY = .199;
  const plateThickness = .056;
  const plate = new THREE.Shape().absarc(0,0,.58,0,TAU,false);
  const lift = group(base,'Three hotplate lift pins',0,.187,0);
  const sample = group(base,'Hotplate wafer',0,plateY+.016,0);
  wafer(sample,0,.51);
  for (let i=0;i<3;i++) {
    const a = i*TAU/3;
    const px = .32*cos(a), pz = .32*sin(a);
    plate.holes.push(new THREE.Path().absarc(px,-pz,.026,0,TAU,true));
    disc(lift,'steel',px,-.17,pz,.025,.305);
    const tip = disc(lift,'light',px,-.020,pz,.032,.040);
    tip.name = `Hotplate lift pin seat ${i+1}`;
    tip.userData.moving = true;
    for (const y of [.106,.127]) ring(base,'steel',px,y,pz,.025,.007);
  }
  disc(lift,'steel',0,-.334,0,.773,.032);
  disc(lift,'gold',0,-.406,0,.14,.12);
  motor(base,-.25,.14,.24);
  const plateMesh = part(base,new THREE.ExtrudeGeometry(plate,{depth:plateThickness,bevelEnabled:false,curveSegments:12}),
    'copper',0,plateY-plateThickness,0);
  plateMesh.rotation.x = -PI/2;
  plateMesh.name = 'Hotplate with lift-pin bores';
  for (const radius of [.15,.29,.43]) ring(base,'gold',0,.127,0,radius,.016);
  const lid = group(base, 'Driven hotplate cover', 0, .66, 0);
  disc(lid, 'steel', 0, .055, 0, 1.24, .17);
  disc(lid, 'dark', 0, .20, 0, .47, .16);
  fastenerRing(lid, 'steel', .153, .46, 6);
  pipe(base, 'amber', .032, [[-.64, -.05, 0], [-.68, .25, -.53], [0, .26, -.67]]);
  pipe(lid,'teal',.043,[[.25,.10,-.33],[.30,.16,-.54],[.63,.16,-.60]]);
  return { base, lid, lift, sample, plateY };
}

function trackSpin(parent, x, z, accent, label, sectioned = false) {
  const base = group(parent, label, x, .94, z);
  moduleFrame(base, 1.65, 1.77, sectioned);
  const bowl = group(base, 'Cup with front inspection opening', 0, .045, 0);
  spinBowl(bowl, .69, accent);
  const rotor = group(base, 'Wafer and spindle');
  disc(rotor, 'gasket', 0, .16, 0, 1.10, .18);
  disc(rotor, 'steel', 0, .264, 0, 1.04, .020);
  const sample = group(rotor,'Track process wafer',0,.29,0);
  wafer(sample, 0, .56);
  const coating = disc(rotor, 'resist', 0, .31, 0, 1.05, .012);
  coating.userData.moving = true;
  const tower = group(base, 'Metered nozzle assembly', .59, .47, -.53);
  box(tower, 'light', 0, .06, .30, .15, .13, .67);
  disc(tower, 'steel', 0, -.048, .61, .12, .16);
  pipe(tower, accent, .027, [[0, .16, -.18], [0, .16, .57], [0, .01, .61]]);
  const supply = jets(tower, 6, accent);
  return { base, bowl, rotor, tower, sample, coating, supply };
}

function trackBackRinse(parent,x,y,z) {
  const station = group(parent,'Pro Z alkali-develop backside rinse',x,y,z);
  moduleFrame(station,1.65,1.77,true);
  const basin = group(station,'Direct-drain developer cup');
  const floor = new THREE.Shape().absarc(0,0,.76,0,TAU);
  floor.holes.push(new THREE.Path().absarc(.48,-.45,.039,0,TAU,true));
  const tray = part(basin,new THREE.ExtrudeGeometry(floor,{
    depth:.035,bevelEnabled:false,curveSegments:24,
  }),'steel',0,-.066,0);
  tray.name = 'Developer cup with direct outlet bore';
  tray.rotation.x = -PI/2;
  curvedWall(basin,'teal',0,.11,0,.739,.29);
  ring(basin,'steel',0,.258,0,.739,.018,TAU-2*PI/3).rotation.z=5*PI/6;
  const drain = pipe(station,'waste',.044,[[.48,-.068,.45],[.48,-.20,.45],
    [.52,-.30,.73],[.71,-.35,.91]]);
  const drainMesh = station.children.at(-1);
  drainMesh.material = paint.waste.clone();
  drainMesh.material.transparent = true;
  drainMesh.material.opacity = .55;
  drainMesh.material.depthWrite = false;
  const drainFlow = cleaningStream(station,'Developer direct drain tracer',8,'water',.038);
  const rotor = group(station,'Back-rinse wafer and chuck');
  disc(rotor,'gasket',0,.08,0,.33,.19);
  disc(rotor,'rail',0,.216,0,.53,.108);
  wafer(rotor,.286,.56);
  const support = group(station,'Fixed dual rinse manifold',0,-.066,.43);
  box(support,'frame',0,-.045,0,.66,.10,.19);
  box(support,'teal',0,.042,0,.64,.089,.11);
  pipe(support,'water',.030,[[0,.041,.055],[0,.041,.29],[0,-.02,.50]]);
  const nozzles = [-1,1].map((side,index)=>{
    const outlet = V(side*.42,.179,.225);
    const hit = V(side*.315,.270,.19);
    const mount = group(station,'Fixed backside nozzle '+(index+1),...outlet);
    mount.quaternion.setFromUnitVectors(V(0,1,0),hit.clone().sub(outlet).normalize());
    const body = new THREE.LatheGeometry([[.017,-.101],[.046,-.101],[.046,-.055],
      [.032,0],[.017,0],[.017,-.101]].map(([r,y])=>new THREE.Vector2(r,y)),24);
    const nipple = part(mount,body,'steel',0,0,0);
    nipple.name = 'Through-bore backside nozzle tip';
    const tail = V(0,-.10,0).applyQuaternion(mount.quaternion).add(outlet);
    const supply = pipe(station,'teal',.028,[[side*.21,-.024,.43],[side*.40,-.024,.43],
      [side*.45,.049,.33],tail.toArray()]);
    const jets = cleaningStream(station,'Developer backside spray '+(index+1),6,'water',.034);
    const feed = cleaningStream(station,'Backside nozzle feed '+(index+1),4,'water',.033);
    return {outlet,hit,mount,supply,jets,feed};
  });
  return (phase,active,selected,exploded)=>{
    station.visible = selected;
    rotor.rotation.y = TAU*2*smoothstep(phase,.11,.94);
    const wet = active && phase>.18 && phase<.72;
    drainFlow(phase,active && phase>.24 && phase<.89,(p,out)=>out.copy(drain.getPoint(p)));
    for (const [i,{outlet,hit,mount,supply,jets,feed}] of nozzles.entries()) {
      mount.position.set(outlet.x+(i ? .17 : -.17)*exploded,outlet.y+.13*exploded,outlet.z+.17*exploded);
      jets(phase,wet,(p,out)=>out.lerpVectors(outlet,hit,p));
      feed(phase,wet,(p,out)=>out.copy(supply.getPoint(p)));
    }
  };
}

function coatRecovery(coat) {
  // Sectioned profiles retain the same inspection opening as the spin cup.
  const shell = group(coat.bowl, 'Coat cup drain and exhaust section');
  const profile = (color, coordinates) => part(shell, new THREE.LatheGeometry(
    coordinates.map(([r,y]) => new THREE.Vector2(r,y)), 36, PI/3, TAU-2*PI/3,
  ), color, 0, 0, 0);
  profile('steel', [[.29,.12],[.40,.15],[.57,.075],[.60,.035],[.60,-.14]]);
  profile('copper', [[.48,-.12],[.48,-.23],[.72,-.23],[.72,-.12]]);
  profile('panel', [[.68,.23],[.63,.27],[.59,.26]]);
  for (let i=0;i<12;i++) {
    const angle = PI/3+(i+.5)*(TAU-2*PI/3)/12;
    const bridge = box(shell,'steel',.65*sin(angle),.081,.65*cos(angle),.057,.029,.105);
    bridge.rotation.y = angle;
  }
  const lines = group(coat.base,'Sight sections for coat recovery');
  const drain = pipe(lines,'violet',.043,[[.47,-.18,.40],[.52,-.24,.50],[.52,-.40,.69],[.69,-.43,.91]]);
  const exhaust = pipe(lines,'teal',.071,[[-.51,.11,.41],[-.66,.03,.50],[-.76,-.20,.65],[-.78,-.20,.96]]);
  for (const line of lines.children) {
    line.material = line.material.clone();
    line.material.transparent = true;
    line.material.opacity = .53;
    line.material.depthWrite = false;
  }
  // Keep the isolated liquid and gas outlets on their own bulkhead fittings.
  const connections = group(coat.base,'Separate liquid and exhaust bulkheads');
  box(connections,'frame',0,-.31,1.05,1.64,.39,.073);
  pipe(connections,'violet',.043,[[.69,-.43,.91],[.69,-.43,1.095]]);
  pipe(connections,'teal',.071,[[-.78,-.20,.96],[-.78,-.20,1.095]]);
  for (const [x,y,diameter] of [[.69,-.43,.157],[-.78,-.20,.205]]) {
    disc(connections,'steel',x,y,1.095,diameter,.048,'z');
    disc(connections,'gasket',x,y,1.126,diameter*.66,.022,'z');
  }
  const drops = [drain,exhaust].map((route,lane) =>
    Array.from({length:4},() => {
      const marker = sphere(coat.base,lane ? 'water' : 'gold',0,0,0,.048);
      marker.userData.moving = true;
      return { route,marker };
    }));
  // Rotate around the actual pivot. The closed angular stop puts the tip over the chuck axis.
  coat.tower.position.set(.62,.47,-.52);
  coat.tower.scale.z = Math.hypot(.62,.52)/.61;
  const centerAngle = Math.atan2(-.62,.52);
  const tip = V(0,-.128,.61);
  group(coat.tower,'Coater nozzle outlet datum',...tip);
  const waferSurface = V(0,.31-coat.tower.position.y,.61);
  return (phase,active) => {
    const approach = smoothstep(phase,.04,.21)-smoothstep(phase,.49,.67);
    coat.tower.rotation.y = lerp(.39,centerAngle,approach);
    coat.rotor.rotation.y = TAU*2.8*smoothstep(phase,.37,.99);
    const film = lerp(.012,1.08,smoothstep(phase,.26,.74));
    coat.coating.scale.set(film,.012,film);
    coat.supply(phase,active && phase>.23 && phase<.45,tip,waferSurface);
    drops.forEach((lane,index) => lane.forEach(({route,marker},i) => {
      marker.visible = active && phase > (index ? .25 : .53) && phase < .96;
      if (marker.visible) route.getPointAt((phase*3+i/lane.length)%1,marker.position);
      else marker.position.set(0,0,0);
    }));
  };
}

// A circular band clipped by two scan lines. Reuse its vertex buffer when seeking.
function liquidBand(parent, name, color, radius, height) {
  const geometry = new THREE.BufferGeometry();
  const positions = new THREE.BufferAttribute(new Float32Array(33*2*3),3);
  const normals = new Float32Array(positions.array.length);
  for(let i=1;i<normals.length;i+=3) normals[i] = 1;
  geometry.setAttribute('normal',new THREE.BufferAttribute(normals,3));
  positions.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position',positions);
  const indices = [];
  for (let i=0;i<32;i++) {
    const a = 2*i;
    indices.push(a,a+2,a+1,a+1,a+2,a+3);
  }
  geometry.setIndex(indices);
  const film = part(parent,geometry,color,0,height,0);
  film.material = paint[color].clone();
  film.material.side = THREE.DoubleSide;
  film.name = name;
  film.frustumCulled = false;
  film.userData.moving = true;
  return (start,end,visible) => {
    film.visible = visible && end-start>.0001;
    if (!film.visible) return;
    const first = Math.acos(Math.max(-1,Math.min(1,start/radius)));
    const last = Math.acos(Math.max(-1,Math.min(1,end/radius)));
    for (let i=0;i<=32;i++) {
      const angle = lerp(first,last,i/32);
      const x=radius*cos(angle), z=radius*sin(angle);
      positions.setXYZ(2*i,x,0,z);
      positions.setXYZ(2*i+1,x,0,-z);
    }
    positions.needsUpdate = true;
  };
}

function developScan(develop) {
  develop.tower.visible = false;
  const scanning = group(develop.base, 'Slit scan rail and separate supplies');
  const radius = .552;
  const surface = .319;
  for (const z of [-.73,-.95]) {
    for (const y of [.49,.595]) box(scanning,'steel',0,y,z,1.71,.050,.065);
    for (const x of [-.83,.83]) box(scanning,'frame',x,.29,z,.07,.59,.12);
  }
  const thread = new THREE.CatmullRomCurve3(Array.from({length:81},(_,i)=>
    V(1.80*(i/80-.5),.012*cos(i*TAU/10),.012*sin(i*TAU/10))));
  const screwThread = new THREE.TubeGeometry(thread,80,.004,4,false);
  const nozzle = (name,color,railZ) => {
    const slide = group(scanning,name,0,0,0);
    box(slide,'dark',0,.545,railZ,.145,.179,.14);
    // The servo screw is fixed axially; its nut rides with the existing slit carriage.
    const screw = group(scanning,`${name} traverse screw`,0,.655,railZ);
    disc(screw,'steel',0,0,0,.024,1.86,'x');
    part(screw,screwThread,'gasket',0,0,0);
    for (const x of [-.895,.895]) disc(scanning,'frame',x,.655,railZ,.067,.046,'x');
    disc(scanning,'dark',-.960,.655,railZ,.091,.12,'x');
    disc(slide,'rail',0,.655,railZ,.062,.106,'x');
    for (const x of [-.046,.046]) disc(slide,'steel',x,.648,railZ+.094,.023,.51);
    const arm = group(slide,'Slit height carriage');
    for (const x of [-.046,.046]) disc(arm,'frame',x,.562,railZ+.094,.043,.093);
    box(arm,'steel',0,.558,(railZ+.68)/2,.126,.093,1.36-railZ-.68);
    const neck = group(arm,'Sectioned slit outlet',0,.467,0);
    box(neck,color,0,.06,0,.087,.105,1.24);
    for(const x of [-.034,.034]) box(neck,'steel',x,0,0,.026,.038,1.24);
    pipe(arm,color,.026,[[0,.55,railZ],[0,.70,railZ+.14],[0,.70,-.15],[0,.63,0],[0,.51,0]]);
    const curtain = box(slide,color,0,.39,0,.013,1,1);
    curtain.name = name+' curtain';
    curtain.userData.moving = true;
    return {slide,arm,neck,curtain,screw};
  };
  const developer = nozzle('Developer slit carriage','violet',-.73);
  const rinse = nozzle('Rinse slit carriage','water',-.95);
  // SCREEN Fig. 6: the rinsing jet angles back against the carriage travel.
  rinse.neck.rotation.z = -.36;
  const developing = liquidBand(develop.base,'Developer puddle','resist',radius,surface+.009);
  const rinsing = liquidBand(develop.base,'Rinsed area','water',radius,surface+.013);
  const curtain = ({curtain},at,t,reverse=0) => {
    const halfWidth = Math.sqrt(Math.max(0,radius*radius-at*at));
    curtain.visible = t && halfWidth > .009;
    curtain.position.set(reverse/2,(surface+.45)/2,0);
    curtain.rotation.z = reverse ? -.40 : 0;
    curtain.scale.set(.012,Math.hypot(.45-surface,reverse),halfWidth*2);
  };
  const pattern = group(develop.rotor, 'Developed test pattern', 0, .324, 0);
  for (let row=-2;row<=2;row++) for (let col=-2;col<=2;col++) {
    if (Math.hypot(row,col)<2.8) box(pattern,'violet',col*.16,0,row*.16,.095,.007,.080);
  }
  return (phase,active) => {
    const devX = lerp(-.64,.64,smoothstep(phase,.13,.40));
    const rinseX = lerp(-.64,.64,smoothstep(phase,.56,.82));
    developer.slide.position.x = devX+.17*smoothstep(phase,.405,.44);
    developer.arm.position.y = .14*(1-smoothstep(phase,.06,.13)+smoothstep(phase,.40,.45));
    rinse.slide.position.x = phase<.56 ? lerp(.79,-.64,smoothstep(phase,.44,.51)) : rinseX;
    for (const {slide,screw} of [developer,rinse]) screw.rotation.x = TAU*slide.position.x/.225;
    rinse.arm.position.y = .31*(1-smoothstep(phase,.51,.56)+smoothstep(phase,.82,.87));
    curtain(developer,devX,active && phase>.13 && phase<.40);
    curtain(rinse,rinseX-.053,active && phase>.56 && phase<.82,-.053);
    developing(Math.max(-radius,rinseX-.053),Math.min(radius,devX),active && phase<.82);
    rinsing(-radius,Math.min(radius,rinseX-.053),active && phase>=.56 && phase<.90);
    develop.coating.visible = !active || phase<.56;
    pattern.visible = active && phase>=.56;
    develop.rotor.rotation.y = TAU*1.3*smoothstep(phase,.87,1);
  };
}

function trackCover(shell, frame, top) {
  shell.userData.inspectionDirection = [-.64,.22,1];
  const lowRoof = 2.92;
  const front = 1.76;
  for (const [x, height] of [[-3.32, lowRoof], [-1.51, top], [3.32, top]]) {
    box(frame, 'frame', x, height / 2 + .14, -1.70, .115, height - .30, .115);
  }
  box(frame, 'panel', -2.43, lowRoof / 2 + .14, -1.72, 1.86, lowRoof - .30, .09);
  box(frame, 'panel', .94, top / 2 + .14, -1.72, 4.86, top - .30, .09);
  // TEL LITHIUS Pro Z product photograph: stepped loader, twin service bank,
  // narrow end column. Panel placement is traced in model units.
  const loader = group(shell, 'LITHIUS-style stepped loader housing');
  box(loader, 'light', -2.45, lowRoof, .03, 1.93, .11, 3.55);
  box(loader, 'light', -3.38, 1.60, 0, .10, 2.58, 3.53);
  for (const z of [-.76, .76]) {
    box(loader, 'black', -3.44, 1.54, z, .028, 1.02, 1.37);
    box(loader, 'gasket', -3.46, 1.54, z, .014, .91, 1.27);
  }
  for (const x of [-2.98, -2.30]) {
    box(loader, 'light', x, 1.81, front, .655, 2.11, .09);
    box(loader, 'light', x, .55, front, .655, .38, .09);
  }
  box(loader, 'light', -1.742, 1.60, front, .427, 2.54, .09);
  for (let row = 0; row < 6; row++) {
    box(loader, 'black', -1.74, 2.68 - .275 * row, 1.816, .32, .15, .023);
  }

  const housing = group(shell, 'Raised process enclosure');
  box(housing, 'light', .93, top + .035, 0, 4.91, .12, 3.58);
  box(housing, 'light', -1.51, (top + lowRoof) / 2, 0, .09, top - lowRoof, 3.54);
  box(housing, 'light', 3.36, top / 2 + .13, 0, .10, top - .26, 3.52);
  box(housing, 'light', .92, top - .23, front, 4.86, .47, .09);
  box(housing, 'light', .92, .54, front, 4.86, .42, .09);

  const service = group(shell, 'Twin six-tier process service doors');
  box(service, 'black', 1.25, 1.875, front, 2.34, 2.27, .083);
  for (const x of [.68, 1.82]) {
    for (let row = 0; row < 6; row++) {
      const y = 2.79 - .365 * row;
      box(service, 'gasket', x, y, 1.807, 1.074, .215, .036);
      box(service, 'black', x - .475, y, 1.835, .093, .193, .014);
      for (const offset of [-.068,-.023,.023,.068]) {
        box(service, 'steel', x - .475, y + offset, 1.848, .029, .013, .012);
      }
    }
  }

  const console = group(shell, 'Operator console and end access panels');
  box(console, 'light', -.716, 1.875, front, 1.59, 2.27, .09);
  box(console, 'black', -.75, 1.40, 1.825, .55, .46, .048);
  box(console, 'gasket', -.75, 1.40, 1.853, .47, .38, .012);
  disc(console, 'gold', -.55, 1.79, 1.823, .113, .039, 'z');
  disc(console, 'stop', -.55, 1.79, 1.848, .070, .032, 'z');
  box(console,'black',-.751,1.94,1.817,.38,.061,.018);
  for (const x of [-1.006,-.920,-.651]) box(console,'gasket',x,1.691,1.825,.046,.034,.021);
  box(console, 'light', 2.91, 1.875, front, .95, 2.27, .09);
  for (let row = 0; row < 4; row++) {
    const y = 2.75 - .34 * row;
    box(console, 'black', 2.91, y, 1.819, .61, .228, .026);
    for (const x of [2.72, 2.91, 3.10]) {
      box(console, 'panel', x, y - .039, 1.835, .15, .106, .014);
    }
  }
}

function buildTrack() {
  const rig = mechanicalRig('CT-08 Coat and develop track', 3.45, trackCover);
  const { root } = rig;
  const guideway = group(root,'Transfer guideway');
  const railUnit = .0039;
  const railBase = .631;
  for (const z of [.58, .91]) {
    box(guideway, 'dark', 0, .56, z, 6.53, .17, .12);
    box(guideway, 'steel', 0, railBase+6.25*railUnit, z, 6.48, 12.5*railUnit, 15*railUnit);
  }
  for (const x of [-2.65, -1.53, -.43, .67, 1.77, 2.88]) {
    box(root, 'frame', x, .46, .745, .11, .34, .57);
  }
  const shuttle = group(root, 'Horizontal transfer carriage', -2.58, .71, .76);
  for (const z of [-.18,.15]) {
    for (const x of [-.19,.19]) {
      railSlider(shuttle,'Track rail shoe',x,railBase-.71,z,railUnit).rotation.y = PI/2;
    }
  }
  box(shuttle, 'frame', 0, .096, 0, .68, .163, .63);
  hardware(shuttle, 0, .196, 0, .51, .45);
  box(shuttle, 'frame', 0, .86, .28, .29, 1.41, .14);
  for (const x of [-.102,.102]) box(shuttle,'steel',x,.855,.193,.042,1.40,.04);
  const fork = group(shuttle, 'Vertical fork', 0, .42, -.13);
  // TEL Figs. 4–5 separate the vertical runner from the wafer hand's reach axis.
  const saddle = group(shuttle,'Track vertical runner');
  box(saddle,'steel',0,0,.144,.289,.219,.081);
  for (const x of [-.102,.102]) box(saddle,'rail',x,0,.172,.057,.179,.031);
  const forkDrive = group(shuttle,'Track fork extension guides');
  for (const x of [-.194,.194]) box(forkDrive,'steel',x,0,0,.057,.043,1);
  function followFork() {
    const endpoint = fork.position.z+.13;
    saddle.position.y = fork.position.y-.010;
    forkDrive.position.set(0,fork.position.y-.045,(endpoint+.14)/2);
    forkDrive.scale.z = Math.abs(endpoint-.14)+.1;
  }
  box(fork, 'dark', 0, 0, .03, .64, .09, .23);
  box(fork, 'steel', 0, -.023, .15, .21, .042, .49);
  for (const x of [-.24, .24]) box(fork, 'steel', x, .045, -.40, .12, .05, .54);
  const transferWafer = group(fork, 'Transferred wafer', 0, .045, -.36);
  wafer(transferWafer, .053, .53);
  const trackedWafer = group(root,'Track wafer through all stations');
  wafer(trackedWafer,0,.53);
  trackedWafer.visible = false;
  const cassette = group(root, 'Load cassette', -2.57, 1.05, -.40);
  moduleFrame(cassette, 1.33, 1.34);
  for (let level = 0; level < 6; level++) {
    for (const x of [-.48, .48]) box(cassette, 'teal', x, .29 + .15 * level, 0, .14, .055, 1.02);
  }
  box(cassette, 'panel', 0, 1.2, -.10, 1.20, .10, 1.21);
  const transferAssembly = rig.add(
    '横向搬送与升降叉', '四只滑块沿双轨运行。立柱滑座升降，托叉独立伸出，把同一片晶圆送到各站。',
    [.19, 1.67, .21], (_phase,_operating,_selected,exploded) => {
      transferWafer.visible = true;
      shuttle.position.set(-2.58+.26*exploded,.71+.34*exploded,.76);
      fork.position.set(0,.42+.22*exploded,-.13+.49*exploded);
    },V(.41,3.85,9.53),
  );
  transferAssembly(guideway, 0, .08, .43);
  transferAssembly(transferWafer, 0, .43, .19);

  const coat = trackSpin(root, -.96, -.52, 'violet', 'Spin coater', true);
  const coatShelf = group(root,'Upper coat shelf');
  box(coatShelf, 'frame', -.96, 1.88, -.63, 1.72, .11, 1.48);
  const upperCoat = trackSpin(root, -.96, -.61, 'violet', 'Upper coat chamber');
  upperCoat.base.position.y = 2.11;
  upperCoat.base.scale.setScalar(.85);
  upperCoat.coating.scale.set(.78, .012, .78);
  const runCoat = coatRecovery(coat);
  const coatAssembly = rig.add(
    '旋涂杯与气液分路', '喷嘴先对准片心。旋转后，残胶沿导流环进入集液槽，排气则从另一条管路离开。',
    [-.96,1.17,-.37],(phase,operating) => {
      coatShelf.visible = upperCoat.base.visible = !operating;
      runCoat(phase,operating);
    },V(-1.12,1.40,3.7),
  );
  coatAssembly(coat.bowl, 0, .69, .26);
  coatAssembly(upperCoat.base, -.17, .46, -.23);

  const bake = bakeStation(root, .81, 1.03, -.50);
  const upperBake = bakeStation(root, .81, 2.31, -.50, .79);
  bake.base.name = 'Lower track hotplate module';
  upperBake.base.name = 'Upper track hotplate module';
  bake.sample.name = 'Tracked bake wafer';
  upperBake.sample.visible = false;
  const survey = group(bake.sample,'Hotplate survey wafer');
  const lidFace = bake.lid.children[0];
  lidFace.material = lidFace.material.clone();
  lidFace.material.transparent = true;
  lidFace.material.depthWrite = false;
  const thermalPoints = [[0,0],[.34,0],[0,.34],[-.34,0],[0,-.34]].map(([x,z],index)=>{
    if (index) pipe(survey,'copper',.008,[[0,.023,0],[x,.023,z]]);
    const sensor = disc(survey,'steel',x,.028,z,.084,.024);
    sensor.name = `Hotplate survey point ${index+1}`;
    sensor.material = paint.steel.clone();
    return sensor;
  });
  const cold = paint.teal.color, warm = paint.amber.color;
  box(root, 'frame', .81, 1.99, -.60, 1.53, .15, 1.42);
  const upperBakeAssembly = rig.add(
    '热板、顶针与交接叉', '托叉把晶圆送入，三根顶针接住同一片晶圆。托叉退出后才落片合盖，开盖后原路取回。',
    [.81,1.36,-.23], (phase,active,_selected,exploded) => {
      const load = smoothstep(phase,.03,.14) - smoothstep(phase,.24,.32);
      const pick = smoothstep(phase,.82,.88) - smoothstep(phase,.94,1);
      const extended = load + pick;
      const rise = smoothstep(phase,.15,.23) - smoothstep(phase,.33,.41)
        + smoothstep(phase,.75,.81) - smoothstep(phase,.89,.93);
      const closed = smoothstep(phase,.43,.52) - smoothstep(phase,.65,.74);
      bake.lift.position.y = .187+.24*rise-.15*exploded;
      bake.lid.position.y = .66-.378*closed+.31*exploded;
      bake.sample.position.set(0,Math.max(bake.plateY,bake.lift.position.y)+.016,0);
      survey.visible = active && phase>=.41 && phase<=.73;
      lidFace.material.opacity = survey.visible ? .38 : 1;
      if (survey.visible) {
        const cooling = Math.exp(-8*Math.max(0,phase-.664));
        for (const [index,sensor] of thermalPoints.entries()) {
          const heating = 1-Math.exp(-42*(phase-.41)/(1+.06*index));
          sensor.userData.response = heating*cooling+(sensor.userData.offset??0);
          sensor.material.color.copy(cold).lerp(warm,THREE.MathUtils.clamp(sensor.userData.response,0,1));
        }
      }
      if (active) {
        shuttle.position.x = bake.base.position.x;
        fork.position.y = .604;
        fork.position.z = -.13-.73*extended;
        transferWafer.visible = false;
        if (phase < .23 || phase > .88) {
          bake.sample.position.y = Math.max(bake.sample.position.y,shuttle.position.y+fork.position.y+.086-bake.base.position.y);
          bake.sample.position.z = shuttle.position.z+fork.position.z-.40-bake.base.position.z;
        }
      }
  },V(-1.36,1.18,3.68),
  );
  upperBakeAssembly(bake.base, .21, .32, .51);
  upperBakeAssembly(upperBake.base, -.07, .59, .17);

  const develop = trackSpin(root, 2.49, -.53, 'teal', 'Developer and rinse bowl');
  develop.sample.name = 'Develop chuck wafer datum';
  develop.coating.scale.set(1.06, .012, 1.06);
  const runDevelop = developScan(develop);
  const developWaste = group(root, 'Separate developer drain', 2.52, .47, -.35);
  box(developWaste, 'gasket', 0, .06, 0, 1.43, .18, .77);
  pipe(developWaste, 'waste', .06, [[.42, .48, 0], [.42, .14, 0], [.42, .14, .42], [.74, .10, .47]]);
  const union = group(developWaste,'Isolated developer waste union',.74,.10,.47);
  box(union,'frame',0,-.098,0,.36,.22,.31);
  disc(union,'steel',0,0,0,.191,.051,'x');
  disc(union,'gasket',.035,0,0,.137,.038,'x');
  const developShelf = group(root,'Upper develop shelf');
  box(developShelf, 'frame', 2.49, 1.95, -.52, 1.56, .14, 1.33);
  const secondDevelop = trackSpin(root, 2.49, -.61, 'teal', 'Upper develop module');
  secondDevelop.base.position.y = 2.12;
  secondDevelop.base.scale.setScalar(.78);
  const developAssembly = rig.add(
    '狭缝显影与逆向冲洗', '两台电机分别驱动显影与冲洗狭缝。滑块沿丝杆平移，喷头沿短导轴升降。',
    [2.49,1.36,-.48],(phase,operating) => {
      developShelf.visible = secondDevelop.base.visible = !operating;
      runDevelop(phase,operating);
    },V(.36,4.24,1.38),
  );
  developAssembly(develop.bowl, 0, .64, .2);
  developAssembly(developWaste, .29, .19, .49);
  developAssembly(secondDevelop.base, .14, .45, -.23);
  const rinseBack = trackBackRinse(root,...develop.base.position);
  rig.add('显影杯双喷嘴背洗','两只固定喷嘴冲洗旋转晶圆的背面。液体落入显影杯，经底部独立出口直接排走。',
    [2.49,1.08,-.35],(phase,active,selected,gap)=>{
      rinseBack(phase,active,selected,gap);
      develop.base.visible = developWaste.visible = !selected;
      exposure.visible = !selected;
      if (selected) developShelf.visible = secondDevelop.base.visible = false;
    },V(.45,.79,3.52),
  );
  const cooling = group(root,'Track chill plate',.80,2.06,.43);
  box(cooling,'frame',0,-.075,.02,1.10,.15,1.09);
  disc(cooling,'steel',0,.012,0,1.10,.044);
  pipe(cooling,'water',.027,[[-.46,-.05,-.21],[-.49,-.16,-.34],[-.43,-.27,-.62]]);
  const exposure = group(root,'External exposure interface',2.92,1.58,.45);
  group(exposure,'Exposure interface wafer datum',0,.044,0);
  box(exposure,'frame',0,-.14,0,1.13,.22,1.04);
  for (const x of [-.37,.37]) box(exposure,'steel',x,.003,0,.13,.05,.87);
  for (const x of [-.585,.585]) box(exposure,'teal',x,.12,-.44,.10,.30,.12);
  box(exposure,'teal',0,.282,-.44,1.27,.084,.12);
  const exposureLamp = box(exposure,'violet',0,.23,-.36,.36,.028,.05);
  const receiver = group(exposure,'Exposure receiver fork',0,.008,0);
  group(receiver,'Exposure moving wafer seat',0,.016,0);
  for (const x of [-.31,.31]) {
    box(receiver,'steel',x,-.018,0,.105,.036,.68);
    box(receiver,'gold',x,-.006,.16,.085,.012,.09);
  }
  box(receiver,'frame',0,-.048,-.29,.79,.085,.12);
  const stops = [V(-2.57,1.384,-.40),V(-.96,1.23,-.52),V(.81,bake.base.position.y+bake.plateY+.016,-.50),
    V(.80,2.110,.43),V(2.92,1.624,.45),V(.81,bake.base.position.y+bake.plateY+.016,-.50),
    V(.80,2.110,.43),V(2.49,1.23,-.53)];
  const film = disc(trackedWafer,'resist',0,.016,0,1.05,.011);
  film.userData.moving = true;
  const resistPoints = [[0,0],[.34,0],[0,.34],[-.34,0],[0,-.34]].map(([x,z],index)=>{
    const point = disc(trackedWafer,'resist',x,.016,z,.111,.006);
    point.name = `Track resist profile point ${index+1}`;
    point.userData.moving = true;
    return point;
  });
  return rig.result((index,mode,phase) => {
    const following = index === 0 && mode === 'run';
    trackedWafer.visible = following;
    const others = [coat.sample,upperCoat.sample,develop.sample,secondDevelop.sample,bake.sample];
    for (const sample of others) sample.visible = !following;
    upperCoat.coating.visible = secondDevelop.coating.visible = !following;
    exposureLamp.visible = false;
    receiver.position.set(0,.008,0);
    film.scale.set(1.05,.011,1.05);
    trackedWafer.rotation.y = 0;
    for (const point of resistPoints) point.visible = false;
    if (!following) {
      followFork();
      if (trackedWafer.parent!==root) root.add(trackedWafer);
      trackedWafer.position.set(0,0,0);
      return;
    }
    transferWafer.visible = coat.coating.visible = develop.coating.visible = false;
    const time = phase * (stops.length-1);
    const leg = Math.min(stops.length-2,Math.floor(time));
    const p = time-leg;
    const holder = leg===3 && p>=.765 && p<=.906 ? receiver : root;
    if (trackedWafer.parent!==holder) holder.add(trackedWafer);
    const from = stops[leg], to = stops[leg+1];
    const lane = .49;
    const reach = lerp(lerp(lane,from.z,smoothstep(p,0,.13)),lane,smoothstep(p,.22,.33));
    const approach = smoothstep(p,.48,.61)-smoothstep(p,.69,.79);
    const carryY = Math.max(from.y,to.y)+.121;
    const x = lerp(from.x,to.x,smoothstep(p,.32,.48));
    const y = lerp(lerp(from.y,carryY,smoothstep(p,.13,.22)),to.y,smoothstep(p,.60,.69));
    const z = lerp(reach,to.z,approach);
    shuttle.position.x = x;
    fork.position.set(0,y-.71-.086-.05*(1-smoothstep(p,.07,.13)+smoothstep(p,.69,.76)),z-.76+.40);
    followFork();
    if (p<.13) trackedWafer.position.copy(from);
    else if (p>=.69) trackedWafer.position.copy(to);
    else trackedWafer.position.set(x,y,z);
    const dwell = smoothstep(p,.78,.999);
    const process = p >= .78;
    film.visible = leg > 0 || (leg === 0 && process);
    const resist = leg===0 ? lerp(.03,1.05,dwell) : 1.05;
    film.scale.set(resist,.011,resist);
    if (leg===0 && process) {
      runCoat(dwell,true);
      trackedWafer.rotation.y = coat.rotor.rotation.y;
    }
    if (process && (leg===1 || leg===4)) {
      const closed = smoothstep(dwell,.05,.25)-smoothstep(dwell,.72,.98);
      bake.lid.position.y = .66-.378*closed;
    }
    if (leg===3) {
      const shuttleTravel = smoothstep(p,.772,.83)-smoothstep(p,.847,.90);
      const transferHeight = smoothstep(p,.735,.765)-smoothstep(p,.906,.935);
      receiver.position.set(0,.008+.020*transferHeight,-.305*shuttleTravel);
      if (holder===receiver) trackedWafer.position.set(0,.016,0);
      exposureLamp.visible = shuttleTravel>.98;
    }
    if (leg===6 && process) {
      runDevelop(dwell,true);
      develop.coating.visible = false;
      film.visible = dwell < .56;
      trackedWafer.rotation.y = develop.rotor.rotation.y;
    }
    const deposition = leg===0 ? dwell : 1;
    for (const [index,point] of resistPoints.entries()) {
      const thickness = deposition*(.008+.0004*Math.sin(index*2)+(point.userData.filmBias??0));
      point.visible = film.visible && film.scale.x*.5>=Math.hypot(point.position.x,point.position.z)+.05;
      point.scale.y = Math.max(.0001,thickness);
      point.position.y = .016+point.scale.y/2;
    }
  });
}

function brushRoller(parent, y, name) {
  const holder = group(parent, name+' carriage', 0, y, -.14);
  for (const x of [-.65, .65]) {
    box(holder, 'steel', x, 0, .069, .141, .240, .29);
    disc(holder,'frame',x,0,0,.18,.09,'x');
    box(holder, 'frame', x, 0, .192, .16, .31, .092);
  }
  const roller = group(holder,name);
  const skin = disc(roller,'brush',0,0,0,.288,1.14,'x');
  skin.material = paint.brush.clone();
  skin.material.transparent = true;
  skin.material.opacity = .72;
  skin.material.depthWrite = false;
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(.069,.069,1.49,28,1,true),paint.teal);
  sleeve.rotation.z = PI/2;
  sleeve.name = 'Hollow axial brush core';
  sleeve.material = paint.teal.clone();
  sleeve.material.transparent = true;
  sleeve.material.opacity = .55;
  sleeve.material.depthWrite = false;
  roller.add(sleeve);
  const nodules = new THREE.InstancedMesh(particleGeometry,paint.light,130);
  nodules.name = name+' nodules';
  const pose = new THREE.Object3D();
  let index = 0;
  for (let row=0;row<10;row++) {
    for (let ring=0;ring<13;ring++) {
      const angle = TAU*(ring+.5*(row%2))/13;
      pose.position.set(-.51+.113*row,.146*sin(angle),.146*cos(angle));
      pose.scale.set(.054,.058,.058);
      pose.updateMatrix();
      nodules.setMatrixAt(index++,pose.matrix);
    }
  }
  roller.add(nodules);
  // Entegris US20060276108A1: fixed fluid connection, hollow rotating shaft and brush core.
  const union = group(holder,name+' fixed rotary union',-.755,0,0);
  union.rotation.z = -PI/2;
  const profile = [[.040,-.113],[.097,-.113],[.097,.018],[.075,.068],
    [.043,.068],[.043,-.052],[.04,-.052],[.040,-.113]];
  const housing = part(union,new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),
    24,PI/2,PI*1.42),'steel',0,0,0);
  housing.material = paint.steel.clone();
  housing.material.side = THREE.DoubleSide;
  ring(union,'gasket',0,-.033,0,.060,.011);
  ring(union,'gold',0,.020,0,.060,.013);
  const shaft = group(roller,name+' hollow drive extension',-.718,0,0);
  shaft.rotation.z = -PI/2;
  part(shaft,new THREE.CylinderGeometry(.041,.041,.238,20,1,true),'teal',0,0,0);
  ring(shaft,'steel',0,-.104,0,.041,.008);
  box(roller,'amber',-.722,.051,0,.089,.024,.028);
  disc(holder,'steel',.755,0,0,.145,.042,'x');
  pipe(holder,'water',.025,[[-.86,0,0],[-.96,0,0],[-.96,.15,-.15],[-.96,.15,-.43]]);
  const tracer = sphere(holder,'water',-.78,0,0,.038);
  tracer.userData.moving = true;
  tracer.name = name+' water supply witness';
  return {holder,roller,tracer};
}

function brushEdgeClamp(parent,x,z,travel) {
  // Applied US9581532B2 shows pneumatically translated edge-wheel assemblies.
  const side = Math.sign(travel);
  const back = x+travel+.174*side;
  const rodGuide = back-.102*side;
  const cylinder = group(parent,'Brush edge pneumatic actuator',back,.145,z);
  disc(cylinder,'frame',0,0,0,.122,.186,'x');
  disc(cylinder,'rail',-.076*side,0,0,.129,.046,'x');
  pipe(cylinder,'amber',.013,[[.067*side,.038,0],[.095*side,.103,0],[.095*side,.103,-.207]]);
  box(parent,'steel',x+.50*travel,.102,z,Math.abs(travel)+.235,.078,.188);
  const runner = group(parent,'Brush edge linear runner',x,.161,z);
  box(runner,'rail',0,0,0,.176,.074,.197);
  disc(runner,'steel',.059*side,-.016,0,.064,.08,'x');
  const rod = disc(parent,'steel',0,.145,z,.040,1,'x');
  rod.userData.moving = true;
  return current=>{
    const head = current+.071*side;
    runner.position.x = current;
    rod.position.x = (head+rodGuide)/2;
    rod.scale.y = Math.abs(head-rodGuide)+.018;
  };
}

function cmpConditioner(root,padY) {
  const pivot = group(root,'Conditioner pivot post',-2.49,.98,.71);
  box(pivot,'frame',0,-.29,0,.50,.53,.51);
  hardware(pivot,0,-.015,0,.41,.38);
  motor(pivot,.35,.17,.54);
  disc(pivot,'steel',0,.725,0,.42,.09);
  const sweep = group(pivot,'Conditioner swing arm',0,.78,0);
  const reach = 1.44, park = -.60, edge = -.17, inward = .42;
  box(sweep,'frame',reach*.48,.032,0,reach,.118,.216);
  box(sweep,'steel',reach*.48,.11,0,reach-.20,.055,.19);
  hardware(sweep,reach*.48,.15,0,reach-.26,.14);
  const actuator = group(sweep,'Conditioner lift actuator',reach,0,0);
  curvedWall(actuator,'frame',0,-.114,0,.121,.31);
  disc(actuator,'steel',0,.051,0,.28,.054);
  disc(actuator,'steel',0,-.277,0,.27,.053);
  disc(actuator,'amber',0,-.026,.088,.082,.081,'z');
  pipe(sweep,'amber',.025,[[.09,.20,-.062],[reach-.24,.20,-.062],[reach,.11,-.10],[reach,.01,-.12]]);
  const lift = group(actuator,'Conditioner vertical ram',0,-.25,0);
  const shaft = disc(lift,'steel',0,0,0,.101,.30);
  const rotor = group(lift,'Conditioner drive spindle');
  disc(rotor,'dark',0,-.057,0,.158,.088);
  const hinge = group(rotor,'Spherical conditioner seat',0,-.204,0);
  sphere(hinge,'gold',0,0,0,.119);
  ring(hinge,'steel',0,.043,0,.050,.013);
  const tilt = group(hinge,'Conditioner tilting flange');
  const plate = new THREE.Shape().absarc(0,0,.222,0,TAU,false);
  const pins = Array.from({length:3},(_,i)=>{
    const a = i*TAU/3;
    return [.157*cos(a),.157*sin(a)];
  });
  const springs = Array.from({length:3},(_,i)=>{
    const a = (i+.5)*TAU/3;
    return [.161*cos(a),.161*sin(a)];
  });
  plate.holes.push(new THREE.Path().absarc(0,0,.052,0,TAU,true));
  for (const [x,z] of [...pins,...springs]) {
    plate.holes.push(new THREE.Path().absarc(x,-z,.030,0,TAU,true));
  }
  const top = part(hinge,new THREE.ExtrudeGeometry(plate,{
    depth:.051,bevelEnabled:false,curveSegments:14,
  }),'steel',0,.058,0);
  top.rotation.x = -PI/2;
  top.name = 'Conditioner upper flange with pin bores';
  disc(tilt,'frame',0,-.058,0,.436,.053);
  for (const [x,z] of pins) {
    disc(tilt,'gold',x,.016,z,.033,.122);
    sphere(tilt,'gold',x,.087,z,.043);
  }
  const wire = new THREE.CatmullRomCurve3(Array.from({length:33},(_,i)=>{
    const t=i/32;
    return V(.022*cos(t*TAU*3),.074*t,.022*sin(t*TAU*3));
  }));
  const springGeometry = new THREE.TubeGeometry(wire,32,.0055,6,false);
  for (const [x,z] of springs) {
    disc(tilt,'steel',x,.046,z,.024,.231);
    disc(tilt,'steel',x,.170,z,.074,.023);
    part(tilt,springGeometry,'copper',x,.092,z);
  }

  const disk = group(tilt,'CMP diamond abrasive disk');
  disc(disk,'dark',0,-.137,0,.446,.062);
  disc(disk,'steel',0,-.166,0,.405,.010);
  fastenerRing(disk,'gold',-.101,.183,6);
  const face = group(disk,'Diamond grit working face',0,-.176,0);
  const gritPositions = [];
  for (let x=-10;x<=10;x++) for (let z=-10;z<=10;z++) {
    const r = Math.hypot(x,z);
    if (r>=3.2 && r<=9.6) gritPositions.push([x*.019,z*.019]);
  }
  const gritRadius = .008;
  const grit = new THREE.InstancedMesh(new THREE.OctahedronGeometry(gritRadius),paint.light,gritPositions.length);
  grit.name = 'Conditioner grit contact face';
  const pose = new THREE.Matrix4();
  for (const [i,[x,z]] of gritPositions.entries()) grit.setMatrixAt(i,pose.makeTranslation(x,0,z));
  face.add(grit);
  const workY = face.position.y-gritRadius;
  const cup = group(root,'Conditioner rinse cup',
    pivot.position.x+reach*cos(park),padY-.125,pivot.position.z-reach*sin(park));
  disc(cup,'frame',0,-.06,0,.59,.13);
  curvedWall(cup,'steel',0,.10,0,.264,.22);
  disc(cup,'dark',0,.002,0,.51,.018);
  disc(cup,'water',0,.028,0,.094,.058);
  disc(cup,'steel',0,.064,0,.054,.018);
  pipe(cup,'waste',.034,[[.19,.006,.04],[.28,-.09,.07],[.28,-.24,.15],[.38,-.27,.15]]);
  const spray = jets(group(cup,'Dresser cup spray'),6,'water');
  const freeY = .02;
  const contactY = padY-pivot.position.y-sweep.position.y-hinge.position.y-workY;
  return {
    sweep,disk,actuator,
    run(phase,active) {
      const crossing = smoothstep(phase,.03,.19)-smoothstep(phase,.73,.86);
      const press = smoothstep(phase,.19,.32)-smoothstep(phase,.64,.73);
      const travel = smoothstep(phase,.32,.45)-smoothstep(phase,.51,.64);
      const washing = smoothstep(phase,.86,.90)-smoothstep(phase,.97,1);
      sweep.rotation.y = lerp(park,edge,crossing)+(inward-edge)*travel;
      lift.position.y = lerp(freeY,contactY,Math.max(press,washing));
      shaft.scale.y = .029-lift.position.y;
      shaft.position.y = shaft.scale.y/2-.014;
      tilt.rotation.z = .041*sin(PI*smoothstep(phase,.19,.32))*(1-press);
      rotor.rotation.y = TAU*(2.6*smoothstep(phase,.17,.73)+.55*smoothstep(phase,.88,.98));
      spray(phase,active && washing>.96,V(0,.075,0),V(.12,padY-cup.position.y,0));
    },
  };
}

function cmpSlurry(root,platen,padY) {
  const arm = group(root,'CMP distributed slurry arm',.52,padY+.44,.52);
  box(arm,'frame',.14,-.40,.13,.33,.78,.35);
  disc(arm,'steel',.02,-.08,0,.212,.18);
  box(arm,'steel',-.58,.028,0,1.32,.085,.30);
  box(arm,'dark',-.78,.075,-.113,.93,.035,.052);
  const paths = [-.16,.14].map((side,index)=>{
    const supply = index ? 'waste' : 'amber';
    const stations = index ? [-.49,-.875,-1.25] : [-.40,-.75,-1.185];
    const last = stations.at(-1);
    pipe(arm,supply,.025,[[.19,-.37,.17],[.21,-.08,.14],[.10,-.039,side],[last,-.039,side]]);
    const manifold = group(arm,index ? 'Rinse manifold' : 'Slurry manifold',0,0,side);
    box(manifold,'gasket',-.672,-.048,0,1.11,.066,.082);
    return stations.map(x=>{
      disc(manifold,'light',x,-.091,0,.065,.076);
      const nozzle = group(manifold,'Radial fluid nozzle',x,-.124,0);
      nozzle.rotation.z = x===last ? -.40 : 0;
      disc(nozzle,supply,0,-.028,0,.041,.060);
      const a=V(x+.058*sin(nozzle.rotation.z),-.124-.058*cos(nozzle.rotation.z),side);
      const bottom = -.44+.012;
      const b=V(a.x+Math.tan(nozzle.rotation.z)*(a.y-bottom),bottom,side);
      const drops = Array.from({length:5},()=>{
        const drop = sphere(arm,'gold',0,0,0,.031);
        drop.name = index ? 'CMP rinse drop' : 'CMP slurry drop';
        drop.userData.moving = true;
        return drop;
      });
      return {a,b,drops};
    });
  });
  const slurryInlet = disc(arm,'gold',.10,.11,-.11,.102,.06);
  const rinseInlet = disc(arm,'water',.10,.11,.11,.102,.06);
  return {arm,run(phase,active) {
    const coat = active && phase>.09 && phase<.55;
    const rinsing = active && phase>.64 && phase<.94;
    slurryInlet.material = coat ? paint.gold : paint.gasket;
    rinseInlet.material = rinsing ? paint.water : paint.gasket;
    for (const [index,line] of paths.entries()) for (const {a,b,drops} of line) {
      for (const [i,drop] of drops.entries()) {
        drop.visible = index ? rinsing : coat || rinsing;
        drop.position.copy(a).lerp(b,(phase*7+i/drops.length)%1);
        drop.material = rinsing ? paint.water : paint.gold;
      }
    }
    if (active) platen.rotation.y = -TAU*1.5*smoothstep(phase,.06,.98);
  }};
}

function cmpRetainingRing(head, bottom) {
  const carrier = group(head,'CMP retaining ring');
  const wear = group(carrier,'CMP removable polymer ring',0,bottom,0);
  const inner = .521;
  const outer = .626;
  const count = 12;
  const pitch = TAU/count;
  const half = .021;
  const wall = .021;
  const crown = .043;
  const polymer = paint.enamel;
  const translucent = polymer.clone();
  translucent.transparent = true;
  translucent.depthWrite = false;
  translucent.opacity = .43;
  const slotParts = [];
  function annulus(radius, aperture) {
    const profile = new THREE.Shape().absarc(0,0,radius,0,TAU);
    profile.holes.push(new THREE.Path().absarc(0,0,aperture,0,TAU,true));
    return profile;
  }
  function layer(parent, name, shape, color, y, height) {
    const object = part(parent,new THREE.ExtrudeGeometry(shape,{
      depth:height,bevelEnabled:false,curveSegments:24,
    }),color,0,y,0);
    object.rotation.x = -PI/2;
    object.name = name;
    return object;
  }
  const metal = group(carrier,'CMP steel ring backer',0,bottom,0);
  const metals = annulus(.641,inner);
  const bolts = group(metal,'CMP retaining ring fasteners');
  for (let i=0;i<count;i++) {
    const angle = (i+.5)*pitch;
    const x = .585*cos(angle), z = .585*sin(angle);
    metals.holes.push(new THREE.Path().absarc(x,-z,.013,0,TAU,true));
    disc(bolts,'steel',x,.130,z,.019,.078);
    disc(bolts,'steel',x,.163,z,.033,.014);
    box(bolts,'black',x,.171,z,.014,.004,.007);
  }
  const backer = layer(metal,'CMP steel backer with mounting bores',metals,'steel',.104,.051);
  const bond = layer(wear,'CMP bonded ring interface',annulus(.637,inner),'gasket',.098,.006);
  const roof = layer(wear,'CMP continuous polymer band',annulus(.637,inner),'enamel',crown,.055);
  slotParts.push(roof,bond);
  const paleBacking = backer.material.clone();
  paleBacking.transparent = true;
  paleBacking.depthWrite = false;
  paleBacking.opacity = .37;

  function slotPoint(index, offset, radius, height) {
    const angle = index*pitch;
    const radial = V(cos(angle),0,sin(angle));
    const tangent = V(-sin(angle),0,cos(angle));
    const slope = Math.SQRT1_2;
    const direction = radial.clone().multiplyScalar(-slope).addScaledVector(tangent,slope);
    const normal = radial.clone().add(tangent).multiplyScalar(slope);
    const start = radial.multiplyScalar(outer).addScaledVector(normal,offset);
    const projection = start.dot(direction);
    const distance = -projection-Math.sqrt(projection**2+radius**2-start.lengthSq());
    return start.addScaledVector(direction,distance).setY(height);
  }
  function circleEdge(shape,radius,from,to,forward) {
    const start = Math.atan2(from.z,from.x);
    const end = Math.atan2(to.z,to.x);
    const sweep = forward ? (end-start+TAU)%TAU : -((start-end+TAU)%TAU);
    for (let i=1;i<=9;i++) {
      const angle = start+sweep*i/9;
      shape.lineTo(radius*cos(angle),-radius*sin(angle));
    }
  }
  const vertices = [];
  function quad(a,b,c,d) {
    vertices.push(...a,...b,...c,...a,...c,...d);
  }
  const slots = [];
  for (let i=0;i<count;i++) {
    const a = slotPoint(i,half,outer,0);
    const b = slotPoint(i+1,-half,outer,0);
    const c = slotPoint(i+1,-half,inner,0);
    const d = slotPoint(i,half,inner,0);
    const land = new THREE.Shape().moveTo(a.x,-a.z);
    circleEdge(land,outer,a,b,true);
    land.lineTo(c.x,-c.z);
    circleEdge(land,inner,c,d,false);
    land.closePath();
    slotParts.push(layer(wear,'CMP ring contact land',land,'enamel',0,crown));
    for (let step=0;step<12;step++) {
      const u = -half*cos(PI*step/12), v = -half*cos(PI*(step+1)/12);
      const rising = offset => wall+Math.sqrt(Math.max(0,half**2-offset**2));
      const at = (offset,radius)=>slotPoint(i,offset,radius,rising(offset));
      const [insideA,outsideA,insideB,outsideB] = [
        at(u,inner),at(u,outer),at(v,inner),at(v,outer),
      ];
      quad(insideA,outsideA,outsideB,insideB);
      for (const [start,end] of [[insideA,insideB],[outsideB,outsideA]]) {
        quad(start,end,end.clone().setY(crown),start.clone().setY(crown));
      }
    }
    const from = slotPoint(i,0,.684,.012);
    const to = slotPoint(i,0,.517,.012);
    const dots = [0,1,2].map(()=>{
      const dot = sphere(carrier,'gold',0,0,0,.020);
      dot.name = 'CMP slurry through ring groove';
      dot.userData.moving = true;
      return dot;
    });
    slots.push({dots,from,to});
  }
  const rounded = new THREE.BufferGeometry();
  rounded.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  rounded.computeVertexNormals();
  const tunnel = part(wear,rounded,'enamel',0,0,0);
  tunnel.name = 'CMP arched slurry groove ceilings';
  const opaqueTunnel = polymer.clone();
  opaqueTunnel.side = THREE.DoubleSide;
  const clearTunnel = translucent.clone();
  clearTunnel.side = THREE.DoubleSide;
  const slurry = new THREE.MeshBasicMaterial({color:0xffce63});
  for (const {dots} of slots) for(const dot of dots) dot.material = slurry;
  return {
    carrier,
    show(phase,flow,exploded) {
      const clear = smoothstep(exploded,0,.57);
      wear.position.set(.74*clear,bottom+.41*clear,1.13*clear);
      wear.rotation.x = -1.87*smoothstep(exploded,.60,.98);
      bolts.position.y = .18*exploded;
      backer.material = flow ? paleBacking : paint.steel;
      tunnel.material = flow ? clearTunnel : opaqueTunnel;
      for (const piece of slotParts) piece.material = flow ? translucent : piece===bond ? paint.gasket : polymer;
      slots.forEach(({dots,from,to},i)=>dots.forEach((dot,j)=>{
        dot.visible = flow;
        if (flow) {
          dot.position.copy(from).lerp(to,(phase*3.5+(i+j*4)/count)%1);
          dot.position.y += bottom;
        } else {
          dot.position.set(0,0,0);
        }
      }));
    },
  };
}

function polisherCover(shell, frame, top) {
  // Applied's Opta Quad press rendering shows the blue overhead cladding,
  // four docked carriers, vent column, and the paired service doors.
  shell.userData.inspectionDirection = [-.64,.22,1];
  const outer = group(shell, 'Opta Quad enclosure and overhead header');
  box(outer, 'light', 0, top + .045, 0, 6.84, .10, 3.54);
  box(outer, 'light', 0, top / 2 + .16, 1.684, 6.77, top - .28, .08);
  box(outer, 'header', .26, top - .11, 1.76, 6.24, .36, .096);
  box(outer, 'light', 0, top - .66, 1.75, 6.76, .74, .092);
  box(outer, 'light', 0, 1.77, 1.75, 6.76, .42, .092);
  box(outer, 'light', 0, .61, 1.69, 6.77, .63, .10);
  for (const x of [-1.65,1.65]) box(outer,'enamel',x,top-.63,1.802,3.19,.40,.017);
  box(outer, 'light', 3.38, top / 2 + .16, 0, .09, top - .28, 3.54);
  box(outer, 'light', 0, top / 2 + .16, -1.73, 6.73, top - .28, .09);
  box(frame, 'steel', 0, .44, -1.65, 6.64, .16, .15);
  const dock = group(shell, 'Opta Quad front wafer-carrier docks');
  for (const [index, x] of [-2.46,-.82,.82,2.46].entries()) {
    wetLoadPort(dock, index + 1, x, 1.76, true);
  }
  const panels = group(shell, 'Opta Quad paired maintenance panels');
  box(panels, 'gasket', -3.36, top / 2 + .16, 0, .08, top - .28, 3.55);
  box(panels, 'header', -3.405, top - .28, -.37, .065, .64, 2.82);
  box(panels, 'light', -3.42, top / 2 + .16, 1.41, .112, top - .28, .70);
  for (let rung = 0; rung < 9; rung++) {
    box(panels, 'steel', -3.484, top - .14 - .081*rung, 1.42, .028, .019, .49);
  }
  for (const [center, width] of [[-1.32,.78],[-.46,.88],[.52,1.04]]) {
    for (const [y, height] of [[.68,.64],[1.61,1.02]]) {
      const door = group(panels,'Hinged Opta service door',-3.42,y,center);
      box(door,'light',0,0,0,.081,height,width-.036);
      for (const yy of [-.32,.32].map(fraction=>fraction*height)) {
        box(door,'steel',-.05,yy,-width/2+.055,.029,.068,.042);
      }
      const handle = width/2-.141;
      pipe(door,'black',.032,[[-.046,-.16,handle],[-.126,-.16,handle],
        [-.126,.16,handle],[-.046,.16,handle]]);
      disc(door,'gasket',-.047,height/2-.102,handle,.047,.019,'x');
    }
  }
  const vent = group(shell, 'Opta Quad vent housing and inspection cap', -3.03, top, 1.34);
  box(vent, 'gasket', 0, .15, 0, .52, .33, .53);
  for (let rung = 0; rung < 5; rung++) {
    box(vent, 'black', -.27, .052 + .043*rung, 0, .025, .011, .37);
  }
  for (const z of [-.67,-1.30]) {
    for (const x of [-2.84,-2.48]) disc(outer,'steel',x,top+.139,z,.04,.19);
    disc(outer,'steel',-2.66,top+.216,z,.47,.044);
  }
  const status = group(shell,'Opta Quad end status column',3.30,top-.58,1.844);
  disc(status,'steel',0,-.38,0,.11,.23);
  disc(status,'stop',0,-.259,0,.105,.12);
  disc(status,'light',0,-.017,0,.105,.37);
  disc(status,'gasket',0,.180,0,.114,.041);
}

function cmpOpticalWindow(basin,pad,platenMount,padTop) {
  const radius = .622;
  const opening = .067;
  const band = [.552,.694];
  function plate(parent,color,outer,inner,y,height,name) {
    const face = new THREE.Shape().absarc(0,0,outer,0,TAU);
    if (inner) face.holes.push(new THREE.Path().absarc(0,0,inner,0,TAU,true));
    face.holes.push(new THREE.Path().absarc(radius,0,opening,0,TAU,true));
    const mesh = part(parent,new THREE.ExtrudeGeometry(face,{
      depth:height,bevelEnabled:false,curveSegments:32,
    }),color,0,y,0);
    mesh.name = name;
    mesh.rotation.x = -PI/2;
    return mesh;
  }
  const backing = plate(platenMount,'steel',1.41,0,-.085,.190,'CMP platen with optical bore');
  backing.rotation.order = 'YXZ';
  const insertBand = plate(pad,'pad',band[1],band[0],.0945,padTop-.0945,'CMP pad band with optical bore');
  const window = disc(pad,'water',radius,(padTop+.0945)/2,0,2*opening,padTop-.0945);
  window.name = 'CMP rotating flush optical window';
  window.material = paint.water.clone();
  window.material.transparent = true;
  window.material.opacity = .54;
  window.material.depthWrite = false;
  const indicator = box(pad,'gold',radius,.209,.092,.08,.018,.025);
  indicator.name = 'Optical window timing fiducial';
  const sensor = group(basin,'Stationary CMP source and detector',radius,-.119,0);
  box(sensor,'frame',.135,-.018,0,.48,.056,.215);
  box(sensor,'gasket',0,.026,0,.143,.064,.142);
  const splitter = box(sensor,'light',0,.037,0,.068,.058,.066);
  splitter.rotation.z = PI/4;
  box(sensor,'teal',.206,.028,0,.119,.065,.10);
  box(sensor,'frame',0,.012,.126,.110,.068,.092);
  for (const x of [.036,.104,.18]) disc(sensor,'steel',x,.028,0,.05,.048,'x');
  pipe(sensor,'gold',.014,[[.25,.021,0],[.34,.021,0],[.37,-.02,.20],[.41,-.04,.27]]);
  const ray = group(sensor,'CMP gated incidence and reflectance');
  const incoming = disc(ray,'gold',-.01,.181,0,.018,.278);
  const reflected = disc(ray,'water',.01,.181,0,.017,.278);
  const branch = disc(ray,'water',.001,.041,.073,.016,.121,'z');
  const spot = disc(ray,'gold',0,.319,0,.064,.008);
  for (const mesh of [incoming,reflected,branch,spot]) {
    mesh.material = new THREE.MeshBasicMaterial({color:mesh.material.color});
  }
  return {backing,band,insertBand,animate(active,selected,contact) {
    sensor.visible = selected;
    // The disk only admits the stationary beam while its bore is aligned.
    const separation = 2*radius*Math.abs(sin(pad.rotation.y/2));
    ray.visible = active && contact && separation < opening*.63;
  }};
}

function buildPolisher() {
  const rig = mechanicalRig('CP-10 CMP and brush clean', 3.15, polisherCover);
  const { root } = rig;
  const basin = group(root, 'Platen and spindle frame', -.93, .97, .02);
  box(basin, 'frame', 0, -.41, 0, 3.51, .54, 2.98);
  hardware(basin, 0, -.13, 0, 3.24, 2.76);
  motor(basin, -.26, .42, .43);
  const platenMount = group(basin, 'Platen bearing cartridge');
  fastenerRing(platenMount, 'gold', .129, 1.32, 14);
  const platen = group(platenMount, 'Grooved polishing pad');
  const padTop = .1995;
  const optics = cmpOpticalWindow(basin,platen,platenMount,padTop);
  function groovedPad(inner,outer,radii) {
    const profile = [V(inner,.0945,0),V(outer,.0945,0),V(outer,padTop,0)];
    for (const r of radii) profile.push(V(r+.012,padTop,0),V(r+.010,padTop-.013,0),
      V(r-.010,padTop-.013,0),V(r-.012,padTop,0));
    profile.push(V(inner,padTop,0),V(inner,.0945,0));
    return part(platen,new THREE.LatheGeometry(profile,64),'pad',0,0,0);
  }
  const pad = groovedPad(0,optics.band[0],[.53,.37,.21]);
  pad.name = 'CMP pad contact surface';
  const outerPad = groovedPad(optics.band[1],1.255,[1.20,1.06,.89,.71]);
  const padY = basin.position.y + padTop;
  for (let index = 0; index < 12; index++) {
    const angle = index * TAU / 12;
    const mark = box(platen, index === 0 ? 'gold' : 'groove', cos(angle) * 1.225, .211, sin(angle) * 1.225, .047, .018, .034);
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
  disc(headLift, 'steel', 0, .06, 0, .27, .55);
  const head = group(headLift, 'Rotating pressure zones');
  // The open sector reveals the membrane walls and independent pockets.
  const section = (parent, color, profile, start = PI / 2, sweep = PI) => {
    const segments = Math.max(3, Math.ceil(30 * sweep / PI));
    const geometry = new THREE.LatheGeometry(profile.map(([r,y]) => new THREE.Vector2(r,y)), segments, start, sweep);
    const material = paint[color].clone();
    material.side = THREE.DoubleSide;
    const surface = new THREE.Mesh(geometry, material);
    parent.add(surface);
    return surface;
  };
  disc(head,'steel',0,-.135,0,.85,.09);
  section(head,'copper',[[.10,-.178],[.59,-.178],[.595,-.325],[.51,-.325],[.10,-.235],[.10,-.178]]);
  const backing = group(head, 'Substrate backing membrane');
  disc(backing,'violet',0,-.474,0,1.036,.032);
  const zones = [[.025,.167,'amber'],[.188,.333,'teal'],[.354,.509,'gold']].map(([inner,outer,color],i) => {
    const pocket = group(backing,'CMP pressure chamber',0,-.457,0);
    const volume = section(pocket,color,[[inner,0],[inner,.105],[outer,.105],[outer,0],[inner,0]],.55*PI,.90*PI);
    volume.material.transparent = true;
    volume.material.depthWrite = false;
    volume.material.opacity = .38;
    section(backing,'violet',[[outer,-.468],[outer-.013,-.38],[outer+.006,-.351],[outer+.017,-.355],[outer+.009,-.468]],.51*PI,.98*PI);
    const feedRadius = (inner + outer) / 2;
    disc(head,color,0,-.319, -feedRadius,.045,.15);
    pipe(head,color,.017,[[.14+.08*i,-.117,-.13],[.14+.08*i,-.19,-.26],[0,-.25,-feedRadius],[0,-.335,-feedRadius]]);
    return {pocket,volume};
  });
  const ringBottom = -.497;
  const ringDetail = cmpRetainingRing(head,ringBottom);
  const retainingRing = ringDetail.carrier;
  const waferBottom = -.5195;
  const sample = disc(backing, 'wafer', 0, -.505, 0, 1.03, .029);
  sample.name = 'CMP face-down wafer';
  const profile = group(root,'CMP film profile station',-.89,.85,1.64);
  box(profile,'frame',0,-.12,0,1.57,.22,.32);
  box(profile,'steel',0,-.017,0,1.61,.034,.36);
  const initial = [.0080,.0097,.0075,.0089,.0064];
  const finished = [.0022,.0023,.0021,.0022,.0024];
  const filmZones = [[0,0],[.33,0],[0,.33],[-.33,0],[0,-.33]].map(([x,z],index)=>{
    const layer = disc(sample,'teal',x,-.5,z,.22,.20);
    layer.name = `CMP process film zone ${index+1}`;
    layer.userData.moving = true;
    const before = box(profile,'light',-.61+.30*index,0,-.091,.119,initial[index]*32,.094);
    before.name = `CMP before profile reference ${index+1}`;
    before.position.y = before.scale.y/2;
    before.userData.moving = true;
    const height = box(profile,'teal',-.61+.30*index,0,.074,.119,.21,.094);
    height.userData.moving = true;
    return { layer, height };
  });
  function updateFilm(progress,show) {
    profile.visible = show;
    for (const [index,{layer,height}] of filmZones.entries()) {
      const before = initial[index]+(layer.userData.baselineDrift??0);
      const after = finished[index]+(layer.userData.polishDrift??0);
      const thickness = Math.max(.0001,lerp(before,after,progress));
      layer.scale.y = thickness/sample.scale.y;
      layer.position.y = -.50-layer.scale.y*.5;
      height.scale.y = 32*thickness;
      height.position.y = height.scale.y/2;
    }
  }
  let inspectingHead = false;
  fastenerRing(head, 'steel', -.107, .45, 8);
  box(head, 'amber', .48, -.26, .21, .13, .13, .10);
  pipe(bridge, 'amber', .033, [[-.10, .28, -.2], [-.1, .28, .85], [.46, .21, .85]]);
  function runHead(phase, active, platenUntil=.81) {
    bridge.rotation.y = 0;
    const stroke = bridge.position.y - .34 + waferBottom - padY;
    const approach = smoothstep(phase,.07,.36) - smoothstep(phase,.81,.99);
    headLift.position.y = -.34 - stroke * approach;
    const preload = smoothstep(phase,.07,.27) - smoothstep(phase,.83,.98);
    if (active) {
      retainingRing.position.y = Math.max(-.074 * preload,padY - bridge.position.y - headLift.position.y - ringBottom);
    }
    const turn = smoothstep(phase,.36,.81);
    head.rotation.y = TAU * 2 * turn;
    for (const [i,{pocket,volume}] of zones.entries()) {
      const pressure = smoothstep(phase,.28+i*.015,.40+i*.02) - smoothstep(phase,.79,.91);
      pocket.scale.y = .74 + .26 * pressure;
      volume.material.opacity = .25 + .36 * pressure;
    }
    updateFilm(smoothstep(phase,.40,.79),active);
    if (active) platen.rotation.y = -TAU * 1.5 * smoothstep(phase,.36,platenUntil);
  }
  const headAssembly = rig.add(
    '载头与下压机构', '限位环先压住抛光垫，随后三个背压区通过同一张柔性膜压住晶圆。贴合后，载头和抛光盘各自旋转。',
    [-.62, 1.39, .20], (phase,active,selected) => {
      inspectingHead = selected;
      backing.add(sample);
      sample.position.set(0,-.505,0);
      runHead(phase,active);
    }, V(.34,.76,3.82),
  );
  headAssembly(head, .28, .52, .38);
  headAssembly(backing, 0, -.31, .39);
  headAssembly(retainingRing, -.20, -.11, .17);

  const conditioner = cmpConditioner(root,padY);
  const conditionerAssembly = rig.add(
    '金刚石修整盘与冲洗杯', '球面支承承受下压力，传扭销带动修整盘转动。磨粒贴垫扫掠后抬起，再回杯冲洗。',
    [-1.44,1.29,.94], (phase,active,selected,exploded) => {
      if (selected) bridge.rotation.y = 1.18;
      conditioner.disk.rotation.x = -1.32*exploded;
      conditioner.run(phase,active);
      if (active) platen.rotation.y = -TAU*1.5*smoothstep(phase,.11,.75);
    }, V(.66,.76,3.16),
  );
  conditionerAssembly(conditioner.sweep,-.16,.48,.19);
  conditionerAssembly(conditioner.disk,0,-.28,.13);
  conditionerAssembly(conditioner.actuator,.21,.14,0);

  const scrub = group(root, 'Separate brush scrub bay', 2.19, 1.11, .33);
  box(scrub, 'frame', 0, -.48, 0, 1.84, .47, 2.34);
  box(scrub, 'steel', 0, -.218, 0, 1.71, .054, 2.20);
  for (const x of [-.84,.84]) box(scrub,'steel',x,-.090,0,.10,.245,2.20);
  box(scrub,'steel',0,-.124,-1.05,1.68,.183,.10);
  for (const x of [-.58, .58]) box(scrub, 'gasket', x, .17, 0, .14, .13, 1.91);
  for (const x of [-.65,.65]) {
    for (const z of [-.322,.055]) disc(scrub,'steel',x,.39,z,.043,.75);
  }
  const top = brushRoller(scrub,.65,'Upper PVA brush');
  const bottom = brushRoller(scrub,.025,'Lower PVA brush');
  const washWafer = group(scrub, 'Post-polish wafer', 0, .29, .65);
  const handoff = group(root,'CMP polish-to-brush fork');
  for (const x of [-.33,.33]) box(handoff,'steel',x,0,0,.105,.024,.65);
  box(handoff,'frame',0,-.054,.36,.84,.09,.15);
  const washGuide = box(root,'steel',.77,1.18,1.44,3.42,.075,.13);
  const pickup = V(0,0,0);
  const brushSeat = V(0,0,0);
  const waferRadius = .515;
  const edgeDrives = group(scrub,'Brush bay edge drive assembly');
  const edgeRollers = [PI*.29,PI*.71,PI*1.5].map((angle,index) => {
    const radius = waferRadius+.099;
    const wheel = group(edgeDrives,'Brush bay edge drive',radius*cos(angle),.29,-.14+radius*sin(angle));
    disc(wheel,'gasket',0,0,0,.197,.065);
    disc(wheel,'steel',0,-.055,0,.22,.033);
    disc(wheel,'steel',0,.054,0,.21,.027);
    disc(wheel,'gold',.056,.078,0,.039,.015);
    disc(wheel,'frame',0,-.079,0,.069,.16);
    const travel = index < 2 ? Math.sign(wheel.position.x)*.255 : 0;
    const seat = travel ? brushEdgeClamp(edgeDrives,wheel.position.x,wheel.position.z,travel) : null;
    return {wheel,x:wheel.position.x,travel,seat};
  });
  pipe(scrub, 'water', .038, [[-.63, .02, -.78], [-.63, .58, -.78], [.63, .58, -.78]]);
  for (const x of [-.42, 0, .42]) {
    disc(scrub, 'steel', x, .51, -.78, .10, .12);
    disc(scrub, 'water', x, .435, -.78, .065, .03);
  }
  const washAssembly = rig.add(
    '双面刷洗与边轮', '旋转接头向刷辊空心轴供液。气缸推动两个滑座夹住晶圆，上下刷辊贴合后，边轮驱动转动。',
    [1.95,1.43,.38], (phase,active) => {
      const load = smoothstep(phase,.20,.28)-smoothstep(phase,.82,.99);
      const clamp = smoothstep(phase,.31,.42)-smoothstep(phase,.71,.81);
      const spin = smoothstep(phase,.42,.70);
      top.holder.position.y = lerp(.65,.4795,clamp);
      bottom.holder.position.y = lerp(.025,.1005,clamp);
      top.roller.rotation.x = TAU*3*spin;
      bottom.roller.rotation.x = -TAU*3*spin;
      washWafer.position.z = lerp(.65,-.14,load);
      washWafer.rotation.y = TAU*spin;
      const engage = smoothstep(phase,.286,.39)-smoothstep(phase,.72,.82);
      for (const {wheel,x,travel,seat} of edgeRollers) {
        wheel.position.x = x+travel*(1-engage);
        wheel.rotation.y = -TAU*spin*waferRadius/.099;
        seat?.(wheel.position.x);
      }
      for (const brush of [top,bottom]) {
        brush.tracer.visible = active && clamp > .98;
        brush.tracer.position.x = -.89+1.54*((phase*5)%1);
      }
      handoff.visible = active && phase<.285;
      handoff.position.set(0,0,0);
      if (!active) return;
      updateFilm(1,false);
      root.worldToLocal(sample.getWorldPosition(pickup));
      root.worldToLocal(scrub.localToWorld(brushSeat.set(0,.29,.65)));
      const travel = smoothstep(phase,.064,.172);
      handoff.position.set(lerp(pickup.x,brushSeat.x,travel),
        lerp(pickup.y,brushSeat.y,smoothstep(phase,.16,.20))-.0265-.07*(1-smoothstep(phase,0,.024)),
        lerp(pickup.z,brushSeat.z,smoothstep(phase,.025,.08))+.29*smoothstep(phase,.201,.268));
      if (phase>=.20) {
        washWafer.add(sample);
        sample.position.set(0,0,0);
      } else if (phase>=.024) {
        handoff.add(sample);
        sample.position.set(0,.0265,0);
      }
    }, V(-.35,1.48,4.68),
  );
  washAssembly(top.roller,.20,.39,.27);
  washAssembly(bottom.roller,-.18,-.09,.36);
  const slurry = cmpSlurry(root,platen,padY);
  const slurryAssembly = rig.add(
    '分段供浆与冲洗', '多只喷嘴覆盖抛光垫的不同半径，末端斜喷补到内圈。换水后，第二路冲垫，同时冲洗供浆通道。',
    [-.22,1.39,.43],(phase,active,selected)=>{
      if (selected) bridge.rotation.y = 1.18;
      slurry.run(phase,active);
    },V(.40,1.84,3.45),
  );
  slurryAssembly(slurry.arm,.18,.44,.29);
  rig.add(
    '限位环与导浆槽','磨耗环移出后翻转，可见底部十二道斜槽。限位环贴垫时，浆料从槽口进入晶圆边缘。',
    [-.18,1.73,.46],(phase,active,selected,exploded)=>{
      slurry.arm.rotation.y = selected || inspectingHead ? -1.12 : 0;
      if (selected) runHead(phase,active);
      ringDetail.show(phase,active && phase>=.36 && phase<=.81,exploded);
    },V(.74,.84,4.10),
  );
  const waferOpaque = sample.material;
  const waferSection = waferOpaque.clone();
  waferSection.transparent = true;
  waferSection.opacity = .51;
  waferSection.depthWrite = false;
  const sectionMaterials = [optics.backing,pad,outerPad,optics.insertBand].map(part=>{
    const solid = part.material;
    const section = solid.clone();
    section.transparent = true;
    section.opacity = .30;
    section.depthWrite = false;
    return {part,solid,section};
  });
  rig.add('抛光窗与在位量测','透光窗随抛光盘转动。晶圆贴垫且窗口经过固定光头时，入射光与回光穿过同一窗口。',
    [-.44,1.11,.15],(phase,active,selected,exploded)=>{
      sample.material = selected ? waferSection : waferOpaque;
      for (const {part,solid,section} of sectionMaterials) part.material = selected ? section : solid;
      washGuide.visible = scrub.visible = !selected;
      if (selected) {
        slurry.arm.rotation.y = -1.12;
        runHead(phase,active,.816);
        platen.position.y = .24*exploded;
        profile.visible = false;
      }
      optics.animate(active,selected,phase>=.36 && phase<=.81);
    },V(1.33,1.35,3.15),
  );
  return rig.result(()=>{ optics.backing.rotation.y = platen.rotation.y; });
}

export function buildCutaway(id) {
  switch (id) {
    case 'WC-07': return buildCleaner();
    case 'CT-08': return buildTrack();
    case 'CP-10': return buildPolisher();
    default: throw new Error('Unknown wet process station: ' + id);
  }
}
