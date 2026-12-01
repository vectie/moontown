import * as THREE from 'three';

const SERIAL = 'OHT-ST01-0027';
const DURATION = 48;
const STAGES = [
  {name:'装配', start:0, x:-17, detail:'装配 Agent 将驱动轮组、控制器和升降组件装到同一台天车上。'},
  {name:'测试', start:9, x:-8, detail:'检测 Agent 在短轨台复核空载行走、暂停和位置回读。'},
  {name:'运输', start:18, x:1, detail:'物流 Agent 用防震载具把整机从测试台运至试验轨道的安装口。'},
  {name:'安装', start:27, x:10, detail:'安装 Agent 将天车升上轨道，检查轮轨接触和限位。'},
  {name:'首次接盒', start:36, x:19.5, detail:'试验口送出第一只晶圆盒。天车下降抓具、提起盒子并驶离装载口。'},
];

const geometry = {
  box:new THREE.BoxGeometry(),
  cylinder:new THREE.CylinderGeometry(.5,.5,1,18),
  head:new THREE.SphereGeometry(.5,14,10),
  shadow:new THREE.CircleGeometry(.5,24),
};
const paint = Object.fromEntries(Object.entries({
  foundation:0x98a89f, floor:0xdadfda, aisle:0xc2d8ca, wall:0xe8e8dc, column:0xb8c8c1,
  bench:0x62878c, shell:0xf0e9d5, rail:0x536d74, steel:0x7a949b, dark:0x324c55,
  teal:0x579e97, glass:0xa3c7ca, amber:0xe1a74c, orange:0xc66f49, rubber:0x3b484a,
  crate:0xd4b280, stripe:0xf4e0ab, foam:0x758583, navy:0x40636d,
  lawn:0xb2c78d, leaf:0x799f6c, bark:0x82725c, green:0x75e6a7, red:0xdb845e,
}).map(([name,color])=>[name,new THREE.MeshStandardMaterial({color,roughness:.82})]));
paint.green.emissive.setHex(0x29785c);
paint.red.emissive.setHex(0x5f3222);
paint.shadow = new THREE.MeshBasicMaterial({color:0x3d6361,transparent:true,opacity:.15,depthWrite:false});
paint.skin = new THREE.MeshStandardMaterial({color:0xd7a484,roughness:.95});

function group(parent,name,x=0,y=0,z=0) {
  const node = new THREE.Group();
  node.name=name;
  node.position.set(x,y,z);
  parent.add(node);
  return node;
}

function part(parent, shape, material, x, y, z, w, h, d) {
  const mesh = new THREE.Mesh(geometry[shape],typeof material==='string' ? paint[material] : material);
  mesh.position.set(x,y,z);
  mesh.scale.set(w,h,d);
  parent.add(mesh);
  return mesh;
}

function box(parent, material, x, y, z, w, h, d) {
  return part(parent,'box',material,x,y,z,w,h,d);
}

function disc(parent, material, x, y, z, diameter, height) {
  return part(parent,'cylinder',material,x,y,z,diameter,height,diameter);
}

function shadow(parent,x,z,w,d) {
  const mesh = part(parent,'shadow','shadow',x,.014,z,w,d,1);
  mesh.rotation.x=-Math.PI/2;
}

function batchArchitecture(source, destination) {
  const batches = new Map();
  source.updateMatrixWorld(true);
  source.traverse(mesh=>{
    if (!mesh.isMesh) return;
    const key=mesh.geometry.id+':'+mesh.material.id;
    if (!batches.has(key)) batches.set(key,[]);
    batches.get(key).push(mesh);
  });
  for (const meshes of batches.values()) {
    const [first]=meshes;
    const instances=new THREE.InstancedMesh(first.geometry,first.material,meshes.length);
    meshes.forEach((mesh,index)=>instances.setMatrixAt(index,mesh.matrixWorld));
    instances.computeBoundingSphere();
    destination.add(instances);
  }
}

