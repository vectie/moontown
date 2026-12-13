import * as THREE from 'three';
import { buildSpectraCarrier, buildTrolleyCover, buildTrolleyMechanics, hoistFloor, setTrolleyMotion, trolleySerial as SERIAL } from './equipment-cutaway-st.js';
import { applyFixtureFault } from './equipment-workshop-record.js';
import { workshopLayout } from './equipment-workshop-layout.js';

const DURATION = 48;
const STAGES = [
  {kind:'assembly',name:'轮组与编码器', start:0, previewAt:1.6, x:-17, staff:0, chapter:0,
    detail:'轮组落入车架，驱动电机与编码器沿轴线就位。'},
  {kind:'assembly',name:'卷筒与抓具', start:2.1, previewAt:3.5, x:-17, staff:0, chapter:2,
    detail:'安装同步卷筒和双吊带，再将抓具与控制器接入。'},
  {kind:'calibration',name:'短轨停车标定', start:9, checkAt:13.4, x:-6.5, staff:1, chapter:1,
    detail:'用短轨上独立的基准标记核对编码器停车位置。'},
  {kind:'test',name:'空载轮轨往返', start:13.9, checkAt:15, x:-8, staff:1, chapter:0,
    detail:'短轨台往返运行后，检查四只走行轮与轨面的接触。'},
  {kind:'transport',name:'防震运输', start:18, previewAt:23, x:1, staff:2, chapter:0,
    detail:'整机锁在防震载具上，沿地面运至试验轨道的安装口。'},
  {kind:'assembly',name:'升轨安装', start:27, previewAt:32.5, x:10, staff:3, chapter:0,
    detail:'升降台将天车送到安装轨，车轮就位后撤走升降台。'},
  {kind:'calibration',name:'装载口示教', start:36, checkAt:40.8, x:19.5, staff:4, chapter:2,
    detail:'用装载口夹具核对抓具下放后的三轴位置。'},
  {kind:'test',name:'首次接盒', start:41.1, previewAt:43.7, checkAt:41.55, x:19.5, staff:4, chapter:3,
    detail:'双夹爪触及测试晶圆盒法兰后才允许提升和驶离。'},
  {kind:'test',name:'带载制动与留盒', start:44.2, checkAt:47.8, x:21.45, staff:4, chapter:3,
    detail:'带盒起步、减速、停车，沿程复查夹爪和法兰，停稳后核对独立的离站标记。'},
];
const ST_REFERENCES = [
  ['Daifuku · 洁净室试验线实图','https://www.daifuku.com/ir/assets/FY2026Q1e_presentation.pdf#page=19'],
  ['Daifuku · 洁净室搬运系统','https://www.daifuku.com/solution/cleanroom/'],
  ['Murata · 抓具和装载口示教偏差','https://patents.google.com/patent/EP4249405B1/en'],
  ['Murata · 装载口示教夹具侧视图','https://patents.google.com/patent/JP2015086019A/en'],
  ['Murata · 带载加减速与移载机构','https://patents.google.com/patent/US11735454B2/en'],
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
  teal:0x579e97, glass:0xa3c7ca, amber:0xe1a74c, orange:0xc66f49, copper:0xa97352, rubber:0x3b484a,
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

function makeHall(parent, railAisle=true) {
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
  for (const x of railAisle?[-22,-13,-4.5,5.5,14.5,24.6]:[]) {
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
  for (const x of railAisle?[-19.4,-10.5,-1.4,7.7,17.0,23.8]:[]) {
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

const runningDatum = 2.84;
const treadHeight = runningDatum+.38-.118;

function trialRail(parent,from,to,z) {
  const midpoint=(from+to)/2;
  const span=to-from;
  for (const side of [-1,1]) {
    box(parent,'rail',midpoint,treadHeight-.121,z+side*.45,span,.19,.17);
    box(parent,'steel',midpoint,treadHeight-.0325,z+side*.45,span,.065,.13);
    box(parent,'amber',midpoint,treadHeight-.105,z+side*.546,span,.075,.026);
    box(parent,'copper',midpoint,3.145,z+side*.383,span,.097,.036);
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
  trialRail(parent,-11.10,-3.50,-2);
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
  trialRail(parent,8.85,23.70,-2);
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

function serialPlate(parent,serial=SERIAL) {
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
  surface.fillText(serial,200,34);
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
  hoistFloor(body,0,1.42,.19,.8,paint.dark.color.getHex());
  hoistFloor(body,-.17,1.30,.10,.74,paint.bench.color.getHex());
  const mechanics=buildTrolleyMechanics(body);
  const control=group(body,'Control assembly');
  box(control,'navy',.43,.15,-.16,.23,.20,.21);
  box(control,'amber',.43,.29,-.16,.073,.045,.09);
  fasteners(control,.38,.317,0);
  const housing=buildTrolleyCover(body);
  serialPlate(housing);
  const lamp=disc(housing,'amber',-.56,.32,.26,.10,.12);
  return {body,mechanics,control,housing,lamp};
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
  const boxNode=group(parent,'First FOUP',19.5,.934,-2);
  buildSpectraCarrier(boxNode,.796,.261,.091,.41,.42).name='First FOUP lifting flange';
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
    const hand=part(arm,'head','shell',0,-.36,0,.128,.15,.14);
    hand.name='Glove';
    const leg=group(root,'Leg',side*.12,.83,0);
    part(leg,'head','navy',0,-.33,0,.17,.68,.16);
    box(leg,'rubber',0,-.737,.045,.16,.13,.26);
    limbs.push({arm,leg,hand});
  }
  box(limbs[1].arm,'amber',0,-.38,.075,.08,.13,.075);
  return {root,limbs,x,z,index};
}

function animateAgent(agent,t,stage,transport=false) {
  const {root,limbs,x,z,index}=agent;
  const active=stage===index;
  const walking=transport && active;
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

const travel = [[0,-17],[5.4,-17],[9,-10],[10.7,-10],[13.4,-6.5],[15,-8],[16.6,-4.7],[18,-4.7],[27,8],[28,8],[29.7,10],[32.5,10],[36,15.7],[38.4,19.5],[43.7,19.5],[47.2,22.45]];
const height = [[0,1.02],[9,1.02],[10.7,runningDatum],[16.6,runningDatum],[18,1.09],[30,1.09],[32.5,runningDatum]];
const extension = [[0,-.48],[38.55,-.48],[40.8,-1.515],[41.55,-1.515],[43.45,-.48]];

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
  const railDatum=group(moving,'Short rail reference mark',-6.5,runningDatum,-2);
  box(railDatum,'amber',0,.31,.545,.072,.162,.069);
  box(railDatum,'steel',0,.64,.545,.061,.6,.061);
  const dispatchDatum=group(moving,'Loaded braking position datum',22.45,runningDatum,-2);
  box(dispatchDatum,'green',0,.34,.545,.07,.155,.085);
  box(dispatchDatum,'steel',0,.62,.545,.065,.50,.065);
  const teachingJig=group(moving,'Independent load port teaching target',19.5,1.334,-2);
  box(teachingJig,'dark',0,-.48,0,.70,.10,.72);
  for(const x of [-.37,.37]) {
    box(teachingJig,'steel',x,-.25,0,.12,.49,.14);
    box(teachingJig,'copper',x,0,0,.13,.063,.47);
  }
  box(teachingJig,'glass',0,-.025,0,.45,.025,.32);
  const actors=[
    makeAgent(moving,0,-16.2,-.85,0x489988),
    makeAgent(moving,1,-7.8,-4.98,0x617cbb),
    makeAgent(moving,2,3.7,-.11,0xc8774c),
    makeAgent(moving,3,10.75,-.92,0x527eae),
    makeAgent(moving,4,18.65,-.91,0x4b9d91),
  ];
  const {body,mechanics,control,housing,lamp}=trolley;
  const slab=stageRoot.children.filter(part=>part.isInstancedMesh);
  const ray=new THREE.Raycaster(new THREE.Vector3(),new THREE.Vector3(0,-1,0),.01,.22);
  const sample=new THREE.Vector3(),datum=new THREE.Vector3();
  const flange=foup.getObjectByName('First FOUP lifting flange');
  const contactPads=mechanics.jaws.map(jaw=>jaw.getObjectByName('Jaw flange contact pad'));
  const flangeGap=()=>{
    const flangeY=flange.localToWorld(datum.set(0,-.5,0)).y;
    return Math.max(...contactPads.map(pad=>Math.abs(pad.localToWorld(sample.set(0,.5,0)).y-flangeY)));
  };
  const measurements={
    2:{metric:'停车偏差',measure:()=>Math.max(Math.abs(body.position.x-railDatum.position.x),
      Math.abs(-10+mechanics.encoder.rotation.z*.059-railDatum.position.x)),fault:()=>{railDatum.position.x+=.09;}},
    3:{metric:'轮轨最大间隙偏差',samples:[0,.25,.5,.75,1],measure:()=>{
      stageRoot.updateMatrixWorld(true);
      return Math.max(...mechanics.wheels.map(wheel=>{
        wheel.getWorldPosition(ray.ray.origin);
        const hit=ray.intersectObjects(slab,false)[0];
        return hit?Math.abs(hit.distance-.118):Infinity;
      }));
    },fault:()=>{mechanics.wheels[0].position.y+=.055;}},
    6:{metric:'抓具定位偏差',measure:()=>mechanics.hook.getWorldPosition(sample).distanceTo(teachingJig.getWorldPosition(datum)),
      calibration:()=>teachingJig.getWorldPosition(datum).y-mechanics.hook.getWorldPosition(sample).y,
      fault:()=>{teachingJig.position.z+=.09;}},
    7:{metric:'夹爪与法兰间隙',measure:flangeGap,fault:()=>{flange.position.y+=.055;}},
    8:{metric:'带载保持与停车最大偏差',samples:[0,.35,.7,.9,1],measure:(_,{phase})=>Math.max(
      flangeGap(),Math.abs(foup.position.x-body.position.x),
      phase===1?Math.abs(body.position.x-dispatchDatum.position.x):0),
      fault:()=>{dispatchDatum.position.x+=.09;}},
  };
  const stages=STAGES.map((step,index)=>({...step,...measurements[index],
    unit:'模型单位',limit:.025,previewAt:step.previewAt??step.checkAt,
    position:new THREE.Vector3(step.x,1.64,-2)}));
  function settle(t,active) {
    body.position.x=track(t,travel);
    body.position.y=track(t,height);
    mechanics.drive.position.set(-.75*(1-ease(t,.25,1.45)),.73*(1-ease(t,.75,2.1)),0);
    mechanics.motor.position.z=.51*(1-ease(t,1.15,2.65));
    mechanics.hoist.position.z=.48*(1-ease(t,2.2,3.6));
    control.position.set(.63*(1-ease(t,1.9,3.2)),.53*(1-ease(t,2.15,3.4)),.28*(1-ease(t,2.1,3.5)));
    housing.position.set(0,.99*(1-ease(t,3.3,5.3)),.66*(1-ease(t,3.65,5.4)));
    // Wheels turn only along the test and installation rails. The transport
    // cart moves the entire chassis while the trolley wheels stay parked.
    const testDistance = track(THREE.MathUtils.clamp(t,10.7,18),travel) - track(10.7,travel);
    const railDistance = track(Math.max(t,32.5),travel) - track(32.5,travel);
    const taught=active>6?(checks.prior.get('装载口示教')?.adjustment??0):0;
    const correction=taught*(ease(t,41.1,41.55)-ease(t,41.55,43.45));
    setTrolleyMotion(mechanics, -(testDistance+railDistance)/.118, -track(t,extension)-correction, ease(t,40.8,41.55));
    lamp.material=t>=16.6?paint.green:paint.amber;
    vehicle.node.position.x=THREE.MathUtils.lerp(-4.7,8,ease(t,18,27));
    for (const wheel of vehicle.wheels) wheel.rotation.y=vehicle.node.position.x*5.12;
    testLift.position.y=track(t,[[0,.7],[9,.7],[10.7,2.51],[12.6,2.51],[13.8,.7]]);
    lift.position.y=t<30?.71:t<32.5?body.position.y-.35:2.49;
    teachingJig.visible=active===6;
    foup.visible=active!==6;
    if (t>=41.55) {
      foup.position.x=body.position.x;
      foup.position.y=body.position.y+mechanics.hook.position.y-.4;
    } else foup.position.set(19.5,.934,-2);
    for (const actor of actors) animateAgent(actor,t,stages[active].staff,stages[active].kind==='transport');
  }
  const checks=checkpointResults(stages,(time,index,phase)=>{
    const sampleTime=phase===undefined?time:THREE.MathUtils.lerp(stages[index].start,time,phase);
    settle(sampleTime,index);
  },undefined,stageRoot);
  function animate(time) {
    const requested=THREE.MathUtils.clamp(time,0,DURATION);
    const failure=checks.evaluate(requested),blocked=failure>=0;
    const t=blocked?stages[failure].checkAt:requested;
    const stage=blocked?failure:stages.findLastIndex(step=>t>=step.start);
    settle(t,stage);
    const reading=checks.reading(stage);
    beacon.material=reading?(reading.passed?paint.green:paint.red):paint.amber;
    const complete=t>=DURATION;
    return {stage,time:t,blocked,reading,completed:complete?stages.length:stage,loaded:t>=41.55&&!blocked,
      status:blocked?'未通过 · 天车留在工位':undefined};
  }
  animate(0);
  return {
    serial:SERIAL,stages,duration:DURATION,animate,references:ST_REFERENCES,injectFault:checks.injectFault,
    repairFault:checks.repairFault,
    inspectionAt(time,index) {
      const step=stages[index],end=step.checkAt??stages[index+1]?.start??DURATION;
      return {index:step.chapter,mode:step.kind==='assembly'?'assemble':'run',phase:ease(time,step.start,end)};
    },
    trolley:trolley.body,foup,agents:actors.map(actor=>actor.root),
  };
}

const manufacturingFamilies = [
  [['DP-02','ET-04','IM-09'], () => import('./equipment-manufacturing-vacuum.js').then(module=>module.vacuumManufacturing)],
  [['LI-03','IN-05','TE-06'], () => import('./equipment-manufacturing-optics.js').then(module=>module.opticsManufacturing)],
  [['WC-07','CT-08','CP-10'], () => import('./equipment-manufacturing-wet.js').then(module=>module.wetManufacturing)],
  [['PK-11','FT-12'], () => import('./equipment-manufacturing-package.js').then(module=>module.packageManufacturing)],
];

export async function loadManufacturingPlan(id) {
  const family = manufacturingFamilies.find(([ids])=>ids.includes(id));
  const plans = await family[1]();
  return plans[id];
}

function checkpointResults(stages, settle, find, root) {
  const readings = [];
  const prior = new Map();
  let lastTime = 0;
  let restoreFault;
  function invalidate(){readings.length=0;prior.clear();}
  return {
    evaluate(time) {
      if (time<lastTime) invalidate();
      lastTime=time;
      for (const [index,step] of stages.entries()) {
        if (!step.measure || time<step.checkAt) continue;
        if (!readings[index]) {
          const samples=(step.samples??[step.to??1]).map(phase=>{
            settle(step.checkAt,index,phase);
            return {phase,value:step.measure(find,{phase,prior})};
          });
          const valid=samples.every(({value})=>Number.isFinite(value)&&value>=0);
          const value=valid?Math.max(...samples.map(sample=>sample.value)):Infinity;
          const reading={label:step.metric,unit:step.unit,limit:step.limit,value,
            samples,passed:valid&&value<=step.limit};
          if(reading.passed&&step.calibration)reading.adjustment=step.calibration(find);
          readings[index]=reading;
          prior.set(step.name,reading);
        }
        if (!readings[index].passed) return index;
      }
      return -1;
    },
    reading(index) { return readings[index]; },
    prior,
    injectFault(index) {
      const fault=stages[index]?.fault;
      if(!fault)return false;
      restoreFault?.();
      restoreFault=applyFixtureFault(root,()=>fault(find));
      invalidate();
      return true;
    },
    repairFault() {
      if(!restoreFault)return false;
      restoreFault();
      restoreFault=undefined;
      invalidate();
      return true;
    },
  };
}

function makeInstrument(parent,kind,x,z) {
  const fixture=group(parent,kind+' calibration fixture',x,0,z);
  const solids=group(fixture,'Fixture frame');
  const bench=new THREE.Group();
  workbench(bench,0,0,1.72);
  box(bench,'dark',.57,1.08,-.22,.43,.43,.33);
  box(bench,'glass',.57,1.14,-.038,.31,.16,.025);
  const base = -.36;
  const pillar = (x,y,height)=>box(bench,'steel',x,y,-.31,.084,height,.11);
  if (kind==='optical') {
    pillar(base,1.23,.78);
    box(bench,'rail',base,1.60,-.21,.34,.26,.45);
    disc(bench,'glass',base,1.60,.029,.17,.078).rotation.x=Math.PI/2;
    box(bench,'amber',-.11,1.35,.29,.055,.34,.29);
  } else if (kind==='vacuum'||kind==='fluid') {
    for (const offset of [-.22,.22]) {
      disc(bench,kind==='fluid'?'glass':'steel',base+offset,1.10,-.09,.24,.55);
      disc(bench,'copper',base+offset,1.40,-.09,.14,.04);
    }
    box(bench,'copper',base,1.49,-.09,.47,.055,.05);
  } else if (kind==='electrical'||kind==='thermal') {
    for (const y of [.90,1.08,1.26]) {
      box(bench,'rail',base,y,-.09,.65,.14,.49);
      for (const dx of [-.18,0,.18]) box(bench,'amber',base+dx,y,.164,.07,.04,.025);
    }
    box(bench,kind==='thermal'?'copper':'teal',base,1.43,-.09,.48,.084,.39);
  } else {
    pillar(base,1.21,.76);
    box(bench,'steel',base,1.55,.012,.69,.085,.105);
    disc(bench,'copper',base+.30,1.32,.012,.062,.44);
    box(bench,'teal',base+.30,1.0,.012,.37,.09,.39);
  }
  box(bench,'navy',.57,1.017,.418,.236,.21,.27);
  batchArchitecture(bench,solids);
  const control=box(fixture,'amber',.57,1.082,.567,.09,.048,.07);
  control.name='Fixture start control';
  const arm=group(fixture,'Fixture head',-.36,1.51,.10);
  box(arm,'steel',0,0,0,.093,.12,.40);
  const terminal=box(arm,kind==='optical'?'glass':'copper',0,0,.22,.12,.082,.072);
  terminal.name='Fixture head tip';
  const sample=box(fixture,'teal',-.36,1.51,.479,.14,.10,.065);
  sample.name='Fixture reference coupon';
  return {fixture,solids,control,arm,terminal,sample,kind};
}

function dressService(parent,dock) {
  if(!dock.service)return;
  const rack=group(parent,dock.service+' service',dock.x,0,-6.95);
  workbench(rack,0,0,2.74);
  const twin=dock.service==='dualDrain'||dock.service==='fluid'||dock.service==='slurry'||dock.service==='gas';
  if(twin||dock.service==='roughing'){
    const color=dock.service==='gas'?'amber':'teal';
    for(const x of [-.74,.66]){
      disc(rack,color,x,1.24,0,.52,.92);
      disc(rack,'steel',x,1.73,0,.25,.095);
      box(rack,'copper',x,1.86,0,.078,.26,.079);
    }
    box(rack,'steel',0,1.96,0,1.56,.066,.08);
    if(dock.service==='dualDrain')box(rack,'navy',0,1.32,-.36,2.34,.16,.22);
  }else if(dock.service==='isolation'||dock.service==='optics'){
    for(const x of [-.94,.94])disc(rack,'steel',x,.98,0,.30,.52);
    box(rack,'navy',0,1.28,0,2.31,.16,.84);
    for(const x of [-.66,.66])box(rack,'glass',x,1.44,0,.26,.28,.37);
  }else{
    for(const y of [.96,1.26,1.56]){
      box(rack,'dark',0,y,0,2.34,.242,.72);
      for(const x of [-.76,0,.76])box(rack,dock.service==='thermal'?'copper':'navy',x,y,.38,.43,.14,.07);
      box(rack,'glass',-.10,y,.42,.62,.068,.026);
    }
  }
}

function drawTransferLane(architecture,from,to) {
  const dx=to.x-from.x,dz=to.z-from.z;
  const length=Math.hypot(dx,dz), angle=Math.atan2(dx,dz);
  for(const offset of [-2.52,2.52]){
    const sideX=dz/length*offset, sideZ=-dx/length*offset;
    box(architecture,'stripe',(from.x+to.x)/2+sideX,.028,(from.z+to.z)/2+sideZ,.09,.014,length).rotation.y=angle;
  }
  for(let distance=2;distance<length;distance+=3){
    const fraction=distance/length;
    box(architecture,'shell',from.x+dx*fraction,.035,from.z+dz*fraction,.13,.018,.62).rotation.y=angle;
  }
}

const armDown=new THREE.Vector3(0,-1,0),handDirection=new THREE.Vector3(),pressing=new THREE.Quaternion();
function operateInstrument(actor,instrument,engagement) {
  const {control,fixture,arm,kind}=instrument;
  const controlX=fixture.position.x+control.position.x;
  const controlZ=fixture.position.z+control.position.z;
  const aimY=control.position.y;
  const extension=Math.sqrt(.36**2-(1.16-aimY)**2);
  const stationX=controlX+.24,stationZ=controlZ+extension;
  actor.root.position.x=THREE.MathUtils.lerp(actor.x,stationX,engagement);
  actor.root.position.z=THREE.MathUtils.lerp(actor.z,stationZ,engagement);
  actor.root.rotation.y=Math.PI;
  handDirection.set(0,aimY-1.16,extension).normalize();
  const shoulder=actor.limbs[1].arm;
  pressing.setFromUnitVectors(armDown,handDirection);
  shoulder.quaternion.slerp(pressing,engagement);
  arm.position.z=.10+engagement*(kind==='optical'?.062:.0905);
}

export function buildDeviceWorkshop(scene, room, model, plan) {
  const root = group(scene, `${room.id} manufacturing workshop`);
  const architecture = group(root,'Manufacturing hall fixtures');
  makeHall(architecture,false);
  const docks=workshopLayout(room.id);
  const serial = `MT-${room.id}-001`;
  const release = {kind:'release',name:'锁固交付',detail:'所有模拟校准和测试通过，整机可交付。'};
  let duration = 0;
  let completedDistance=0;
  const stages = [...plan.steps,release].map((step,index)=>{
    const {kind,focus}=step;
    const dock=docks[kind], previous=plan.steps[index-1];
    const originDock=previous?docks[previous.kind]:dock;
    const distance=Math.hypot(dock.x-originDock.x,dock.z-originDock.z);
    const offset=completedDistance;
    completedDistance+=distance;
    const start=duration;
    const readyAt=start+(kind==='release'?1:distance/5.7);
    const checkAt = readyAt+(kind==='assembly'?3.3:3.8);
    duration = checkAt+.6;
    const previewAt=kind==='assembly'?readyAt+1.7:kind==='release'?duration:checkAt;
    return {...step,dock,originDock,distance,travelOffset:offset,start,readyAt,checkAt,previewAt,
      x:dock.x,z:dock.z,
      position:new THREE.Vector3(dock.x+(focus?.[0]??0), focus?focus[1]+.51:1.55, dock.z+(focus?.[2]??0)),
      offset:new THREE.Vector3(3.1,3.2,11.8)};
  });
  const accent = new THREE.MeshStandardMaterial({color:room.color,roughness:.72});
  let previousDock;
  for (const dock of Object.values(docks)) {
    if(previousDock)drawTransferLane(architecture,previousDock,dock);
    previousDock=dock;
    box(architecture,accent,dock.x,.008,dock.z,8.0,.016,4.89);
    for (const side of [-1,1]) box(architecture,'stripe',dock.x+side*4.02,.026,dock.z,.045,.014,4.9);
    dressService(architecture,dock);
  }
  workbench(architecture,docks.assembly.x-3.9,4.25,2.02);
  controller(architecture,docks.release.x+3.66,4.25);
  for (const x of [docks.release.x-4.10,docks.release.x+4.10]) {
    box(architecture,'column',x,1.13,-6.1,.23,2.27,.26);
    box(architecture,'crate',x,2.19,-6.1,.25,.13,.31);
  }
  box(architecture,'crate',docks.release.x,2.28,-6.1,8.28,.18,.23);
  const instruments = new Map();
  for (const kind of ['calibration','test']) {
    const tools = [...new Set(stages.filter(step=>step.kind===kind&&step.fixture).map(step=>step.fixture))];
    tools.forEach((fixture,index)=>{
      const x=docks[kind].x-3.05+(index-(tools.length-1)/2)*1.9;
      instruments.set(kind+fixture,makeInstrument(root,fixture,x,4.25));
    });
  }
  batchArchitecture(architecture,root);
  architecture.removeFromParent();
  const walkObstacles=[...instruments.values()].map(({solids})=>{
    solids.updateWorldMatrix(true,true);
    return new THREE.Box3().setFromObject(solids);
  });

  const pallet = group(root,'Tracked equipment pallet',docks.assembly.x,0,docks.assembly.z);
  box(pallet,'rail',0,.34,0,7.6,.24,4.44);
  box(pallet,'steel',0,.474,0,7.6,.065,4.44);
  const wheels = [];
  for (const x of [-2.66,2.66]) for (const z of [-1.77,1.77]) {
    const steering = group(pallet,'Transport steering bogie',x,.116,z);
    box(steering,'navy',0,.06,0,.22,.127,.21);
    const hub = group(steering,'Pallet wheel');
    const wheel = part(hub,'cylinder','rubber',0,0,0,.22,.083,.22);
    wheel.rotation.x = Math.PI/2;
    box(hub,'steel',.045,0,.045,.041,.039,.013);
    wheels.push({steering,hub});
  }
  const system = group(pallet, serial,0,.51,0);
  system.userData.serial = serial;
  system.add(model.root);
  const label = group(pallet,'Equipment serial plate',0,.31,1.70);
  serialPlate(label,serial);
  const locks = [-1,1].map(side=>box(pallet,'amber',side*3.72,.617,.14,.30,.23,4.10));
  const witness = disc(root,'amber',0,1.61,4.25,.18,.12);
  witness.name = `${room.id} instrument result`;
  const witnessMarker=part(root,'head','amber',0,0,0,.085,.085,.085);
  witnessMarker.name='Active measurement point';
  const stationKinds = Object.keys(docks);
  const agents = stationKinds.map((kind,index)=>makeAgent(root,index,docks[kind].x+2.55,5.38,
    [room.color,0x617cbb,0x4c8d83,0xc28750][index]));
  const witnesses = new Map();
  function find(name) {
    if (!witnesses.has(name)) witnesses.set(name,model.root.getObjectByName(name));
    const part = witnesses.get(name);
    if (!part) throw new Error(`${room.id} missing acceptance witness ${name}`);
    return part;
  }
  const pendingParts=stages.map((_,index)=>stages.slice(index+1).flatMap(step=>(step.installs??[]).map(find)));
  const maskedParts=new Map();
  function inspectionAt(time,stage) {
    const active = stages[stage];
    const previous = stages[stage-1];
    const step = previous&&(active.kind==='release'||time<active.readyAt) ? previous : active;
    const phase = THREE.MathUtils.lerp(step.from??0,step.to,ease(time,step.readyAt,step.checkAt));
    return {index:step.chapter,mode:step.mode,phase};
  }
  function settle(time,index,phase) {
    const step=stages[index];
    const releasing=step.kind==='release';
    const travel=ease(time,releasing?step.readyAt:step.start,releasing?duration:step.readyAt);
    pallet.position.x=THREE.MathUtils.lerp(step.originDock.x,step.x,travel);
    pallet.position.z=THREE.MathUtils.lerp(step.originDock.z,step.z,travel);
    const steeringAngle=step.distance? -Math.atan2(step.z-step.originDock.z,step.x-step.originDock.x):0;
    for(const {steering,hub} of wheels){
      steering.rotation.y=steeringAngle;
      hub.rotation.z=-(step.travelOffset+step.distance*travel)/.11;
    }
    const active=inspectionAt(time,index);
    for(const [part,visible] of maskedParts)part.visible=visible;
    maskedParts.clear();
    model.animate(active.index,active.mode,phase??active.phase);
    for(const part of pendingParts[index]){
      maskedParts.set(part,part.visible);
      part.visible=false;
    }
    model.shell.visible=releasing&&time>=step.readyAt;
  }
  const checks=checkpointResults(stages,(time,index,phase)=>{
    settle(time,index,phase);
    model.root.updateWorldMatrix(true,true);
  },find,model.root);
  function animate(time) {
    const requested = THREE.MathUtils.clamp(time,0,duration);
    const failure=checks.evaluate(requested);
    const blocked=failure>=0;
    const t=blocked?stages[failure].checkAt:requested;
    const stage=blocked?failure:stages.findLastIndex(step=>t>=step.start);
    const step=stages[stage];
    settle(t,stage);
    const releasing=step.kind==='release';
    const locking = releasing?ease(t,step.start,step.readyAt):0;
    for (const [index,lock] of locks.entries()) {
      lock.position.x = (index ? 1:-1)*(3.72-.18*locking);
      lock.visible = releasing;
    }
    const reading=checks.reading(stage);
    const instrument=instruments.get(step.kind+step.fixture);
    const engagement=ease(t,step.readyAt,step.readyAt+1.1);
    witness.visible=Boolean(instrument)&&engagement>0;
    if(instrument)witness.position.x=instrument.fixture.position.x+.57;
    witness.material = reading ? (reading.passed?paint.green:paint.red) : paint.amber;
    witnessMarker.visible=Boolean(step.toolTarget)&&engagement>.96;
    if(witnessMarker.visible){
      const target=find(step.toolTarget);
      for(let part=target;part&&part!==root;part=part.parent)witnessMarker.visible&&=part.visible;
      if(witnessMarker.visible)target.getWorldPosition(witnessMarker.position);
    }
    for(const tool of instruments.values())tool.arm.position.z=.10;
    for (const [index,agent] of agents.entries()) {
      const active = stationKinds[index]===step.kind;
      animateAgent(agent,t,active ? agent.index : -1);
      if(active&&instrument)operateInstrument(agent,instrument,engagement);
    }
    const loaded=releasing&&t>=duration;
    return {
      stage,time:t,blocked,reading,completed:loaded?stages.length:stage,loaded,
      status:blocked?'未通过 · 设备留在工位':loaded?'通过模拟验收 · 已交付':undefined,
    };
  }
  animate(0);
  return { serial, stages, duration, animate, inspectionAt, system, pallet, agents:agents.map(agent=>agent.root),
    docks, fixtures:[...instruments.values()],
    canWalk(x,z){return !walkObstacles.some(({min,max})=>x>min.x-.22&&x<max.x+.22&&z>min.z-.22&&z<max.z+.22);},
    references:plan.references, injectFault:checks.injectFault, repairFault:checks.repairFault, walkBounds:[-22,22,2.8,7.5] };
}
