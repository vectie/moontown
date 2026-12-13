import * as THREE from 'three';
import { assembly, rig } from './equipment-cutaway-geometry.js';

const { group, box, drum, ring, link, bolts } = rig;
export const trolleySerial = 'OHT-ST01-0027';

const dockFaceY = -.350;
const padBaseY = .143;
const padHeight = .064;
const cushionZ = .125;
const reelRadius = .096;
const beltThickness = .008;
const rollerY = -.157;
const rollerZ = .057;
const rollerRadius = .039;

export function buildTrolleyCover(parent) {
  const shell = group(parent,'Cleanway-style open-bottom enclosure');
  // The published CLA701 photographs show two low rounded side skirts,
  // joined above an open bay for the retracted carrier.
  const skirt = new THREE.Shape();
  skirt.moveTo(.54,.312);
  skirt.lineTo(.647,.312);
  skirt.quadraticCurveTo(.755,.312,.755,.202);
  skirt.lineTo(.755,-.725);
  skirt.quadraticCurveTo(.755,-.798,.688,-.798);
  skirt.lineTo(.542,-.798);
  skirt.lineTo(.542,.268);
  skirt.closePath();
  const geometry = new THREE.ExtrudeGeometry(skirt,{depth:1.006,bevelEnabled:false,curveSegments:8});
  for (const side of [-1,1]) {
    const cheek = new THREE.Mesh(geometry,rig.material('pearl'));
    cheek.name = 'Rounded end cowl';
    cheek.position.z = -.503;
    cheek.scale.x = side;
    shell.add(cheek);
    for (const face of [-1,1]) {
      box(shell,'rubber',side*.655,-.648,face*.511,.066,.105,.017);
      bolts(shell,[[side*.602,-.255,face*.515],[side*.685,-.767,face*.515]],'z',.026);
    }
    box(shell,'silver',side*.566,-.64,0,.052,.036,.89);
    link(shell,'silver',[side*.56,-.68,-.42],[side*.56,-.36,.43],.028);
  }
  box(shell,'pearl',0,.272,0,1.11,.080,1.002);
  for (const z of [-.493,.493]) {
    box(shell,'pearl',0,.146,z,1.094,.256,.05);
    box(shell,'rubber',0,-.023,z,1.086,.079,.046);
    bolts(shell,[[-.49,.212,z],[.49,.212,z]],'z',.026);
  }
  box(shell,'rubber',0,-.173,-.49,1.06,.21,.028);
  box(shell,'silver',0,-.17,.507,.117,.23,.027);
  for (const y of [-.105,-.174,-.238]) drum(shell,'rubber',0,y,.524,.043,.011,'z');
  return shell;
}

export function buildSpectraCarrier(parent, width, flangeBottom, flangeHeight, flangeWidth, flangeDepth, inspectable = false) {
  // Entegris Spectra external dimensions are 416 × 333 × 335 mm (W × D × H).
  // Preserve the simulator's established hoist contact plane and use the published envelope ratios.
  const depth = width * 333 / 416;
  const height = width * 335 / 416;
  const flangeTop = flangeBottom + flangeHeight;
  const bottom = flangeTop - height;
  const plinth = height * .077;
  const housingTop = flangeBottom - height * .04;
  const skinHeight = housingTop - bottom - plinth;
  const middle = bottom + plinth + skinHeight / 2;
  const flange = box(parent,'silver',0,flangeBottom+flangeHeight/2,0,flangeWidth,flangeHeight,flangeDepth);
  flange.name = 'Spectra carrier lifting flange';
  box(parent,'steel',0,housingTop+height*.02,0,flangeWidth*.73,height*.04,flangeDepth*.71);
  box(parent,'navy',0,bottom+plinth/2,0,width,plinth,depth);
  if (inspectable) {
    const nearSide = box(parent,'rubber',width*.433,middle,-depth*.027,width*.054,skinHeight,depth*.846);
    nearSide.material = nearSide.material.clone();
    nearSide.material.transparent = true;
    nearSide.material.opacity = .28;
    nearSide.material.depthWrite = false;
    box(parent,'rubber',-width*.433,middle,-depth*.027,width*.054,skinHeight,depth*.846);
    for (const y of [-.467,.467]) box(parent,'rubber',0,middle+y*skinHeight,-depth*.027,width*.827,skinHeight*.066,depth*.846);
    box(parent,'rubber',0,middle,-depth*.428,width*.827,skinHeight*.87,depth*.044);
  } else {
    box(parent,'rubber',0,middle,-depth*.027,width*.92,skinHeight,depth*.846);
  }
  const door = group(parent,'Spectra removable door',0,middle,0);
  box(door,'navy',0,0,depth*.436,width*.906,skinHeight*.853,depth*.071);
  box(door,'rubber',0,0,depth*.482,width*.820,skinHeight*.754,depth*.036);
  for (const x of [-width*.38,width*.38]) {
    box(door,'teal',x,0,depth*.497,width*.026,skinHeight*.70,depth*.006);
    drum(door,'steel',x*.71,0,depth*.496,width*.085,depth*.008,'z');
    box(door,'rubber',x*.71,0,depth*.497,width*.044,width*.013,depth*.006);
  }
  for (const x of [-width*.476,width*.476]) {
    for (const z of [-depth*.30,-depth*.13,depth*.04,depth*.21]) {
      box(parent,'navy',x,middle,z,width*.048,skinHeight*.95,depth*.031);
    }
  }
  for (const band of [-.26,-.13,0,.13,.26]) {
    box(door,'navy',0,skinHeight*band,depth*.499,width*.53,skinHeight*.034,depth*.002);
  }
  return flange;
}