function makeHall(parent) {
  box(parent,'foundation',0,-.38,0,53,.62,19);
  box(parent,'floor',0,-.08,0,52,.16,18);
  box(parent,'aisle',0,.012,5.0,51.5,.024,3.7);
  box(parent,'lawn',0,-.05,8.52,52,.12,1);
  for (const z of [3.05,6.95]) {
    box(parent,'stripe',0,.025,z,51.5,.014,.09);
  }
  box(parent,'wall',0,2.18,-8.55,51.8,4.36,.24);
  box(parent,'column',0,4.38,-8.55,51.9,.26,.4);
  box(parent,'column',0,.36,-8.39,51.6,.68,.12);
  box(parent,'steel',0,3.3,-8.36,51.6,.11,.09);
  box(parent,'column',0,4.75,-6.12,52,.28,.21);
  for (let x=-25.5;x<=25.5;x+=8.5) {
    box(parent,'column',x,2.17,-8.31,.29,4.34,.42);
    box(parent,'column',x,2.35,-6.13,.23,4.7,.24);
    box(parent,'column',x,4.75,-5.19,.19,.23,1.96);
    box(parent,'shell',x+.65,4.59,-5,1.35,.08,.21);
    box(parent,'steel',x+.65,4.67,-5,1.45,.08,.28);
    if (x>=25) continue;
    for (const offset of [1.55,3.45,5.35,7.25]) {
      box(parent,'glass',x+offset,2.27,-8.37,1.6,1.5,.1);
      box(parent,'shell',x+offset,2.4,-8.30,.05,1.45,.04);
    }
  }
  for (const x of [-22,-13,-4.5,5.5,14.5,24.6]) {
    box(parent,'stripe',x,.026,-.45,.08,.017,6.68);
    for (const dx of [-.45,0,.45]) {
      box(parent,'shell',x+dx,.036,5.95,.17,.02,1.12);
    }
  }
  for (const x of [-24,-13,-3,7,17,25]) {
    disc(parent,'bark',x,.33,8.6,.15,.65);
    part(parent,'head','leaf',x,.79,8.57,1.10,.8,.74);
    part(parent,'head','lawn',x+.36,.98,8.56,.6,.55,.56);
  }
  for (const x of [-19.4,-10.5,-1.4,7.7,17.0,23.8]) {
    box(parent,'navy',x,.26,2.75,.76,.18,.24);
    for (const dx of [-.3,.3]) box(parent,'rail',x+dx,.11,2.75,.075,.22,.075);
  }
}

function workbench(parent,x,z,w=2.6) {
  box(parent,'bench',x,.72,z,w,.14,1.16);
  box(parent,'glass',x,.65,z,w+.03,.03,1.18);
  for (const dx of [-1,1]) {
    box(parent,'rail',x+dx*w*.42,.34,z,.13,.69,.95);
  }
  shadow(parent,x,z,w+.32,1.5);
}

function controller(parent,x,z) {
  box(parent,'steel',x,.66,z,.72,1.32,.56);
  box(parent,'navy',x,.68,z+.29,.60,1.08,.04);
  box(parent,'glass',x,1.23,z+.29,.53,.26,.04);
  for (let index=0;index<3;index++) {
    box(parent,'amber',x-.16+index*.16,1,z+.323,.075,.06,.035);
  }
}

function trialRail(parent,from,to,z) {
  const midpoint=(from+to)/2;
  const span=to-from;
  for (const side of [-1,1]) {
    box(parent,'rail',midpoint,3.23,z+side*.45,span,.19,.17);
    box(parent,'steel',midpoint,3.33,z+side*.45,span,.065,.13);
    box(parent,'amber',midpoint,3.25,z+side*.546,span,.075,.026);
  }
  for (let x=from+.24;x<to;x+=1.55) box(parent,'steel',x,3.45,z,.17,.11,1.22);
  for (const x of [from+.2,to-.24]) {
    box(parent,'steel',x,1.75,z-.96,.23,3.5,.24);
    box(parent,'steel',x,3.47,z-.29,.21,.16,1.47);
    box(parent,'dark',x,.1,z-.96,.52,.2,.49);
    box(parent,'orange',x,3.24,z,.14,.23,1.09);
  }
}

