import * as THREE from 'three';
import {OrbitControls} from './vendor/OrbitControls.js';
import {compactGraphics,resizeScene} from './scene-resolution.js';
import {initViewerUI,viewerIcon} from './viewer-ui.js';
import {buildFab,floorLimit,poseTool,stations,toolReferences,processReferences} from './fab-model.js?v=13';
import {decks,systems} from './fab-facilities.js';
import {makeRoute,remainingTransportPath,routeView,startLots,tickRoutes} from './fab-route.js?v=3';

const lotNames=['WY-0241','WY-0242','WY-0243'];
const route=makeRoute(stations),runs=startLots(route);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const $=id=>document.getElementById('fab-'+id);
const canvas=$('canvas'),stage=$('stage'),lotPin=$('lot-pin');
const pressed=new Set(),touches=new Map();
const point=new THREE.Vector3(),target=new THREE.Vector3(),movement=new THREE.Vector3();
const viewEuler=new THREE.Euler(0,0,0,'YXZ'),ray=new THREE.Raycaster();
const mouse=new THREE.Vector2();
const routeSegment=new THREE.Object3D();
const clamp=THREE.MathUtils.clamp;
const lerp=THREE.MathUtils.lerp;
const ease=t=>t*t*(3-2*t);
const chapterDuration=2.6, chapterHold=.55;
// Model-space targets and distances keep the active mechanism legible.
const chapterViews={
  'ST-01':[[-.63,1.37,-.66,5.9],[-.41,1.99,-.76,6.5],[.24,2.30,-.76,5.9]],
  'DP-02':[[-.34,1.37,-.70,5.2],[.53,1.60,-.80,5.3],[.02,1.35,-.71,5.1]],
  'ET-04':[[.18,1.44,-.70,5.0],[.64,1.69,-.67,5.2],[-.81,1.53,.06,3.7]],
  'IN-05':[[.51,1.44,-.67,5.1],[.66,1.61,-.65,3.8],[.93,1.56,-.13,4.4]],
  'TE-06':[[.62,1.36,-.67,4.8],[.67,1.51,-.66,3.8],[-.15,1.66,-.68,5.6]],
  'WC-07':[[.16,1.31,-.68,5.2],[.66,1.45,-.65,4.3],[.71,1.36,-.64,4.2]],
  'CT-08':[[-.67,1.39,-.59,4.3],[.13,1.51,-.80,5.3],[.84,1.38,-.64,4.3]],
  'IM-09':[[-1.16,1.83,-.84,4.4],[-.28,1.70,-.79,5.0],[.47,1.41,-.70,4.7]],
  'CP-10':[[.63,1.43,-.65,4.5],[.58,1.40,-.67,4.6],[-.70,1.33,-.68,4.3]],
  'PK-11':[[-.69,1.36,-.65,4.6],[-.70,1.48,-.65,4.4],[.12,1.47,-.64,5.8]],
  'FT-12':[[-.58,1.43,-.69,5.0],[.06,1.43,-.74,4.7],[.47,1.43,-.70,5.1]],
};
let frame=0,lastFrame=0,elapsed=0,lastText=-1;
let mode='walk',playing=!reduced.matches,following=false,focused=-1,lot=0;
const itineraryRows=[];
let activeVisit=-1;
let inspection=null,detailScene;
let facilityDeck='stack',facilitySystem='';
let yaw=0,pitch=0,pointer=null;
let scene,renderer,camera,orbit,model,transportPath;
let stationButtons=[],lotStates=[],toolStates=[];
let disposed=false,contextLost=false;
let resizeObserver;