function timingLoop(parent) {
  const loop = (path, radius) => {
    path.moveTo(0,.16-radius);
    path.lineTo(.23,.16-radius);
    path.absarc(.23,.16,radius,-Math.PI/2,Math.PI/2);
    path.lineTo(0,.16+radius);
    path.absarc(0,.16,radius,Math.PI/2,Math.PI*1.5);
    path.closePath();
    return path;
  };
  const shape = loop(new THREE.Shape(),.059);
  shape.holes.push(loop(new THREE.Path(),.047));
  const belt = new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.027,bevelEnabled:false,curveSegments:12}),rig.material('rubber'));
  belt.rotation.y = Math.PI/2;
  belt.position.x = .291;
  parent.add(belt);
}

export function hoistFloor(parent, y, width, height, depth, paint) {
  for (const side of [-1,1]) {
    box(parent,paint,0,y,side*(depth+.13)/4+.055,width,height,(depth-.13)/2);
  }
  box(parent,paint,0,y,.055,.264,height,.13);
  for (const side of [-1,1]) {
    box(parent,paint,side*(width+.496)/4,y,.055,(width-.496)/2,height,.13);
  }
}

function strapSpan(panel, ax, ay, az, bx, by, bz) {
  const direction = panel.userData.direction.set(bx-ax,by-ay,bz-az);
  panel.position.set((ax+bx)/2,(ay+by)/2,(az+bz)/2);
  panel.scale.y = direction.length();
  panel.quaternion.setFromUnitVectors(panel.userData.axis,direction.normalize());
}

function spurGear(parent, name, paint, x, y, z, teeth) {
  const pitch = teeth * .006;
  const shape = new THREE.Shape();
  for (let i=0; i<teeth*4; i++) {
    const a = i*Math.PI/(teeth*2);
    const r = pitch+(i%4 === 1 || i%4 === 2 ? .007 : -.007);
    const px = Math.cos(a)*r, py = Math.sin(a)*r;
    if (i === 0) shape.moveTo(px,py);
    else shape.lineTo(px,py);
  }
  shape.closePath();
  const bore = new THREE.Path();
  bore.absarc(0,0,.014,0,Math.PI*2,true);
  shape.holes.push(bore);
  const gear = new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.022,bevelEnabled:false}),rig.material(paint));
  gear.name = name;
  gear.position.set(x,y,z);
  parent.add(gear);
  return gear;
}