function assembleSet(parent) {
  workbench(parent,-17,-2,3.55);
  workbench(parent,-18.5,-5.2,3.8);
  controller(parent,-19.55,-2.8);
  box(parent,'teal',-19.3,1.66,-6.25,3.64,1.75,.15);
  for (let i=0;i<5;i++) {
    box(parent,'bench',-20.67+.65*i,1.18,-6.1,.45,.16,.31);
    box(parent,'steel',-20.67+.65*i,1.6+(i%2)*.2,-6.07,.09,.43,.058);
    box(parent,'amber',-20.67+.65*i,1.8+(i%2)*.2,-6.07,.13,.11,.07);
  }
  for (let i=0;i<4;i++) {
    box(parent,i%2===0?'crate':'teal',-20.0+.64*i,.87,-5.13,.54,.24,.6);
  }
  for (const x of [-15.6,-14.8,-14,-13.2,-12.4,-11.6,-10.8,-10]) {
    box(parent,'bench',x,.71,-2,.06,.07,.68);
  }
  box(parent,'rail',-12.9,.6,-2,5.8,.12,.76);
  for (const x of [-15.4,-13.1,-10.5]) box(parent,'rail',x,.29,-2,.12,.59,.67);
}

function testSet(parent) {
  trialRail(parent,-10.7,-4.0,-2);
  for (const z of [-2.66,-1.34]) box(parent,'bench',-10,1.5,z,.14,3.0,.14);
  controller(parent,-8.1,-4.5);
  workbench(parent,-7.5,-5.7,2.7);
  box(parent,'dark',-7.15,1.12,-5.7,.75,.5,.09);
  box(parent,'glass',-7.15,1.15,-5.646,.64,.31,.025);
  box(parent,'bench',-6.52,.92,-5.72,.35,.19,.31);
  for (const x of [-9.7,-5.1]) {
    box(parent,'amber',x,.76,-3.35,.12,1.52,.12);
    box(parent,'rubber',x,.17,-3.35,.16,.18,.17);
  }
  box(parent,'amber',-7.4,1.38,-3.35,4.7,.075,.1);
}

function shippingSet(parent) {
  const x=-.25;
  box(parent,'aisle',x,.027,-2.0,10.7,.022,3.4);
  for (const side of [-1,1]) {
    box(parent,'stripe',x,.04,-2+side*1.58,10.75,.02,.07);
  }
  for (let i=0;i<5;i++) {
    const px=-2.4+i*1.08;
    box(parent,'crate',px,.33,-5.92,.92,.58,.81);
    box(parent,'foam',px,.62,-5.92,.97,.07,.86);
    for (const dx of [-.37,.37]) box(parent,'shell',px+dx,.31,-5.48,.07,.47,.03);
  }
  controller(parent,.8,-5.48);
}

function installationSet(parent) {
  trialRail(parent,10,23.0,-2);
  for (const dz of [-.62,.62]) {
    box(parent,'bench',10,1.65,-2+dz,.19,3.32,.22);
    box(parent,'steel',10.17,1.63,-2+dz,.09,3.25,.11);
  }
  box(parent,'dark',10,3.68,-2,.46,.3,1.7);
  for (const x of [8.0,8.28,8.56,8.84]) box(parent,'amber',x,.035,-.8,.14,.02,.44);
  controller(parent,11.65,-4.28);
  workbench(parent,13.1,-5.15,2.55);
  for (const x of [12.4,13.0,13.6]) box(parent,'orange',x,.89,-5.12,.33,.17,.51);
}