function setPressed(element,value){
  element.setAttribute('aria-pressed',String(value));
}
function setText(element,text){
  if(element.textContent!==text)element.textContent=text;
}
function invalidate(){
  if(!frame&&!document.hidden&&!disposed&&!contextLost)frame=requestAnimationFrame(draw);
}
function updateProjection(){
  // Fit the wide utility floors without hitting OrbitControls' distance cap.
  camera.zoom=mode==='facility'?Math.min(1,camera.aspect/1.18):1;
  camera.updateProjectionMatrix();
}
function reset(){
  if(inspection){
    const fit=Math.max(1,1.04/camera.aspect);
    const {index,step,machine}=inspection;
    const assembly=machine.assemblies.find(item=>item.id===machine.assemblyFocus);
    if(assembly){
      orbit.target.fromArray(assembly.aim);
      point.fromArray(assembly.direction);
    }else if(index===2){
      const targets=[[1.66,1.19,-.56],[.05,1.93,-.69],[.04,1.92,-.52]];
      const offsets=[[.52,1.30,2.76],[1.05,1.25,7.9],[.38,1.77,8.10]];
      orbit.target.fromArray(targets[step]);
      point.fromArray(offsets[step]);
    }else if(inspection.assemblyOverview){
      orbit.target.set(-.12,1.80,-.73);
      point.set(3.2,2.24,5.92);
    }else{
      const [x,y,z,distance]=chapterViews[stations[index].id][step];
      orbit.target.set(x,y,z);
      point.set(.44,.45,.77).setLength(distance);
    }
    camera.position.copy(orbit.target).add(point.multiplyScalar(fit));
    orbit.update();
  }else if(mode==='walk'){
    yaw=.085;pitch=-.025;
    camera.position.set(.15,1.68,24.9);
    orientation();
  }else if(mode==='facility'){
    const deck=decks.find(item=>item.id===facilityDeck);
    orbit.target.set(0,deck.id==='stack'?-2.1:deck.y+.75,0);
    point.fromArray(deck.id==='stack'?[68,12,29]:[39,30,43]);
    camera.position.copy(orbit.target).add(point);
    orbit.update();
  }else{
    const fit=Math.max(1,1.18/camera.aspect);
    camera.position.set(36*fit,35*fit,43*fit);
    orbit.target.set(0,.2,0);
    orbit.update();
  }
  invalidate();
}
function selectMode(next){
  mode=next;following=false;
  pressed.clear();touches.clear();
  stage.dataset.mode=mode;
  const facilities=mode==='facility';
  orbit.enabled=mode!=='walk';
  model.ceiling.visible=mode==='walk';
  model.yard.visible=!facilities;
  model.hall.visible=!facilities||facilityDeck==='stack'||facilityDeck==='clean';
  model.facilities.root.visible=facilities;
  $('facilities').hidden=!facilities;
  $('stations').hidden=facilities;
  $('lot-panel').hidden=facilities;
  $('selection').hidden=facilities||focused<0;
  $('motion').hidden=mode!=='walk';
  $('reticle').hidden=mode!=='walk';
  $('hint').textContent=mode==='walk'?'WASD 移动 · 拖动环视':'拖动旋转 · 滚轮缩放';
  setPressed($('walk'),mode==='walk');
  setPressed($('overview'),mode==='overview');
  setPressed($('facility'),facilities);
  setPressed($('follow'),false);
  camera.fov=mode==='walk'?64:43;
  updateProjection();
  if(lotStates.length)updateText();
  reset();
}
function selectFacility(deck,system=''){
  const changedDeck=facilityDeck!==deck;
  facilityDeck=deck;
  facilitySystem=system;
  $('deck').value=deck;
  [...$('systems').children].forEach(button=>setPressed(button,button.dataset.system===system));
  $('system-detail').textContent=systems.find(item=>item.id===system)?.detail||'';
  model.facilities.show(deck,system);
  if(mode!=='facility'||!system||changedDeck)selectMode('facility');
  else {
    model.hall.visible=true;
    invalidate();
  }
}
function pause(next){
  playing=!next;
  if(playing&&inspection)inspection.still=false;
  const button=$('pause'),label=playing?'暂停模拟':'播放模拟';
  button.replaceChildren(viewerIcon(playing?'pause':'play'));
  button.setAttribute('aria-label',label);button.title=label;
  setPressed(button,!playing);
  stage.dataset.playing=String(playing);
  invalidate();
}
function orientation(){
  viewEuler.set(pitch,yaw,0);
  camera.quaternion.setFromEuler(viewEuler);
}
function lookAt(x,y,z){
  point.set(x,y,z).sub(camera.position);
  yaw=Math.atan2(-point.x,-point.z);
  pitch=Math.atan2(point.y,Math.hypot(point.x,point.z));
  orientation();
}
function walk(dt){
  const active=key=>pressed.has(key)||[...touches.values()].includes(key);
  const forward=Number(active('KeyW'))-Number(active('KeyS'));
  const sideways=Number(active('KeyD'))-Number(active('KeyA'));
  const turn=Number(active('ArrowLeft'))-Number(active('ArrowRight'));
  const tilt=Number(active('ArrowUp'))-Number(active('ArrowDown'));
  if(turn||tilt){
    yaw+=turn*dt*1.7;pitch=clamp(pitch+tilt*dt*1.45,-1.23,1.23);
    orientation();
  }
  if(!forward&&!sideways)return;
  movement.set(sideways,0,-forward).normalize().applyAxisAngle(THREE.Object3D.DEFAULT_UP,yaw).multiplyScalar(dt*3.2);
  const canStand=(x,z)=>Math.abs(x)<=floorLimit.x&&Math.abs(z)<=floorLimit.z&&
    !model.blocks.some(b=>x>b.minX-.27&&x<b.maxX+.27&&z>b.minZ-.27&&z<b.maxZ+.27);
  const p=camera.position;
  if(canStand(p.x+movement.x,p.z))p.x+=movement.x;
  if(canStand(p.x,p.z+movement.z))p.z+=movement.z;
}
function animateFab(){
  lotStates=runs.map(run=>routeView(route,run));
  toolStates=stations.map((_,i)=>lotStates.findIndex(s=>s.step===i&&!s.transfer));
  lotStates.forEach((s,index)=>{
    const pod=model.pods[index];
    pod.trolley.position.set(s.x,4.07,s.z);
    pod.trolley.rotation.y=s.heading;
    pod.carrier.visible=!s.empty;
    pod.carrier.position.y=-s.lowering;
    const length=s.lowering-.59;
    pod.hoist.visible=!s.empty&&length>0;
    pod.hoist.position.y=-.28-length/2;
    pod.hoist.scale.y=Math.max(.01,length);
    model.trays[index].visible=s.packages;
    model.trays[index].position.z=s.packageZ;
  });
  model.machines.forEach((machine,i)=>{
    const busy=toolStates[i]>=0;
    const state=lotStates[toolStates[i]];
    const local=state?.local||0;
    const handling=busy&&local>=1.15&&local<4.85;
    if(inspection?.machine!==machine){
      const step=local<2.25?0:local<3.75?1:2;
      const t=step===0?(local-1.15)/1.10:step===1?(local-2.25)/1.5:(local-3.75)/1.10;
      poseTool(machine,step,ease(clamp(t,0,1)),handling,false,state?.operation);
    }
    machine.lamp.color.setHex(busy?0x62d9a2:0x527a85);
    machine.lamp.emissive.copy(machine.lamp.color);
  });
  model.agents.forEach((agent,index)=>{
    const legs=[20,12,4,-4,-12,-20,-12,-4,4,12,20];
    const clock=(elapsed+index*29)%90;
    const leg=Math.floor(clock/9),local=clock%9;
    const side=Math.sign(agent.x);
    const z=lerp(legs[leg],legs[leg+1],ease(Math.min(local/6,1)))+side*1.45;
    const moving=local<6;
    const atConsole=local<6?0:ease(clamp(Math.min(local-6,9-local)/.72,0,1));
    const x=agent.x+side*atConsole*1.45;
    agent.person.position.set(x,0,z);
    agent.shadow.position.set(x,.008,z);
    agent.person.rotation.y=moving?(legs[leg+1]<legs[leg]?Math.PI:0):(index?Math.PI/2:-Math.PI/2);
    const swing=moving?Math.sin(elapsed*11)*.51:0;
    agent.legs.forEach((part,i)=>{part.rotation.x=i?swing:-swing;});
    agent.arms.forEach((part,i)=>{part.rotation.x=moving?(i?-swing:swing):-atConsole*(.75+Math.sin(elapsed*5+i)*.13);});
  });
}
function updateText(){
  const s=lotStates[lot];
  const status=s.queued?'等待通行':s.transfer?(s.packages?'料盘转运':'晶圆盒转运'):
    s.local<1.15?'正在装载':s.local>=4.85?'正在出站':'加工中';
  setText($('lot-status'),status+' · '+s.destination);
  setText(lotPin,lotNames[lot]);
  const pinLabel=lotNames[lot]+' · '+s.destination;
  if(lotPin.title!==pinLabel){
    lotPin.title=pinLabel;
    lotPin.setAttribute('aria-label',pinLabel);
  }
  $('progress').value=s.phase;
  if(activeVisit!==s.destinationIndex){
    itineraryRows[activeVisit]?.removeAttribute('aria-current');
    activeVisit=s.destinationIndex;
    itineraryRows[activeVisit].setAttribute('aria-current','step');
  }
  setText($('completed'),String(runs.reduce((sum,run)=>sum+run.completed,0)));
  setText($('active'),String(lotNames.length));
  stationButtons.forEach((button,i)=>{
    setText(button.lastChild,toolStates[i]>=0?'运行':'待机');
    button.toggleAttribute('data-lot-destination',mode==='overview'&&i===route[s.destinationIndex].station);
  });
  if(focused>=0){
    const busy=toolStates[focused];
    setText($('tool-status'),busy>=0?'正在处理 '+lotNames[busy]:'等待批次');
  }
}
function selectStation(index){
  focused=index;
  const station=stations[index];
  $('selection').hidden=!station;
  $('tool-name').textContent=station?station.name+' · '+station.id:'';
  stationButtons.forEach((button,i)=>setPressed(button,i===index));
}
function chooseStation(index,move){
  if(inspection?.index===index)return;
  const switching=inspection!==null;
  if(switching)closeInspection(false);
  selectStation(index);
  if(switching){
    openInspection();
  }else if(move){
    const station=stations[index];
    selectMode('walk');
    camera.position.set(Math.sign(station.x)*1.15,1.81,station.z+.74);
    lookAt(station.x,1.55,station.z);
    canvas.focus();
  }
  if(move&&matchMedia('(max-width: 700px)').matches){
    $('selection').scrollIntoView({block:'nearest'});
  }
  if(lotStates.length)updateText();
  invalidate();
}
function pick(x,y){
  if(inspection||mode==='facility')return;
  mouse.set(x,y);
  ray.setFromCamera(mouse,camera);
  const hit=ray.intersectObjects(model.machines.flatMap(machine=>machine.pick),false)[0];
  if(hit)chooseStation(model.machines.findIndex(machine=>machine.pick.includes(hit.object)),false);
}
function setInspectionControls(open){
  for(const id of ['walk','overview','facility','reticle','motion','lot-panel','open-tool','tool-status']){
    $(id).hidden=open;
  }
  for(const id of ['close-tool','process','play-cycle'])$(id).hidden=!open;
  if(!open){
    $('motion').hidden=mode!=='walk';
    $('reticle').hidden=mode!=='walk';
  }
  const hint=open?'拖动旋转 · 滚轮缩放 · Esc 返回':'';
  if(hint)$('hint').textContent=hint;
  canvas.setAttribute('aria-label',open?'设备剖视，拖动旋转，滚轮缩放，Esc 返回洁净室':
    '洁净室，拖动环视，WASD 移动，方向键转向，回车查看设备');
}
function showStep(index,assemblyOverview=false){
  if(!inspection)return;
  inspection.step=index;
  inspection.assemblyOverview=assemblyOverview;
  inspection.time=0;
  inspection.still=!playing;
  stage.dataset.processStep=String(index);
  [...$('steps').children].forEach((button,i)=>setPressed(button,i===index));
  $('step-detail').textContent=stations[inspection.index].steps[index][1];
  reset();
  invalidate();
}
function selectAssembly(id){
  const {machine}=inspection;
  const part=machine.assemblies.find(item=>item.id===id);
  machine.assemblyFocus=part?.id||'';
  $('assembly').value=machine.assemblyFocus;
  const count=part?.count??machine.assemblies.reduce((sum,item)=>sum+item.count,0);
  $('assembly-detail').textContent=part?part.description+' '+count+' 个建模部件':count+' 个建模部件';
  if(part){
    inspection.sequence=false;
    showStep(part.step);
  }
}
function returnInspectedMachine(machine){
  machine.cover.position.set(0,0,0);
  machine.cover.rotation.set(0,0,0);
  machine.cover.visible=true;
  machine.label.visible=true;
  machine.mount.add(machine.root);
}
function showInspectedMachine(stationIndex,routeIndex){
  const visit=route[routeIndex],machine=model.machines[stationIndex];
  machine.loadAssemblies();
  if(inspection.machine)returnInspectedMachine(inspection.machine);
  Object.assign(inspection,{machine,index:stationIndex,routeIndex,opening:0,sequence:!visit});
  selectStation(stationIndex);
  machine.label.visible=false;
  detailScene.add(machine.root);
  const station=stations[stationIndex];
  stage.dataset.machine=station.id;
  $('route-nav').hidden=!visit;
  if(visit){
    $('tool-name').textContent=visit.label+' · '+station.id;
    setText($('route-position'),(routeIndex+1)+' / '+route.length);
    $('route-prev').disabled=routeIndex===0;
    $('route-next').disabled=routeIndex===route.length-1;
  }
  $('stations').hidden=!!visit;
  $('assemblies').hidden=machine.assemblies.length===0;
  $('assemblies').open=false;
  if(machine.assemblies.length){
    $('assembly').replaceChildren(new Option('整机',''),...machine.assemblies.map(part=>new Option(part.label,part.id)));
    selectAssembly('');
  }
  $('references').open=false;
  for(const [link,[label,url]] of [['tool-reference',toolReferences[station.id]],['process-reference',processReferences[station.id]]]){
    $(link).textContent=label;
    $(link).href=url;
  }
  const buttons=station.steps.map(([title],index)=>{
    const button=document.createElement('button');
    button.textContent=title;
    button.onclick=()=>{
      inspection.sequence=false;
      if(machine.assemblyFocus)selectAssembly('');
      showStep(index);
    };
    return button;
  });
  $('steps').replaceChildren(...buttons);
  showStep(visit?.chapter??0);
}
function openInspection(routeIndex=-1,opener){
  if(inspection||(routeIndex<0&&focused<0))return;
  const visit=route[routeIndex];
  const panel=$('lot-panel').closest('aside');
  const routeReturn=visit?{
    control:opener??itineraryRows[routeIndex].firstElementChild,focused,panel,
    scrollTop:panel.scrollTop,itineraryTop:$('itinerary').scrollTop,
  }:null;
  inspection={mode,routeReturn,position:camera.position.clone(),rotation:camera.quaternion.clone(),
    orbitTarget:orbit.target.clone(),yaw,pitch,following};
  mode='inspect';following=false;pressed.clear();touches.clear();
  stage.dataset.mode=mode;
  orbit.enabled=true;
  orbit.enablePan=false;
  orbit.minDistance=2.2;orbit.maxDistance=24;
  camera.fov=43;camera.updateProjectionMatrix();
  setInspectionControls(true);
  showInspectedMachine(visit?.station??focused,routeIndex);
  updateText();
  if(matchMedia('(max-width: 700px)').matches)$('selection').scrollIntoView({block:'start'});
  $('close-tool').focus({preventScroll:true});
}
function advanceInspectionVisit(direction,control,alternate){
  if(!inspection?.routeReturn)return;
  const index=inspection.routeIndex+direction;
  const visit=route[index];
  if(!visit)return;
  showInspectedMachine(visit.station,index);
  if(control.disabled)alternate.focus({preventScroll:true});
}
function closeInspection(restoreFocus=true){
  if(!inspection)return;
  const saved=inspection;
  inspection=null;
  returnInspectedMachine(saved.machine);
  orbit.enablePan=true;
  orbit.minDistance=3;orbit.maxDistance=95;
  if(saved.routeReturn)selectStation(saved.routeReturn.focused);
  selectMode(saved.mode);
  camera.position.copy(saved.position);
  orbit.target.copy(saved.orbitTarget);
  yaw=saved.yaw;pitch=saved.pitch;
  if(mode==='overview')orbit.update();
  camera.quaternion.copy(saved.rotation);
  following=saved.following;
  setPressed($('follow'),following);
  setInspectionControls(false);
  $('route-nav').hidden=true;
  delete stage.dataset.machine;
  delete stage.dataset.processStep;
  delete stage.dataset.coverLift;
  delete stage.dataset.processMotion;
  animateFab();
  updateText();
  drawLotRoute();
  if(restoreFocus){
    if(saved.routeReturn){
      const {control,panel,scrollTop,itineraryTop}=saved.routeReturn;
      panel.scrollTop=scrollTop;
      $('itinerary').scrollTop=itineraryTop;
      control.focus({preventScroll:true});
    }else $('open-tool').focus({preventScroll:true});
  }
  invalidate();
}
function drawInspection(dt){
  const {machine}=inspection;
  inspection.opening=reduced.matches?1:Math.min(1,inspection.opening+dt*2.3);
  const lift=ease(inspection.opening);
  const nx=inspection.index===2;
  machine.cover.position.set(-1.28*lift,(nx?2.4:1.03)*lift,-1.04*lift);
  machine.cover.rotation.z=.11*lift;
  machine.cover.visible=!nx||lift<.9;
  if(playing&&inspection.opening===1)inspection.time+=dt;
  if(inspection.time>=chapterDuration+chapterHold){
    if(inspection.sequence){
      const next=(inspection.step+1)%stations[inspection.index].steps.length;
      showStep(next);
    }else{
      inspection.time=0;
    }
  }
  const {step}=inspection;
  const motion=inspection.still?(nx&&step===0?.69:1):ease(Math.min(1,inspection.time/chapterDuration));
  poseTool(machine,step,motion,true,true);
  stage.dataset.coverLift=lift.toFixed(3);
  stage.dataset.processMotion=motion.toFixed(3);
}
function frameLot(){
  const s=lotStates[lot];
  orbit.target.set(s.packages?6.91:s.x,s.packages?1.4:2.5,s.packages?s.packageZ:s.z);
  camera.position.copy(orbit.target).add(point.set(9,9,11).multiplyScalar(Math.max(1,.9/camera.aspect)));
  orbit.update();
}
function follow(){
  const next=!following;
  if(next)selectMode('overview');
  following=next;
  setPressed($('follow'),following);
  if(following)frameLot();
  invalidate();
}
function drawLotRoute(){
  const s=lotStates[lot];
  if(mode!=='overview'){
    transportPath.visible=false;
    lotPin.hidden=true;
    return;
  }
  const points=remainingTransportPath(route,runs[lot],s);
  let count=0;
  for(let i=1;i<points.length;i++){
    const [x,y,z]=points[i-1], [nextX,,nextZ]=points[i];
    const dx=nextX-x,dz=nextZ-z;
    const length=Math.hypot(dx,dz);
    if(length<1e-7)continue;
    routeSegment.position.set(x+dx/2,y,z+dz/2);
    routeSegment.rotation.y=Math.atan2(dx,dz);
    routeSegment.scale.z=length;
    routeSegment.updateMatrix();
    transportPath.setMatrixAt(count++,routeSegment.matrix);
  }
  transportPath.visible=count>0;
  transportPath.count=count;
  if(count)transportPath.instanceMatrix.needsUpdate=true;
  camera.updateMatrixWorld();
  point.set(s.packages?6.91:s.x,s.packages?1.67:4.48,s.packages?s.packageZ:s.z).project(camera);
  const left=(point.x+1)*stage.clientWidth/2,top=(1-point.y)*stage.clientHeight/2;
  lotPin.hidden=point.z<=-1||point.z>=1||left<52||left>stage.clientWidth-52||top<52||top>stage.clientHeight-8;
  if(lotPin.hidden)return;
  lotPin.style.left=Math.round(left)+'px';
  lotPin.style.top=Math.round(top)+'px';
  lotPin.hidden=false;
}
function draw(now){
  frame=0;
  if(disposed||contextLost||document.hidden||$('visit').open)return;
  const dt=lastFrame?Math.min(.05,(now-lastFrame)/1000):0;
  lastFrame=now;
  if(mode==='walk')walk(dt);
  if(inspection){
    drawInspection(dt);
  }else{
    if(playing){
      elapsed+=dt;
      tickRoutes(route,runs,dt);
    }
    animateFab();
  }
  if(mode==='facility')model.facilities.tick(elapsed,facilitySystem);
  if(following){
    const s=lotStates[lot];
    target.copy(orbit.target).lerp(point.set(s.packages?6.91:s.x,s.packages?1.4:2.5,s.packages?s.packageZ:s.z),1-Math.exp(-dt*5));
    camera.position.add(point.copy(target).sub(orbit.target));
    orbit.target.copy(target);orbit.update();
  }
  drawLotRoute();
  renderer.render(inspection?detailScene:scene,camera);
  stage.dataset.camera=camera.position.toArray().map(value=>value.toFixed(3)).join(',');
  stage.dataset.pods=lotStates.map(s=>s.x.toFixed(2)+','+s.z.toFixed(2)+','+s.lowering.toFixed(2)).join(';');
  stage.dataset.agentPositions=model.agents.map(a=>a.person.position.z.toFixed(2)).join(',');
  stage.dataset.workingWafers=String(model.machines.filter(machine=>machine.wafer.visible).length);
  stage.dataset.facility=mode==='facility'?facilityDeck:'';
  stage.dataset.system=mode==='facility'?facilitySystem:'';
  stage.dataset.drawCalls=String(renderer.info.render.calls);
  stage.dataset.triangles=String(renderer.info.render.triangles);
  stage.dataset.buffer=renderer.domElement.width+'x'+renderer.domElement.height;
  if(now-lastText>220||activeVisit!==lotStates[lot].destinationIndex){updateText();lastText=now;}
  if(playing||pressed.size||touches.size||inspection&&inspection.opening<1)invalidate();
  if(!frame)lastFrame=0;
}
function bind(){
  $('walk').onclick=()=>{selectMode('walk');canvas.focus();};
  $('overview').onclick=()=>selectMode('overview');
  $('facility').onclick=()=>selectFacility('stack');
  for(const deck of decks)$('deck').add(new Option(deck.name,deck.id));
  $('deck').onchange=()=>selectFacility($('deck').value);
  for(const system of systems){
    const button=document.createElement('button');
    button.dataset.system=system.id;button.textContent=system.name;
    button.onclick=()=>selectFacility('stack',facilitySystem===system.id?'':system.id);
    $('systems').append(button);
  }
  $('reset').onclick=()=>{following=false;setPressed($('follow'),false);reset();};
  $('pause').onclick=()=>pause(playing);
  $('open-tool').onclick=()=>openInspection();
  // Mount only the requested cutaway. Keep the route, camera and lot in this frame.
  const visit=$('visit');
  $('cutaway').onclick=()=>{
    const id=stage.dataset.machine;
    if(!inspection||!id||visit.open)return;
    const child=document.createElement('iframe');
    child.title=id+' · 机械剖视';
    child.src='./equipment.html?inspect='+encodeURIComponent(id);
    const receive=event=>{
      if(event.origin!==location.origin||event.source!==child.contentWindow)return;
      if(event.data==='moontown:cutaway-ready')$('visit-close').hidden=true;
      if(event.data==='moontown:close-cutaway')visit.close();
    };
    addEventListener('message',receive);
    visit.addEventListener('close',()=>{
      removeEventListener('message',receive);
      child.remove();
      $('visit-close').hidden=false;
      lastFrame=0;
      invalidate();
      $('cutaway').focus({preventScroll:true});
    },{once:true});
    pressed.clear();touches.clear();
    visit.append(child);
    visit.showModal();
  };
  $('visit-close').onclick=()=>visit.close();
  lotPin.onclick=()=>openInspection(lotStates[lot].destinationIndex,lotPin);
  $('close-tool').onclick=()=>closeInspection();
  const previous=$('route-prev'),next=$('route-next');
  previous.onclick=()=>advanceInspectionVisit(-1,previous,next);
  next.onclick=()=>advanceInspectionVisit(1,next,previous);
  $('play-cycle').onclick=()=>{
    if(!inspection)return;
    if(inspection.machine.assemblyFocus)selectAssembly('');
    inspection.sequence=true;
    showStep(0);
    if(!playing)pause(false);
  };
  $('assembly').onchange=()=>{
    if(!inspection)return;
    selectAssembly($('assembly').value);
    if(!$('assembly').value){
      inspection.sequence=false;
      showStep(1,true);
    }
  };
  $('follow').onclick=follow;
  $('lot').onchange=()=>{
    lot=Number($('lot').value);
    if(following)frameLot();
    updateText();invalidate();
  };
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&visit.open){event.preventDefault();visit.close();return;}
    if(event.key==='Escape'&&inspection){
      event.preventDefault();
      closeInspection();
    }
  });
  for(const [index,name] of lotNames.entries())$('lot').add(new Option(name,String(index)));
  let section='',list;
  for(const [index,visit] of route.entries()){
    if(visit.section!==section){
      section=visit.section;
      const title=document.createElement('h3');title.textContent=section;
      list=document.createElement('ol');list.start=index+1;
      $('itinerary').append(title,list);
    }
    const step=document.createElement('li');
    const button=document.createElement('button');
    button.type='button';
    button.textContent=visit.label;
    button.onclick=()=>openInspection(index);
    step.append(button);
    list.append(step);itineraryRows.push(step);
  }
  stationButtons=stations.map((s,index)=>{
    const button=document.createElement('button'),status=document.createElement('small');
    button.append(s.name,status);setPressed(button,false);
    button.onclick=()=>chooseStation(index,true);
    $('stations').append(button);
    return button;
  });
  const keys=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown']);
  canvas.addEventListener('keydown',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey)return;
    if(event.code==='Home'){event.preventDefault();$('reset').click();return;}
    if(event.code==='Enter'){event.preventDefault();pick(0,0);return;}
    if(mode==='walk'&&keys.has(event.code)){
      event.preventDefault();pressed.add(event.code);invalidate();
    }
  });
  addEventListener('keyup',event=>pressed.delete(event.code));
  canvas.addEventListener('blur',()=>pressed.clear());
  addEventListener('blur',()=>{pressed.clear();touches.clear();});
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary)return;
    canvas.focus({preventScroll:true});
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY,distance:0};
    if(mode==='walk')canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
    if(pointer?.id!==e.pointerId)return;
    const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
    pointer.x=e.clientX;pointer.y=e.clientY;pointer.distance+=Math.hypot(dx,dy);
    if(mode==='walk'){
      yaw-=dx*.0042;pitch=clamp(pitch-dy*.0042,-1.23,1.23);
      orientation();invalidate();
    }
  });
  canvas.addEventListener('pointerup',e=>{
    if(pointer?.id!==e.pointerId)return;
    if(pointer.distance<6){
      const bounds=canvas.getBoundingClientRect();
      pick(2*(e.clientX-bounds.left)/bounds.width-1,1-2*(e.clientY-bounds.top)/bounds.height);
    }
    pointer=null;
  });
  for(const type of ['pointercancel','lostpointercapture'])canvas.addEventListener(type,()=>{pointer=null;});
  for(const button of $('motion').querySelectorAll('button')){
    button.addEventListener('pointerdown',e=>{
      e.preventDefault();button.setPointerCapture(e.pointerId);
      touches.set(e.pointerId,button.dataset.move);invalidate();
    });
    for(const type of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(type,e=>touches.delete(e.pointerId));
  }
  if(parent!==self){
    $('gallery').hidden=true;
    $('return').hidden=false;
    const leave=()=>parent.postMessage('moontown:close-fab',location.origin);
    $('return').onclick=leave;
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&!event.defaultPrevented)leave();
    });
    parent.postMessage('moontown:fab-controls-ready',location.origin);
  }
  document.addEventListener('visibilitychange',()=>{
    pressed.clear();touches.clear();lastFrame=0;
    if(document.hidden){cancelAnimationFrame(frame);frame=0;}else invalidate();
  });
  reduced.addEventListener('change',event=>{if(event.matches){following=false;setPressed($('follow'),false);pause(true);}});
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();contextLost=true;cancelAnimationFrame(frame);frame=0;
    $('loading').hidden=false;$('loading').textContent='图形上下文丢失，请重新打开。';
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    contextLost=false;$('loading').hidden=true;lastFrame=0;invalidate();
  });
  addEventListener('pagehide',event=>{
    if(event.persisted)return;
    disposed=true;cancelAnimationFrame(frame);resizeObserver.disconnect();orbit.dispose();renderer.dispose();
    transportPath.geometry.dispose();transportPath.material.dispose();transportPath.dispose();
  });
}
function start(){
  initViewerUI();
  renderer=new THREE.WebGLRenderer({canvas,antialias:!compactGraphics,powerPreference:'high-performance'});
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.07;
  scene=new THREE.Scene();
  scene.background=new THREE.Color(0xc7e1e6);
  scene.fog=new THREE.Fog(0xd5e9eb,60,130);
  scene.add(new THREE.HemisphereLight(0xe1f5ff,0xb5bcb3,2.25));
  const key=new THREE.DirectionalLight(0xfff5e4,2.1);
  key.position.set(-7,16,7);scene.add(key);
  const fill=new THREE.DirectionalLight(0x97cadf,.65);
  fill.position.set(9,6,-7);scene.add(fill);
  detailScene=new THREE.Scene();
  detailScene.background=new THREE.Color(0xe0ecef);
  detailScene.fog=new THREE.Fog(detailScene.background,11,38);
  for(const light of scene.children)detailScene.add(light.clone());
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(180,180),new THREE.MeshStandardMaterial({color:0xd3e0e2,roughness:.84}));
  floor.rotation.x=-Math.PI/2;detailScene.add(floor);
  model=buildFab();scene.add(model.root);
  const geometry=new THREE.BoxGeometry(.24,.032,1);
  const material=new THREE.MeshBasicMaterial({color:0xffb84f,toneMapped:false});
  transportPath=new THREE.InstancedMesh(geometry,material,5);
  transportPath.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  transportPath.frustumCulled=false;
  scene.add(transportPath);
  camera=new THREE.PerspectiveCamera(64,1,.07,170);
  orbit=new OrbitControls(camera,canvas);
  orbit.minDistance=3;orbit.maxDistance=95;orbit.maxPolarAngle=Math.PI*.49;
  orbit.target.set(0,.2,0);orbit.addEventListener('change',invalidate);
  bind();
  const resize=()=>{
    const w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    resizeScene(renderer,w,h,1.5);
    camera.aspect=w/h;updateProjection();invalidate();
  };
  resizeObserver=new ResizeObserver(resize);
  resizeObserver.observe(stage);
  resize();selectMode('walk');pause(!playing);animateFab();updateText();
  $('loading').hidden=true;stage.dataset.ready='true';
  if(parent===self)canvas.focus({preventScroll:true});
  invalidate();
}
try{start();}catch(error){
  console.error(error);
  $('loading').hidden=false;$('loading').textContent='无法载入晶圆厂，请检查三维图形支持后重试。';
}