// Axes and clearances are representative. The same drive, hoist and gripper
// geometry is used in the workshop timeline and on the inspection test stand.
export function buildTrolleyMechanics(body) {
  const drive = group(body,'走行轮架');
  box(drive,'steel',0,.26,0,1.28,.18,.54);
  const wheels = [];
  const guideRollers = [];
  for (const x of [-.47,.47]) {
    drum(drive,'silver',x,.38,0,.065,.87,'z');
    for (const z of [-.45,.45]) {
      const side = Math.sign(z);
      box(drive,'steel',x,.29,z-side*.134,.17,.15,.09);
      ring(drive,'copper',x,.38,z-side*.119,'z',.128);
      drum(drive,'navy',x,.38,z-side*.144,.086,.045,'z');
      const pivot = group(drive,'走行轮',x,.38,z);
      drum(pivot,'rubber',0,0,0,.236,.10,'z');
      drum(pivot,'silver',0,0,Math.sign(z)*.06,.148,.038,'z');
      drum(pivot,'navy',0,0,Math.sign(z)*.086,.065,.018,'z');
      ring(pivot,'steel',0,0,Math.sign(z)*.082,'z',.15);
      for (let i=0;i<5;i++) {
        const theta = Math.PI * 2 * i / 5;
        drum(pivot,'amber',.049*Math.cos(theta),.049*Math.sin(theta),Math.sign(z)*.086,.026,.018,'z');
      }
      wheels.push(pivot);
    }
  }
  for (const x of [-.58,.58]) for (const side of [-1,1]) {
    box(drive,'navy',x,.303,side*.247,.14,.13,.13);
    const roller = group(drive,'Rail side guide roller',x,.283,side*.2975);
    drum(roller,'teal',0,0,0,.135,.059);
    drum(roller,'silver',.027,.030,0,.035,.009);
    guideRollers.push({roller,side});
  }
  bolts(drive,[[.53,.36,.2],[-.53,.36,.2],[.53,.36,-.2],[-.53,.36,-.2]]);

  const motor = group(body,'走行电机与减速箱');
  const axleX = -.47, inputX = axleX+.216, shaftY = .38;
  box(motor,'navy',inputX,shaftY-.14,.05,.32,.14,.30);
  drum(motor,'teal',inputX,shaftY,.075,.195,.20,'z');
  for (let i=0;i<6;i++) drum(motor,'steel',inputX,shaftY,-.017+i*.032,.213,.012,'z');
  drum(motor,'navy',inputX,shaftY,-.058,.174,.033,'z');
  armature(motor,inputX,shaftY,.20);
  const coupling = group(motor,'输出联轴器',inputX,shaftY,.225);
  drum(coupling,'amber',0,0,0,.133,.094,'z');
  box(coupling,'navy',.042,.018,.05,.036,.025,.012);
  const encoder = group(motor,'编码器盘',inputX,shaftY,.287);
  drum(encoder,'silver',0,0,0,.127,.023,'z');
  for (let i=0;i<10;i++) {
    const angle = Math.PI * 2 * i / 10;
    box(encoder,'navy',.047*Math.cos(angle),.047*Math.sin(angle),.014,.014,.017,.012);
  }
  box(motor,'amber',inputX+.070,shaftY+.065,.304,.047,.034,.04);
  box(motor,'steel',inputX+.11,shaftY+.105,.314,.127,.050,.063);
  const pinion = spurGear(motor,'减速箱输入小齿轮','amber',inputX,shaftY,.339,12);
  const reduction = spurGear(motor,'减速箱输出齿轮','steel',axleX,shaftY,.339,24);
  drum(motor,'silver',inputX,shaftY,.322,.027,.14,'z');
  drum(motor,'silver',axleX,shaftY,.31,.027,.15,'z');
  link(motor,'rubber',[inputX,.33,-.075],[inputX,.24,-.27],.027);
  link(motor,'rubber',[inputX,.24,-.27],[-.25,.16,-.32],.027);
  bolts(motor,[[-.39,.322,.14],[-.12,.322,.14],[-.39,.322,-.10],[-.12,.322,-.10]],'y',.044);

  const hoist = group(body,'卷筒与双吊带');
  box(hoist,'silver',.15,.064,-.11,.66,.065,.16);
  drum(hoist,'teal',.13,.162,-.23,.163,.22,'x');
  for (const x of [.048,.092,.136,.18,.224]) drum(hoist,'steel',x,.162,-.23,.175,.02,'x');
  drum(hoist,'silver',.272,.16,-.23,.041,.111,'x');
  drum(hoist,'silver',.02,.16,0,.051,.57,'x');
  timingLoop(hoist);
  const drivePulleys = [0,-.23].map(z => {
    const pulley = group(hoist,'Hoist timing pulley',.305,.16,z);
    drum(pulley,'steel',0,0,0,.098,.046,'x');
    drum(pulley,'navy',0,0,0,.037,.058,'x');
    box(pulley,'amber',.026,.031,0,.009,.023,.011);
    return pulley;
  });
  const reels = [];
  for (const x of [-.19,.19]) {
    const spool = group(hoist,'Suspension tape reel',x,.16,0);
    drum(spool,'navy',0,0,0,.128,.109,'x');
    const winding = drum(spool,'amber',0,0,0,reelRadius*2,.075,'x');
    winding.name = 'Wound suspension tape';
    for (const delta of [-.051,.051]) {
      ring(spool,'steel',delta,0,0,'x',.204);
      drum(spool,'navy',delta,0,0,.155,.016,'x');
    }
    const mark = box(spool,'pearl',0,reelRadius,0,.071,.006,.025);
    const roller = group(hoist,'Suspension tape guide roller',x,rollerY,rollerZ);
    drum(roller,'steel',0,0,0,rollerRadius*2,.108,'x');
    box(roller,'navy',0,.027,.027,.098,.012,.013);
    for (const dx of [-.057,.057]) drum(hoist,'navy',x+dx,rollerY,rollerZ,.051,.024,'x');
    box(hoist,'navy',x,rollerY-.040,rollerZ-.008,.14,.034,.073);
    const ribbon = (parent,name) => {
      const tape = box(parent,'amber',x,-.12,.08,.073,.1,.011);
      tape.name = name;
      tape.userData.direction = new THREE.Vector3();
      tape.userData.axis = new THREE.Vector3(0,1,0);
      return tape;
    };
    const lead = ribbon(hoist,'Reel-to-roller tape span');
    const wrap = ribbon(hoist,'Tape at guide roller');
    const tail = ribbon(body,'Hanging tape span');
    reels.push({x,spool,winding,mark,roller,lead,wrap,tail});
  }
  box(hoist,'navy',.32,.19,.15,.10,.085,.10);
  bolts(hoist,[[-.18,.095,.16],[.40,.095,.16],[-.18,.095,-.16],[.40,.095,-.16]],'y',.05);

  const dock = group(body,'Hoist dock stops');
  for (const side of [-1,1]) {
    box(dock,'navy',side*.243,-.267,cushionZ,.145,.133,.151);
    const stop = box(dock,'silver',side*.243,dockFaceY+.018,cushionZ,.146,.036,.163);
    stop.name = 'Hoist dock face';
    bolts(dock,[[side*.243,-.205,cushionZ-.053],[side*.243,-.205,cushionZ+.053]],'y',.036);
  }
  const hook = group(body,'抓具总成',0,-.48,0);
  for (const x of [-.19,.19]) {
    box(hook,'navy',x,.085,rollerZ+rollerRadius,.104,.064,.053);
    drum(hook,'silver',x,.114,rollerZ+rollerRadius,.067,.021);
  }
  // Two through-slots remain open alongside the center guide. The jaw
  // cheeks pass through the slots as their top blocks ride on the guide.
  box(hook,'steel',0,.016,0,.69,.09,.115);
  for (const z of [-.172,.172]) box(hook,'steel',0,.016,z,.69,.09,.072);
  for (const x of [-.327,.327]) box(hook,'steel',x,.016,0,.037,.09,.42);
  box(hook,'navy',0,.074,-.06,.34,.088,.22);
  drum(hook,'teal',.03,.09,.086,.09,.18,'x');
  drum(hook,'silver',0,-.029,0,.055,.59,'x');
  box(hook,'amber',0,-.055,.113,.14,.028,.062);
  box(hook,'silver',0,.073,0,.61,.034,.057);
  bolts(hook,[[-.29,.074,-.172],[.29,.074,-.172],[-.29,.074,.172],[.29,.074,.172]],'y',.047);
  const pads = [];
  const jaws = [-1,1].map(side => {
    const jaw = group(hook,'夹爪',side*.25,-.060,0);
    box(jaw,'navy',0,.129,.032,.104,.028,.301);
    const pad = box(jaw,'teal',0,padBaseY+padHeight/2,cushionZ,.091,padHeight,.108);
    pad.name = 'Jaw docking cushion';
    pads.push(pad);
    for (const z of [-.103,.103]) box(jaw,'navy',0,-.004,z,.079,.263,.058);
    box(jaw,'steel',side*-.058,-.122,0,.191,.055,.29);
    box(jaw,'rubber',side*-.063,-.089,0,.147,.020,.252).name='Jaw flange contact pad';
    return jaw;
  });
  // The opposite racks share one pinion, keeping the jaw center on the flange.
  const jawGear = spurGear(hook,'夹爪同步齿轮','amber',0,.098,.044,12);
  const racks = [-1,1].map(side => {
    const rack = group(hook,'夹爪滑动齿条',0,.098+side*.071,.061);
    box(rack,'steel',0,0,0,.30,.032,.029);
    for (let i=-4;i<=4;i++) box(rack,'amber',i*.027,-side*.023,0,.015,.023,.024);
    return rack;
  });
  return {drive,motor,hoist,wheels,guideRollers,coupling,encoder,pinion,reduction,reels,drivePulleys,hook,jaws,pads,jawGear,racks};
}