function receivingSet(parent) {
  box(parent,'bench',19.5,.28,-2,.98,.56,1.05);
  box(parent,'steel',19.5,.55,-2,1.22,.09,1.16);
  box(parent,'navy',19.5,.27,-1.46,.72,.28,.045);
  box(parent,'glass',19.5,.34,-1.427,.57,.11,.028);
  box(parent,'shell',19.5,.61,-2,.88,.07,.82);
  shadow(parent,19.5,-2,1.55,1.7);
  for (const x of [20.7,22.7]) {
    box(parent,'steel',x,1.18,-5.35,.12,2.36,.18);
  }
  for (const level of [.28,1.13,1.95]) {
    box(parent,'bench',21.7,level,-5.35,2.18,.12,.93);
    for (const x of [21.15,22.25]) box(parent,'teal',x,level+.29,-5.35,.66,.46,.62);
  }
  controller(parent,17.8,-3.6);
}

function fasteners(parent, x, y, z) {
  for (const dx of [-.34,.34]) {
    for (const dz of [-.23,.23]) disc(parent,'steel',x+dx,y,z+dz,.095,.055);
  }
}

function serialPlate(parent) {
  box(parent,'navy',-.19,.117,.522,.79,.14,.037);
  const canvas=globalThis.document?.createElement('canvas');
  const surface=canvas?.getContext('2d');
  if (!surface) return;
  canvas.width=400;
  canvas.height=68;
  surface.fillStyle='#31545d';
  surface.fillRect(0,0,400,68);
  surface.fillStyle='#f4ebd8';
  surface.font='bold 32px monospace';
  surface.textAlign='center';
  surface.textBaseline='middle';
  surface.fillText(SERIAL,200,34);
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  const label=new THREE.Mesh(
    new THREE.PlaneGeometry(.77,.13),
    new THREE.MeshBasicMaterial({map:texture}),
  );
  label.position.set(-.19,.117,.544);
  parent.add(label);
}

function makeTrolley(parent) {
  const body=group(parent,SERIAL,-17,.98,-2);
  body.userData.serial=SERIAL;
  box(body,'dark',0,0,0,1.42,.19,.8);
  box(body,'bench',0,-.17,0,1.30,.10,.74);
  const drive=group(body,'Drive assembly');
  box(drive,'steel',0,.26,0,1.28,.23,.54);
  const wheels=[];
  for (const x of [-.47,.47]) {
    for (const z of [-.45,.45]) {
      const wheel=disc(drive,'rubber',x,.38,z,.236,.10);
      wheel.rotation.x=Math.PI/2;
      const hub=disc(drive,'steel',x,.38,z+Math.sign(z)*.06,.13,.05);
      hub.rotation.x=Math.PI/2;
      wheels.push(wheel,hub);
    }
  }
  const control=group(body,'Control assembly');
  box(control,'navy',-.14,.15,-.16,.69,.20,.21);
  box(control,'amber',-.38,.29,-.16,.073,.045,.09);
  fasteners(control,0,.317,0);
  const housing=group(body,'Clean enclosure');
  box(housing,'shell',0,.06,.29,1.48,.47,.41);
  box(housing,'shell',0,.06,-.29,1.48,.47,.41);
  box(housing,'teal',0,-.025,.5,1.47,.13,.044);
  box(housing,'amber',.5,.14,.50,.16,.10,.029);
  serialPlate(housing);
  box(housing,'orange',.68,-.06,.14,.143,.18,.19);
  for (let i=0;i<4;i++) box(housing,'dark',-.41+.10*i,.14,-.51,.04,.09,.026);
  const hook=group(body,'Telescoping gripper');
  const belt=box(body,'rail',0,-.26,0,.16,.08,.09);
  box(hook,'steel',0,0,0,.69,.12,.42);
  for (const x of [-.31,.31]) box(hook,'dark',x,-.086,0,.105,.19,.30);
  const lamp=disc(housing,'amber',-.56,.32,.26,.10,.12);
  return {body,drive,control,housing,wheels,hook,belt,lamp};
}