function armature(parent,x,y,z) {
  drum(parent,'silver',x,y,z,.070,.19,'z');
  ring(parent,'amber',x,y,z-.023,'z',.16);
}

function setHoistTape(parts, drop) {
  const paidOut = drop-.48;
  const radius = Math.sqrt(Math.max(.064**2,reelRadius**2-beltThickness*paidOut/Math.PI));
  const rotation = Math.PI*2*(reelRadius-radius)/beltThickness;
  parts.drivePulleys.forEach(pulley => { pulley.rotation.x = rotation; });
  const dy = rollerY-.16;
  const distance = Math.hypot(dy,rollerZ);
  const along = (radius-rollerRadius)/distance;
  const across = Math.sqrt(1-along*along);
  const ny = (dy*along+rollerZ*across)/distance;
  const nz = (rollerZ*along-dy*across)/distance;
  const endZ = rollerZ+rollerRadius;
  const offset = parts.hoist.position;
  for (const {x,spool,winding,mark,roller,lead,wrap,tail} of parts.reels) {
    spool.rotation.x = rotation;
    winding.scale.x = winding.scale.z = radius*2;
    mark.position.y = radius;
    roller.rotation.x = paidOut/rollerRadius;
    const contactY = rollerY+ny*rollerRadius;
    const contactZ = rollerZ+nz*rollerRadius;
    strapSpan(lead,x,.16+ny*radius,nz*radius,x,contactY,contactZ);
    strapSpan(wrap,x,contactY,contactZ,x,rollerY,endZ);
    strapSpan(tail,x+offset.x,rollerY+offset.y,endZ+offset.z,x,-drop+.124,endZ);
  }
}

export function setTrolleyMotion(parts, wheelAngle, drop, closed) {
  parts.wheels.forEach(wheel => { wheel.rotation.z = wheelAngle; });
  parts.guideRollers.forEach(({roller,side}) => { roller.rotation.y = side*wheelAngle*.118/.0675; });
  parts.coupling.rotation.z = -wheelAngle * 2;
  parts.encoder.rotation.z = -wheelAngle * 2;
  parts.pinion.rotation.z = -wheelAngle * 2;
  parts.reduction.rotation.z = wheelAngle + Math.PI/24;
  parts.hook.position.y = -drop;
  setHoistTape(parts,drop);
  parts.jaws.forEach((jaw,index) => {
    jaw.position.x = (index === 0 ? -1 : 1) * (.36 - closed * .117);
  });
  const padTop = parts.hook.position.y + parts.jaws[0].position.y + padBaseY + padHeight;
  // The stops sit over the closed jaws only. Compress from the tread down
  // so the base of each cushion stays attached to its sliding block.
  const compression = closed >= .94 ? Math.max(0,padTop-dockFaceY) : 0;
  const height = Math.max(.016,padHeight-compression);
  parts.pads.forEach(pad => {
    pad.scale.y = height;
    pad.position.y = padBaseY + height/2;
  });
  parts.jawGear.rotation.z = closed * .117/.072;
  parts.racks.forEach((rack,index) => { rack.position.x = (index === 0 ? 1 : -1) * closed*.117; });
}

function inductionReceiver(body, stand) {
  const pickup = group(body,'HID pickup and inverter',.27,.48,-.23);
  const core = group(pickup,'Open ferrite core');
  box(core,'rubber',0,0,0,.23,.23,.062);
  for (const y of [-.105,0,.105]) box(core,'navy',0,y,-.074,.23,.035,.148);
  box(pickup,'steel',0,-.132,.025,.29,.045,.21);
  bolts(pickup,[[-.11,-.11,.058],[.11,-.11,.058]],'y',.034);
  for (const y of [-.051,.051]) {
    const winding = group(pickup,'Pickup winding',0,y,-.045);
    box(winding,'copper',0,0,-.022,.205,.049,.019);
    for (const x of [-.109,.109]) box(winding,'copper',x,0,.023,.018,.049,.104);
  }
  box(pickup,'navy',.17,-.206,.12,.202,.098,.182).name = 'Pickup power converter';
  link(pickup,'rubber',[.11,.045,.042],[.18,-.12,.101],.022);
  link(pickup,'rubber',[.18,-.12,.101],[.17,-.207,.216],.022);
  const feed = group(stand,'Fixed insulated HID induction feed');
  for (const y of [-.051,.051]) {
    box(feed,'amber',0,2.8+2*(.48+y),-.674,4.57,.034,.035).name = 'Insulated induction conductor';
  }
  for (const x of [-1.77,-.88,.88,1.77]) {
    box(feed,'steel',x,3.562,-.83,.068,.45,.051);
    for (const y of [3.658,3.862]) box(feed,'pearl',x,y,-.766,.061,.046,.14);
  }
  return pickup;
}