function cart(parent) {
  const node=group(parent,'Shock-isolated cart',-4.7,0,-2);
  const wheels=[];
  box(node,'teal',0,.46,0,2.45,.22,1.38);
  box(node,'foam',0,.61,0,2.32,.12,1.24);
  box(node,'bench',0,.77,0,1.55,.13,.81);
  for (const x of [-.87,.87]) {
    for (const z of [-.61,.61]) {
      const wheel=disc(node,'rubber',x,.23,z,.39,.16);
      wheel.rotation.x=Math.PI/2;
      wheels.push(wheel);
    }
  }
  for (const offset of [-.86,0,.86]) box(node,'amber',offset,.52,.72,.16,.083,.036);
  return {node,wheels};
}

function firstBox(parent) {
  const boxNode=group(parent,'First FOUP',19.5,.925,-2);
  box(boxNode,'teal',0,0,0,.62,.55,.69);
  box(boxNode,'shell',0,-.263,0,.7,.09,.74);
  box(boxNode,'shell',0,.29,0,.41,.091,.42);
  box(boxNode,'navy',0,-.019,.357,.49,.37,.035);
  for (const x of [-.32,.32]) {
    for (let i=0;i<4;i++) box(boxNode,'glass',x, -.14 + .09*i, .015,.05,.037,.56);
  }
  return boxNode;
}

function makeAgent(parent,index,x,z,color) {
  const root=group(parent,'Agent '+(index+1),x,0,z);
  const uniform=new THREE.MeshStandardMaterial({color,roughness:.86});
  part(root,'head',uniform,0,1.01,0,.47,.57,.34);
  part(root,'head','skin',0,1.45,.015,.33,.38,.33);
  part(root,'head','shell',0,1.56,0,.35,.25,.35);
  box(root,'navy',0,1.454,.164,.24,.069,.031);
  const limbs=[];
  for (const side of [-1,1]) {
    const arm=group(root,'Arm',side*.24,1.16,0);
    part(arm,'head',uniform,0,-.17,0,.15,.39,.158);
    part(arm,'head','shell',0,-.36,0,.128,.15,.14);
    const leg=group(root,'Leg',side*.12,.83,0);
    part(leg,'head','navy',0,-.33,0,.17,.68,.16);
    box(leg,'rubber',0,-.737,.045,.16,.13,.26);
    limbs.push({arm,leg});
  }
  box(limbs[1].arm,'amber',0,-.38,.075,.08,.13,.075);
  return {root,limbs,x,z,index};
}

function animateAgent(agent,t,stage) {
  const {root,limbs,x,z,index}=agent;
  const active=stage===index;
  const walking=index===2 && active;
  const phase=t*2.8+index*.85;
  root.position.x=walking? THREE.MathUtils.lerp(-5.7,7.2,Math.min(1,(t-18)/9)):x;
  root.position.z=z+ (active&&!walking?Math.sin(phase*.4)*.16:0);
  root.position.y=walking?Math.abs(Math.sin(phase*2))*.055:0;
  root.rotation.y=walking? Math.PI/2:Math.PI+Math.sin(phase*.44)*.16;
  for (const [i,{arm,leg}] of limbs.entries()) {
    const side=i===0?-1:1;
    arm.rotation.x=walking ? side*Math.sin(phase*2)*.45 : active ? (-.95+Math.sin(phase+i*.7)*.23) : -.16;
    arm.rotation.z=side*(active?.19:.12);
    leg.rotation.x=walking ? -side*Math.sin(phase*2)*.43 : 0;
  }
}

const ease = (time,from,to) => THREE.MathUtils.smoothstep(time,from,to);
function track(time,keys) {
  let last=keys[0];
  for (let index=1;index<keys.length;index++) {
    const next=keys[index];
    if (time<=next[0]) return THREE.MathUtils.lerp(last[1],next[1],ease(time,last[0],next[0]));
    last=next;
  }
  return last[1];
}

const travel = [[0,-17],[5.4,-17],[9,-10],[10.7,-10],[13.4,-6.5],[15,-8],[16.6,-4.7],[18,-4.7],[27,8],[28,8],[29.7,10],[32.5,10],[36,15.7],[38.4,19.5],[43.7,19.5],[48,22.45]];
const height = [[0,1.02],[9,1.02],[10.7,2.84],[16.6,2.84],[18,1.09],[30,1.09],[32.5,2.84]];
const extension = [[0,-.48],[38.55,-.48],[40.8,-1.63],[41.55,-1.63],[43.45,-.48]];