function buildTdkDock(root) {
  const scene = group(root,'TAS300 J1 with Spectra carrier');
  const mm = .003;
  const width = 472*mm;
  const top = 1386*mm;
  const reach = 493*mm;
  const deck = 900*mm;
  const stroke = 70*mm;
  const face = .198;
  const frame = group(scene,'TAS300 J1 measured enclosure');
  box(frame,'steel',0,.081,.137,width,.162,.274);
  box(frame,'pearl',0,top-.085,.075,width,.17,.15);
  for (const side of [-1,1]) {
    box(frame,'pearl',side*(width/2-.073),top/2,.085,.146,top-.19,.17);
    box(frame,'silver',side*.56,deck-.17,reach/2,.084,.12,reach);
    box(frame,'rubber',side*.43,deck-.099,.77,.105,.069,.93);
  }
  box(frame,'pearl',0,deck-.12,.083,1.15,.21,.16);
  box(frame,'pearl',0,top-.367,.086,1.16,.391,.16);
  for (let i=0;i<8;i++) drum(frame,i===1||i===5?'copper':'green',-.402+.114*i,top-.24,.179,.053,.033,'z');

  const services = group(scene,'Power, communication, CDA, vacuum and exhaust');
  box(services,'steel',0,.511,.095,1.04,.41,.105);
  for (const [name,x,y,w,color] of [
    ['TAS300 serial connector',-.38,.56,.16,'amber'],
    ['TAS300 power connector',-.38,.43,.10,'copper'],
  ]) {
    const connector = group(services,name,x,y,.151);
    box(connector,'silver',0,0,0,w,.06,.05);
    box(connector,'navy',0,0,.031,w*.66,.043,.029);
    for (const side of [-1,1]) drum(connector,color,side*w*.42,0,.032,.018,.017,'z');
  }
  const utility = group(services,'TAS300 three pneumatic connections',.28,.464,.150);
  box(utility,'navy',0,0,0,.37,.102,.065);
  for (const [i,name,color] of [[-1,'CDA','teal'],[0,'VAC','amber'],[1,'EXH','rubber']]) {
    const x = .105*i;
    drum(utility,'silver',x,0,.051,.063,.038,'z');
    drum(utility,color,x,0,.073,.052,.019,'z');
    link(utility,color,[x,0,.082],[x,0,.144],6*mm).name = 'TAS300 '+name+' 6 mm tube';
    link(utility,color,[x,0,.144],[x,-.278,.144],6*mm);
  }
  const lowerCover = group(scene,'Removable lower service panel');
  const panel = box(lowerCover,'white',0,1.30,.358,1.169,2.24,.105);
  panel.material = panel.material.clone();
  panel.material.transparent = true;
  box(lowerCover,'navy',0,.53,.420,.239,.145,.018);

  const slide = group(scene,'Pneumatic docking table');
  const pod = group(slide,'Mounted Spectra carrier',0,deck,0);
  pod.rotation.y = Math.PI;
  buildSpectraCarrier(pod,416*mm,300*mm,35*mm,.463,.385,true);
  const door = pod.getObjectByName('Spectra removable door');
  const carrierDoorY = door.position.y;
  const readyZ = face + (333/2 + 70)*mm;
  pod.position.z = readyZ;
  box(slide,'silver',0,deck-.037,readyZ,1.294,.074,1.09);
  const actuator = group(scene,'Docking cylinder and fixed bracket');
  drum(actuator,'navy',0,deck-.203,.486,.119,.372,'z');
  drum(actuator,'silver',0,deck-.203,.683,.177,.041,'z');
  box(actuator,'steel',0,deck-.268,.42,.286,.096,.248);
  link(actuator,'teal',[0,deck-.262,.392],[0,deck-.34,.257],.027);
  const rod = drum(slide,'silver',0,deck-.203,readyZ-.155,.051,.387,'z');
  rod.name = 'Docking rod following the 70 mm table travel';
  box(slide,'steel',0,deck-.113,readyZ+.039,.124,.226,.105);
  for (const [x,z] of [[-.38,-.28],[.38,-.28],[0,.33]]) drum(slide,'navy',x,deck-.010,readyZ+z,.078,.020);
  const hold = box(slide,'copper',0,deck-.044,readyZ+.404,.159,.078,.086);
  hold.name = 'Pneumatic front retainer';
  for (let i=0;i<6;i++) {
    const y=(93+i*10)*mm;
    drum(pod,'glass',0,y,.023,300*mm,.004);
    for (const x of [-.44,.44]) box(pod,'white',x,y-.011,0,.10,.016,.72);
  }

  const fimsY = deck + carrierDoorY;
  const guide = group(scene,'FIMS linear guide below the wafer plane');
  for (const x of [-.37,.37]) box(guide,'steel',x,1.66,.019,.069,2.77,.069);
  const fims = group(scene,'FIMS vacuum door and keys',0,fimsY,face);
  box(fims,'steel',0,0,-.099,1.159,.672,.19);
  const pad = box(fims,'rubber',0,0,-.004,1.129,.647,.008);
  pad.name = 'FIMS door contact plane';
  for (const side of [-1,1]) {
    drum(fims,'navy',side*.289,side*.14,-.006,.141,.012,'z');
    box(fims,'amber',side*.336,0,-.002,.061,.019,.009);
    box(fims,'silver',side*.374,-.32,-.101,.129,.101,.17);
  }
  const smooth = THREE.MathUtils.smoothstep;
  function run(p) {
    const engage = smooth(p,.05,.17)-smooth(p,.91,1);
    const dock = smooth(p,.18,.34)-smooth(p,.83,.92);
    const release = smooth(p,.38,.47)-smooth(p,.73,.82);
    const opened = smooth(p,.47,.61)-smooth(p,.64,.73);
    const pull = .136*release;
    const lower = .781*opened;
    slide.position.z = -stroke*dock;
    hold.position.y = deck-.044+.047*engage;
    door.position.y = carrierDoorY-lower;
    door.position.z = pull;
    fims.position.set(0,fimsY-lower,face-pull);
    panel.material.opacity = 1-.73*release;
    panel.material.depthWrite = release === 0;
  }
  function mount(p) {
    run(0);
    slide.position.z = .24*(1-p);
    fims.position.y += .29*(1-p);
    fims.position.z += .29*(1-p);
    lowerCover.position.set(-.49*(1-p),0,.43*(1-p));
  }
  return { scene, mount, run };
}