export function buildWorkshop(scene) {
  const stageRoot=group(scene,'ST-01 manufacturing workshop');
  const architecture=group(stageRoot,'Architecture source');
  makeHall(architecture);
  assembleSet(architecture);
  testSet(architecture);
  shippingSet(architecture);
  installationSet(architecture);
  receivingSet(architecture);
  batchArchitecture(architecture,stageRoot);
  architecture.removeFromParent();
  const moving=group(stageRoot,'Workshop activity');
  const trolley=makeTrolley(moving);
  const vehicle=cart(moving);
  const foup=firstBox(moving);
  const testLift=group(moving,'Test lift',-10,.7,-2);
  box(testLift,'amber',0,0,0,1.54,.13,1.05);
  const lift=group(moving,'Install lift',10,.55,-2);
  box(lift,'amber',0,0,0,1.7,.13,1.12);
  box(lift,'steel',0,.095,0,1.51,.058,.84);
  const beacon=disc(moving,'amber',-8.1,1.47,-4.5,.16,.16);
  const actors=[
    makeAgent(moving,0,-16.2,-.85,0x489988),
    makeAgent(moving,1,-7.8,-4.98,0x617cbb),
    makeAgent(moving,2,3.7,-.11,0xc8774c),
    makeAgent(moving,3,10.75,-.92,0x527eae),
    makeAgent(moving,4,18.65,-.91,0x4b9d91),
  ];
  const stages=STAGES.map(({name,detail,start,x})=>({name,detail,start,position:new THREE.Vector3(x,1.64,-2)}));
  const animate=time=>{
    const t=THREE.MathUtils.clamp(time,0,DURATION);
    const active=STAGES.findLastIndex(step=>t>=step.start);
    const {body,drive,control,housing,wheels,hook,belt,lamp}=trolley;
    body.position.x=track(t,travel);
    body.position.y=track(t,height);
    drive.position.set(-.75*(1-ease(t,.25,1.45)),.73*(1-ease(t,.75,2.1)),0);
    control.position.set(.63*(1-ease(t,1.9,3.2)),.53*(1-ease(t,2.15,3.4)),.28*(1-ease(t,2.1,3.5)));
    housing.position.set(0,.99*(1-ease(t,3.3,5.3)),.66*(1-ease(t,3.65,5.4)));
    for (const wheel of wheels) wheel.rotation.y=body.position.x*8.5;
    hook.position.y=track(t,extension);
    const beltLength=-hook.position.y-.21;
    belt.scale.y=beltLength;
    belt.position.y=-.21-beltLength/2;
    lamp.material=t>=16.6?paint.green:paint.amber;
    vehicle.node.position.x=THREE.MathUtils.lerp(-4.7,8,ease(t,18,27));
    for (const wheel of vehicle.wheels) wheel.rotation.y=vehicle.node.position.x*5.12;
    testLift.position.y=track(t,[[0,.7],[9,.7],[10.7,2.51],[12.6,2.51],[13.8,.7]]);
    lift.position.y=t<30?.71:t<32.5?body.position.y-.35:2.49;
    beacon.material=t<16.6&&active===1?paint.red:t>=16.6?paint.green:paint.amber;
    if (t>=41.55) {
      foup.position.x=body.position.x;
      foup.position.y=body.position.y+hook.position.y-.285;
    } else foup.position.set(19.5,.925,-2);
    for (const actor of actors) animateAgent(actor,t,active);
    const completed=t>=DURATION?STAGES.length:active;
    return {stage:active,completed,loaded:t>=41.55};
  };
  animate(0);
  return {
    serial:SERIAL,stages,duration:DURATION,animate,
    trolley:trolley.body,foup,agents:actors.map(actor=>actor.root),
  };
}