export function buildCutaway() {
  const root = new THREE.Group();
  root.name = trolleySerial;
  const body = group(root,'天车',0,2.8);
  body.scale.setScalar(2);
  const core = buildTrolleyMechanics(body);
  hoistFloor(body,-.044,1.45,.10,.81,'navy');
  box(body,'steel',0,.083,-.37,1.38,.25,.047);
  const travelControl = box(body,'navy',.44,.15,-.1,.23,.22,.27);
  for (const x of [-.7,.7]) box(body,'steel',x,.12,0,.054,.35,.77);
  const shell = buildTrolleyCover(body);
  shell.visible = false;

  const stand = group(root,'试验支架');
  box(stand,'pearl',0,-.12,0,5.6,.24,3.45);
  box(stand,'steel',0,.012,0,5.34,.024,3.18);
  const frontRail = group(stand,'Front rail section');
  for (const z of [-.96,.96]) {
    const beam = z > 0 ? frontRail : stand;
    box(beam,'navy',0,3.283,z,4.7,.082,.103);
    box(beam,'amber',0,3.239,z,4.7,.027,.12);
    const side = Math.sign(z);
    box(beam,'steel',0,3.245,side*.853,4.7,.052,.246);
    box(beam,'copper',0,3.325,side*.7525,4.7,.139,.045).name = 'Guide rail contact face';
    for (const x of [-2.23,2.23]) {
      box(stand,'steel',x,1.65,z,.15,3.3,.154);
      box(stand,'navy',x,.11,z,.37,.10,.35);
    }
  }
  const foup = group(root,'试验晶圆盒',0,.40,.05);
  buildSpectraCarrier(foup,.976,.33,.08,.78,.61);
  const pickup = inductionReceiver(body,stand);
  let dock;
  function rest() {
    body.position.x = 0;
    foup.position.y = .4;
    setTrolleyMotion(core,0,.48,0);
  }

  const steps = [
    {...assembly('轮组','走行轮压在轨面上，四枚侧向滚轮沿竖直导向面滚动，限制横向偏移。',0,3.45,.32,
      p => { core.drive.position.set(0,.62*(1-p),-.27*(1-p)); },
      p => {
        const travel = .43*Math.sin(p*Math.PI*2);
        body.position.x = travel;
        setTrolleyMotion(core,-travel/.236,.48,0);
      }), view: new THREE.Vector3(4.21,1.12,1.61)},
    assembly('电机与编码器','输入小齿轮带动同轴连接车轮的大齿轮。编码盘随输入轴转动，读头保持固定。',-.74,3.52,.50,
      p => { core.motor.position.set(-.39*(1-p),.21*(1-p),.67*(1-p)); },
      p => { setTrolleyMotion(core,-p*Math.PI*2,.48,0); }),
    {
      ...assembly('卷筒与吊带','电机通过同步带带动共轴的两个卷筒。吊带越放越薄，并贴着导向轮下行到抓具。',.23,2.76,.14,
        p => {
          core.hoist.position.set(.29*(1-p),.42*(1-p),.36*(1-p));
          setHoistTape(core,.48);
        },
        p => { setTrolleyMotion(core,0,.48+.56*Math.sin(Math.PI*p)**2,0); }),
      view: new THREE.Vector3(1.75,1.36,4.16),
    },
    assembly('抓具','夹爪托住顶法兰。抓具升至车体后，止挡压紧两侧缓冲垫，限制夹爪张开；下降后解除。',0,1.58,.30,
      p => {
        setTrolleyMotion(core,0,.48+.42*(1-p),.6*p);
        core.jaws.forEach((jaw,index) => { jaw.position.x += (index ? 1 : -1) * .19*(1-p); });
      },
      p => {
        if (p === 0) return;
        const step = (from,to) => THREE.MathUtils.smoothstep(p,from,to);
        const lift = step(.34,.55) - step(.56,.76);
        const closed = step(.22,.34) * (1-step(.76,.86));
        const drop = .48 + .416*(step(.03,.22)-lift-step(.86,1));
        setTrolleyMotion(core,0,drop,closed);
        foup.position.y = .4 + .832*lift;
      }),
    {...assembly('感应供电','随车磁芯和绕组沿固定的两根绝缘供电线移动。供电线穿过磁芯开口，保留空气间隙，不发生滑动接触。',.40,3.72,-.55,
      p => { pickup.position.set(.27 + .38*(1-p),.48 + .35*(1-p),-.23 + .52*(1-p)); },
      p => {
        const travel = .52*Math.sin(p*Math.PI*2);
        body.position.x = travel;
        setTrolleyMotion(core,-travel/.236,.48,0);
      }),view:new THREE.Vector3(3.42,1.60,-1.75)},
  ];
  const dockChapter = {
    name:'装载口与真空开门',
    detail:'TDK TAS300 J1 对接台推进 70 毫米。夹紧后，两扇门贴合、一起缩回并下沉，晶圆盒留在承台上。面板半透显示门的去向。',
    target:new THREE.Vector3(0,2.15,.39),view:new THREE.Vector3(-4.55,1.70,7.20),
  };
  return {
    root, shell, assemblies:[...steps,dockChapter], serial:trolleySerial,
    animate(index,mode,phase) {
      rest();
      const dockFocus = index === steps.length && !shell.visible;
      if (dockFocus) dock ??= buildTdkDock(root);
      if (dock) dock.scene.visible = dockFocus;
      for (const item of [body,stand,foup]) item.visible = !dockFocus;
      if (dockFocus) {
        if (mode === 'assemble') dock.mount(THREE.MathUtils.smoothstep(phase,0,1));
        else {
          dock.mount(1);
          dock.run(phase);
        }
        return;
      }
      // Section the running gear away when inspecting the hoist layer.
      for (const component of [core.drive,core.motor,travelControl,frontRail]) component.visible = index !== 2;
      steps.forEach(step => step.mount(1));
      if (index === steps.length) return;
      if (mode === 'assemble') steps[index].mount(THREE.MathUtils.smoothstep(phase,0,1));
      else steps[index].run(phase);
    },
  };
}
