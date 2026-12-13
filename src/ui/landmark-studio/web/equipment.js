import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { initViewerUI, viewerIcon } from './viewer-ui.js';
import { buildCampus, inspectionRoom } from './equipment-campus.js';

const get = id => document.getElementById('equipment-' + id);
const stage = get('stage');
const canvas = get('canvas');
const markers = get('markers');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
initViewerUI();

function environment(background) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(background);
  const sun = new THREE.DirectionalLight(0xfff1d8, 2.25);
  sun.position.set(-25, 38, 20);
  scene.add(new THREE.HemisphereLight(0xeef8ff, 0x9eab91, 2), sun);
  return scene;
}

try {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const onContextLost = event => {
    event.preventDefault();
    get('loading').textContent = '三维场景已暂停，请刷新后重试。';
    get('loading').hidden = false;
  };
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', () => {
    get('loading').hidden = true;
    invalidate();
  });

  const visitRoom = window.parent !== window && inspectionRoom(new URLSearchParams(location.search).get('inspect'));
  const campusScene = visitRoom ? null : environment(0xdceae1);
  const campus = visitRoom ? { rooms:[] } : buildCampus(campusScene);
  let workshopScene;
  let workshop;
  let equipmentRecord;
  let room = visitRoom || campus.rooms[0];
  let world = 'campus';
  let view = 'overview';
  let time = 0;
  let playing = false;
  let following = false;
  let currentStep = -1;
  let workshopId;
  let navigation = 0;
  let appliedHash = null;
  let cameraGoal;
  let dirty = true;
  let frameId = 0;
  let lastFrame = 0;
  let inspection = null;
  let inspectionPending = false;
  const inspectedModels = new Map();
  const keys = new Set();
  const angle = new THREE.Euler(0, 0, 0, 'YXZ');
  const projected = new THREE.Vector3();
  const targetDelta = new THREE.Vector3();
  const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const pointerNdc = new THREE.Vector2();
  const point = new THREE.Vector3();
  const ray = new THREE.Raycaster();
  const camera = new THREE.PerspectiveCamera(39, 1, .08, 250);
  const controls = new OrbitControls(camera, canvas);
  controls.minDistance = 5;
  controls.maxDistance = 185;
  controls.maxPolarAngle = Math.PI / 2 - .12;
  controls.zoomSpeed = .9;
  controls.addEventListener('change', invalidate);
  controls.addEventListener('start', () => {
    following = false;
    cameraGoal = undefined;
  });

  const roomButtons = new Map();
  const campusMarkers = [];
  const workshopMarkers = [];
  const stepButtons = [];

  function marker(name, position, action) {
    const button = document.createElement('button');
    button.textContent = name;
    button.addEventListener('click', action);
    return { button, position };
  }

  for (const entry of campus.rooms) {
    const button = document.createElement('button');
    const swatch = document.createElement('span');
    swatch.className = 'room-dot';
    swatch.style.backgroundColor = new THREE.Color(entry.color).getStyle();
    swatch.setAttribute('aria-hidden', 'true');
    button.append(swatch, entry.name);
    button.dataset.room = entry.id;
    button.addEventListener('click', () => selectRoom(entry, true));
    get('rooms').append(button);
    roomButtons.set(entry.id, button);
    campusMarkers.push(marker(entry.name, entry.position, () => selectRoom(entry, true)));
  }

  function selectRoom(entry, focus) {
    room = entry;
    campusMarkers.forEach((item, index) =>
      item.button.setAttribute('aria-pressed', String(campus.rooms[index] === entry)));
    for (const [id, button] of roomButtons) {
      button.setAttribute('aria-pressed', String(id === entry.id));
    }
    get('room-name').textContent = entry.name;
    get('room-work').textContent = entry.work;
    if (focus) {
      if (view === 'walk') {
        beginWalk(entry.position, true);
      } else {
        const aim = entry.position.clone();
        aim.y = .7;
        setOrbit(aim, new THREE.Vector3(8, 11, 13), true);
      }
    }
    invalidate();
  }

  function setOrbit(target, offset, smooth) {
    controls.enabled = true;
    const destination = target.clone().add(offset);
    if (smooth && !reducedMotion) {
      cameraGoal = { target, destination };
    } else {
      cameraGoal = undefined;
      camera.position.copy(destination);
      controls.target.copy(target);
      controls.update();
    }
    invalidate();
  }

  function setWide(smooth) {
    const offset = world === 'campus'
      ? new THREE.Vector3(43, 57, 68)
      : new THREE.Vector3(18, 24, 38);
    const aim = world === 'campus' ? new THREE.Vector3(2.6, -2.4, 5.5) : new THREE.Vector3();
    if (camera.aspect < 1.2) offset.multiplyScalar(1.2 / Math.max(camera.aspect, .55));
    setOrbit(aim, offset, smooth);
  }

  function frameStep(index, smooth) {
    const aim = workshop.stages[index].position.clone();
    if (view === 'walk') {
      beginWalk(aim, false);
    } else {
      const offset = workshop.stages[index].offset?.clone() ?? new THREE.Vector3(4.5, 2.8, 10.5);
      if (camera.aspect < 1.05) offset.multiplyScalar(1.05 / Math.max(camera.aspect, .55));
      setOrbit(aim, offset, smooth);
    }
  }

  function beginWalk(aim, inCampus) {
    cameraGoal = undefined;
    controls.enabled = false;
    camera.position.set(aim.x, 1.64, inCampus ? Math.min(24, aim.z + 7) : 6);
    camera.lookAt(aim.x, aim.y, aim.z);
    angle.setFromQuaternion(camera.quaternion, 'YXZ');
    invalidate();
  }

  function setView(next) {
    view = next;
    keys.clear();
    following = false;
    get('overview').setAttribute('aria-pressed', String(view === 'overview'));
    get('walk').setAttribute('aria-pressed', String(view === 'walk'));
    get('move').hidden = view !== 'walk';
    get('hint').hidden = view !== 'walk';
    if (view === 'walk') {
      const anchor = world === 'campus' ? room.position : workshop.stages[currentStep].position;
      beginWalk(anchor, world === 'campus');
      canvas.focus({ preventScroll: true });
    } else {
      setWide(false);
    }
  }

  async function loadWorkshop(entry) {
    if (workshopId === entry.id) return {model:workshop, scene:workshopScene};
    const {buildWorkshop,buildDeviceWorkshop,loadManufacturingPlan} = await import('./equipment-workshop.js');
    const scene = environment(0xdbe5e2);
    if (entry.id === 'ST-01') return {model:buildWorkshop(scene),scene};
    const [model,plan] = await Promise.all([
      import('./equipment-cutaway.js').then(module=>module.loadCutaway(entry.id)),
      loadManufacturingPlan(entry.id),
    ]);
    return {model:buildDeviceWorkshop(scene,entry,model,plan),scene};
  }

  function workshopHash(entry) {
    return '#'+entry.id.toLowerCase();
  }

  function bindWorkshop(entry) {
    get('serial').textContent = workshop.serial;
    get('record-title').textContent = '设备履历';
    get('workshop-references').open = false;
    get('workshop-advanced').open = false;
    renderEquipmentRecord();
    const refs = workshop.references ?? [['Daifuku · 洁净室试验线','https://www.daifuku.com/company/news/2026/0403_01/']];
    get('workshop-links').replaceChildren(...refs.map(referenceLink));
    stepButtons.length = workshopMarkers.length = 0;
    const groups = [];
    const names = {assembly:'装配',calibration:'校准',test:'测试',transport:'运输',release:'交付'};
    workshop.stages.forEach((operation,index) => {
      if (workshop.stages[index-1]?.kind!==operation.kind||index===0) {
        const group=document.createElement('div');
        group.setAttribute('role','group');
        group.setAttribute('aria-label',names[operation.kind]);
        groups.push(group);
      }
      const button = document.createElement('button');
      button.textContent = operation.name;
      button.dataset.kind = operation.kind;
      button.addEventListener('click',()=>seek(index));
      stepButtons.push(button);
      groups.at(-1).append(button);
      const position = operation.position.clone().add(new THREE.Vector3(operation.markerX ?? 0,2.45,-.25));
      workshopMarkers.push(marker(operation.name,position,()=>seek(index)));
    });
    get('steps').replaceChildren(...groups);
    get('title').textContent = entry.id === 'ST-01' ? '天车制造车间' : entry.name+'制造车间';
  }

  async function showWorkshop(writeHistory,entry=room) {
    const request = ++navigation;
    get('enter').disabled = true;
    get('loading').textContent = '正在载入车间…';
    get('loading').hidden = false;
    try {
      const [next,{openEquipmentRecord}] = await Promise.all([
        loadWorkshop(entry),import('./equipment-workshop-record.js'),
      ]);
      if (request !== navigation) return;
      if (writeHistory) {
        history.pushState(null, '', workshopHash(entry));
      } else if (location.hash !== workshopHash(entry)) {
        get('loading').hidden = true;
        return;
      }
      workshopId = entry.id;
      workshop = next.model;
      workshopScene = next.scene;
      equipmentRecord = openEquipmentRecord(workshop.serial);
      selectRoom(entry,false);
      bindWorkshop(entry);
      appliedHash = location.hash;
      world = 'workshop';
      view = 'overview';
      get('overview').setAttribute('aria-pressed', 'true');
      get('walk').setAttribute('aria-pressed', 'false');
      get('hint').hidden = true;
      get('move').hidden = true;
      get('back').hidden = false;
      get('play').hidden = false;
      get('plan').hidden = true;
      get('record').hidden = false;
      markers.replaceChildren(...workshopMarkers.map(item => item.button));
      currentStep = -1;
      time = 0;
      following = true;
      const held = workshop.stages.findIndex(step=>step.name===equipmentRecord.pending&&step.fault);
      if(held>=0&&workshop.injectFault(held))time=workshop.stages[held].checkAt;
      else if(equipmentRecord.pending)equipmentRecord.clear();
      setPlaying(!reducedMotion&&time===0);
      updateProduction();
      get('overview').focus({ preventScroll: true });
    } catch (error) {
      if (request!==navigation) return;
      console.error(error);
      get('loading').textContent = '车间载入失败，请再试一次。';
      return;
    } finally {
      if (request===navigation) get('enter').disabled = false;
    }
    get('loading').hidden = true;
  }

  function showCampus(writeHistory) {
    navigation++;
    if (writeHistory) history.pushState(null, '', location.pathname + location.search);
    appliedHash = '';
    world = 'campus';
    playing = false;
    get('title').textContent = '设备制造园区';
    get('back').hidden = true;
    get('play').hidden = true;
    get('record').hidden = true;
    get('plan').hidden = false;
    get('loading').hidden = true;
    get('enter').disabled = false;
    markers.replaceChildren(...campusMarkers.map(item => item.button));
    setView('overview');
    if (writeHistory) get('enter').focus({ preventScroll: true });
  }

  function setPlaying(next) {
    playing = next;
    const label = playing ? '暂停演示' : '播放演示';
    const button = get('play');
    button.setAttribute('aria-label', label);
    button.title = label;
    button.replaceChildren(viewerIcon(playing ? 'pause' : 'play'));
    lastFrame = 0;
    invalidate();
  }

  function seek(index) {
    const operation = workshop.stages[index];
    time = operation.previewAt ?? operation.start;
    setPlaying(false);
    following = view === 'overview';
    updateProduction();
    frameStep(currentStep, false);
  }

  function updateProduction() {
    const pose = workshop.animate(time);
    const next = pose.stage;
    const complete = pose.completed === workshop.stages.length && pose.loaded;
    if (next !== currentStep) {
      currentStep = next;
      stepButtons.forEach((button, index) => {
        if (index === next) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
        button.setAttribute('aria-pressed', String(index === next));
      });
      const steps=get('steps');
      const rowBounds=stepButtons[next].getBoundingClientRect();
      const listBounds=steps.getBoundingClientRect();
      if(rowBounds.bottom>listBounds.bottom)steps.scrollTop+=rowBounds.bottom-listBounds.bottom;
      else if(rowBounds.top<listBounds.top)steps.scrollTop-=listBounds.top-rowBounds.top;
      if (following) frameStep(next, time > 0);
    }
    if (pose.blocked) time=pose.time;
    get('progress').value = Math.round(time / workshop.duration * 1000);
    const status = pose.status ?? (complete ? '接盒完成 · 已通过试验线验收' : workshop.stages[next].detail);
    if (get('current').textContent !== status) get('current').textContent = status;
    const reading = get('reading');
    reading.hidden = !pose.reading;
    const acceptance = pose.reading ? (pose.reading.passed?'pass':'fail') : 'pending';
    if (pose.reading) {
      const {label,value,limit,unit,passed}=pose.reading;
      const decimals=limit===0?Number.isInteger(value)?0:3:Math.max(0,Math.min(6,Math.ceil(-Math.log10(limit))+1));
      const measured=Number.isFinite(value)?value.toFixed(decimals):'超出量程';
      const text=`${label} ${measured}${unit?' '+unit:''} · ≤${limit} · ${passed?'通过':'未通过'}`;
      if (reading.textContent!==text) reading.textContent=text;
      reading.dataset.result=acceptance;
    }
    stage.dataset.stage = String(next);
    stage.dataset.stageKind = workshop.stages[next].kind;
    stage.dataset.acceptance = acceptance;
    stage.dataset.time = time.toFixed(2);
    stage.dataset.complete = String(complete);
    stage.dataset.loaded = String(pose.loaded);
    stage.dataset.workshop = workshopId;
    stage.dataset.pallet = workshop.pallet ? coordinates(workshop.pallet) : '';
    updateEquipmentRecord(pose,complete);
    if ((complete||pose.blocked) && playing) setPlaying(false);
    if (workshop.trolley) stage.dataset.trolley = coordinates(workshop.trolley);
    if (workshop.foup) stage.dataset.foup = coordinates(workshop.foup);
    if (workshop.agents) stage.dataset.agents = workshop.agents.map(coordinates).join(';');
    return pose;
  }

  function renderEquipmentRecord() {
    const labels={failed:'未通过',repair:'工装复位',retest:'复测',release:'交付'};
    const rows=equipmentRecord.entries.toReversed().map(entry=>{
      const row=document.createElement('li');
      row.dataset.entry=entry.type;
      row.textContent=`${labels[entry.type]} · ${entry.stage}`;
      if(entry.reading){
        const {value,limit,unit,passed}=entry.reading;
        const output=document.createElement('small');
        output.textContent=`${Number.isFinite(value)?Number(value.toPrecision(4)):'超出量程'} ${unit??''} / ≤${limit} · ${passed?'通过':'未通过'}`;
        row.append(output);
      }
      if(typeof entry.at==='string')row.title=new Date(entry.at).toLocaleString();
      return row;
    });
    get('history').replaceChildren(...rows);
    get('history').hidden=rows.length===0;
  }

  function updateEquipmentRecord(pose,complete) {
    const step=workshop.stages[pose.stage];
    if(pose.blocked&&equipmentRecord.add('failed',step.name,pose.reading))renderEquipmentRecord();
    if(complete&&equipmentRecord.add('release',step.name))renderEquipmentRecord();
    const pending=equipmentRecord.pending;
    stage.dataset.rework=pending?'held':equipmentRecord.entries.some(entry=>entry.type==='retest')?'retested':'idle';
    get('retest').hidden=!pending;
    get('inject-fault').disabled=Boolean(pending)||!step.fault||!pose.reading?.passed;
  }

  function coordinates(object) {
    object.getWorldPosition(point);
    return point.toArray().map(value => value.toFixed(3)).join(',');
  }

  function referenceLink([label,url]) {
    const link = document.createElement('a');
    link.textContent = label;
    link.href = url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    return link;
  }

  function replay() {
    seek(0);
    setPlaying(true);
  }

  function aimInspection(target, wide=false, view) {
    let distance = wide ? 1 : .74;
    distance *= 1.15 / Math.min(1.15, camera.aspect);
    const offset = view?.clone() ?? new THREE.Vector3(wide ? 5.4 : 3.6, wide ? 3.5 : 2.15, wide ? 9.8 : 7.8);
    setOrbit(target, offset.multiplyScalar(distance), false);
  }

  function aimInspectionShell() {
    const {shell} = inspection.model;
    const bounds = new THREE.Box3().setFromObject(shell);
    const center = bounds.getCenter(new THREE.Vector3());
    const direction = new THREE.Vector3(...(shell.userData.inspectionDirection ?? [-.38,.22,1])).normalize();
    const right = new THREE.Vector3(0,1,0).cross(direction).normalize();
    const up = direction.clone().cross(right);
    const vertical = Math.tan(THREE.MathUtils.degToRad(camera.fov/2)) / 1.14;
    const horizontal = vertical * camera.aspect;
    const corner = new THREE.Vector3();
    let distance = controls.minDistance;
    for (const x of [bounds.min.x,bounds.max.x]) {
      for (const y of [bounds.min.y,bounds.max.y]) {
        for (const z of [bounds.min.z,bounds.max.z]) {
          corner.set(x,y,z).sub(center);
          const extent = Math.max(Math.abs(corner.dot(right))/horizontal,Math.abs(corner.dot(up))/vertical);
          distance = Math.max(distance,corner.dot(direction)+extent);
        }
      }
    }
    setOrbit(center,direction.multiplyScalar(distance),false);
  }

  function updateInspection() {
    if (!inspection) return;
    const { model, index, operation, phase } = inspection;
    if (model.shell.visible) model.animate(index,'assemble',1);
    else model.animate(index, operation, phase);
    get('phase').value = String(Math.round(phase * 100));
    stage.dataset.assembly = String(index);
    stage.dataset.operation = operation;
  }

  function playInspection(active) {
    if (!inspection) return;
    inspection.playing = active;
    const button = get('cycle');
    const label = active ? '暂停动作' : '播放动作';
    button.setAttribute('aria-label', label);
    button.title = label;
    button.replaceChildren(viewerIcon(active ? 'pause' : 'play'));
    lastFrame = 0;
    invalidate();
  }

  function setInspectionShell(visible) {
    if (!inspection || inspection.model.shell.visible === visible) return;
    if (visible) {
      inspection.partView = { target:controls.target.clone(), position:camera.position.clone() };
      playInspection(false);
    }
    inspection.model.shell.visible = visible;
    get('shell').setAttribute('aria-pressed', String(visible));
    updateInspection();
    if (visible) aimInspectionShell();
    else {
      const {target,position} = inspection.partView;
      setOrbit(target,position.sub(target),false);
    }
  }

  function selectAssembly(index, focusCamera) {
    if (!inspection) return;
    setInspectionShell(false);
    const { model, buttons } = inspection;
    inspection.index = index;
    inspection.phase = 0;
    playInspection(false);
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    const { detail, target, view } = model.assemblies[index];
    get('part-detail').textContent = detail;
    if (focusCamera) aimInspection(target, false, view);
    updateInspection();
  }

  function chooseOperation(operation) {
    if (!inspection) return;
    setInspectionShell(false);
    inspection.operation = operation;
    inspection.phase = 0;
    get('assemble').setAttribute('aria-pressed', String(operation === 'assemble'));
    get('run').setAttribute('aria-pressed', String(operation === 'run'));
    playInspection(false);
    updateInspection();
  }

  async function openInspection(id, title, opener) {
    if (inspection || inspectionPending) return;
    inspectionPending = true;
    opener.disabled = true;
    const originWorld = world;
    const originNavigation = navigation;
    get('loading').textContent = '正在载入机械剖视…';
    get('loading').hidden = false;
    try {
      let entry = inspectedModels.get(id);
      if (!entry) {
        const { loadCutaway } = await import('./equipment-cutaway.js');
        const model = await loadCutaway(id);
        const scene = environment(0xdceae1);
        scene.add(model.root);
        entry = { model, scene };
        inspectedModels.set(id, entry);
      }
      if (originNavigation !== navigation || originWorld !== world || id !== room.id) {
        if (originNavigation === navigation) get('loading').hidden = true;
        return;
      }
      const buttons = entry.model.assemblies.map(({name}, index) => {
        const button = document.createElement('button');
        button.textContent = name;
        button.addEventListener('click', () => selectAssembly(index, true));
        return button;
      });
      const saved = {
        position: camera.position.clone(), rotation: camera.quaternion.clone(),
        target: controls.target.clone(), minDistance: controls.minDistance,
        title: get('title').textContent, playing, following, cameraGoal,
        hint: get('hint').hidden, move: get('move').hidden,
      };
      inspection = { ...entry, id, buttons, saved, opener, playing:false, operation:'assemble', index:0, phase:0 };
      setPlaying(false);
      keys.clear();
      controls.minDistance = 1.4;
      for (const name of ['plan','record','back','walk','overview','play','hint','move','markers']) get(name).hidden = true;
      get('title').textContent = title;
      get('mechanics').hidden = false;
      get('close-cutaway').hidden = false;
      const returnLabel = visitRoom ? '返回设备' : originWorld === 'workshop' ? '返回车间' : '返回园区';
      get('close-cutaway').setAttribute('aria-label', returnLabel);
      get('close-cutaway').title = returnLabel;
      get('cutaway-id').textContent = originWorld === 'workshop' ? workshop.serial : entry.model.serial ?? id;
      get('assemblies').replaceChildren(...buttons);
      get('mechanics-references').open = false;
      get('reference-links').replaceChildren();
      get('shell').setAttribute('aria-pressed', 'false');
      entry.model.shell.visible = false;
      const active = originWorld==='workshop' ? workshop.inspectionAt?.(time,currentStep) : undefined;
      chooseOperation(active?.mode ?? 'assemble');
      selectAssembly(active?.index ?? 0, true);
      if (active) {
        inspection.phase = active.phase;
        updateInspection();
      }
      get('loading').hidden = true;
      get('close-cutaway').focus({ preventScroll:true });
    } catch (error) {
      console.error(error);
      if (originNavigation === navigation) get('loading').textContent = '机械剖视载入失败，请再试一次。';
    } finally {
      opener.disabled = false;
      inspectionPending = false;
    }
  }

  function closeInspection() {
    if (!inspection) return;
    if (visitRoom) {
      window.parent.postMessage('moontown:close-cutaway', location.origin);
      return;
    }
    const {saved, opener} = inspection;
    inspection = null;
    controls.enabled = view !== 'walk';
    controls.minDistance = saved.minDistance;
    controls.target.copy(saved.target);
    camera.position.copy(saved.position);
    camera.quaternion.copy(saved.rotation);
    if (controls.enabled) controls.update();
    cameraGoal = saved.cameraGoal;
    following = saved.following;
    get('title').textContent = saved.title;
    for (const name of ['mechanics','close-cutaway']) get(name).hidden = true;
    for (const name of ['markers','walk','overview']) get(name).hidden = false;
    get('hint').hidden = saved.hint;
    get('move').hidden = saved.move;
    get('plan').hidden = world !== 'campus';
    for (const name of ['record','back','play']) get(name).hidden = world !== 'workshop';
    setPlaying(saved.playing);
    opener.focus({ preventScroll:true });
  }

  get('back').addEventListener('click', () => showCampus(true));
  get('overview').addEventListener('click', () => setView('overview'));
  get('walk').addEventListener('click', () => setView('walk'));
  get('reset').addEventListener('click', () => {
    if (inspection?.model.shell.visible) aimInspectionShell();
    else if (inspection) aimInspection(new THREE.Vector3(0,1.55,0), true);
    else setView(view);
  });
  get('enter').addEventListener('click', () => showWorkshop(true));
  get('play').addEventListener('click', () => {
    if (time >= workshop.duration) replay();
    else setPlaying(!playing);
  });
  get('replay').addEventListener('click', replay);
  get('inject-fault').addEventListener('click',()=>{
    const step=workshop.stages[currentStep];
    if(equipmentRecord.pending||!workshop.injectFault(currentStep))return;
    equipmentRecord.arm(step.name);
    setPlaying(false);
    time=step.checkAt;
    updateProduction();
    get('workshop-advanced').open=false;
    get('retest').focus({preventScroll:true});
  });
  get('retest').addEventListener('click',()=>{
    const step=workshop.stages.find(item=>item.name===equipmentRecord.pending);
    if(!step||!workshop.repairFault())return;
    equipmentRecord.add('repair',step.name);
    setPlaying(false);
    time=step.checkAt;
    const pose=updateProduction();
    equipmentRecord.add('retest',step.name,pose.reading);
    if(pose.reading?.passed&&!pose.blocked){
      equipmentRecord.clear();
      updateEquipmentRecord(pose,false);
    }
    renderEquipmentRecord();
    get('progress').focus({preventScroll:true});
  });
  get('progress').addEventListener('input',event=>{
    if (world!=='workshop' || inspection) return;
    setPlaying(false);
    following = view === 'overview';
    time = event.currentTarget.valueAsNumber / 1000 * workshop.duration;
    updateProduction();
  });
  get('inspect').addEventListener('click', event => openInspection(room.id, room.name + ' · 机械剖视', event.currentTarget));
  get('inspect-trolley').addEventListener('click', event => openInspection(workshopId, room.name + ' · 机械剖视', event.currentTarget));
  get('close-cutaway').addEventListener('click', closeInspection);
  get('mechanics-references').addEventListener('toggle', async event => {
    const current = inspection;
    const links = get('reference-links');
    if (!current || !event.currentTarget.open || links.childElementCount > 0) return;
    links.textContent = '正在加载资料…';
    try {
      const {machineReferences} = await import('./equipment-cutaway-references.js');
      if (inspection === current) links.replaceChildren(...machineReferences[current.id].map(referenceLink));
    } catch {
      if (inspection === current) links.textContent = '资料加载失败';
    }
  });
  get('assemble').addEventListener('click', () => chooseOperation('assemble'));
  get('run').addEventListener('click', () => chooseOperation('run'));
  get('shell').addEventListener('click', () => {
    setInspectionShell(!inspection.model.shell.visible);
  });
  get('phase').addEventListener('input', event => {
    const phase = Number(event.currentTarget.value) / 100;
    setInspectionShell(false);
    inspection.phase = phase;
    playInspection(false);
    updateInspection();
  });
  get('cycle').addEventListener('click', () => {
    setInspectionShell(false);
    if (inspection.phase >= 1) inspection.phase = 0;
    playInspection(!inspection.playing);
  });
  window.addEventListener('popstate', () => {
    if (visitRoom) return;
    if (location.hash === appliedHash) return;
    if (inspection) closeInspection();
    const entry = campus.rooms.find(room=>workshopHash(room)===location.hash);
    if (entry) showWorkshop(false,entry);
    else showCampus(false);
  });

  const walkKeys = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && inspection) {
      event.preventDefault();
      closeInspection();
    }
  }, { capture:true });
  canvas.addEventListener('keydown', event => {
    if (inspection || event.defaultPrevented) return;
    if (view === 'walk' && walkKeys.has(event.code)) {
      event.preventDefault();
      keys.add(event.code);
      invalidate();
    }
    if (event.code === 'Escape' && view === 'walk') setView('overview');
  });
  window.addEventListener('keyup', event => keys.delete(event.code));
  window.addEventListener('blur', () => keys.clear());
  canvas.addEventListener('blur', () => keys.clear());
  for (const button of get('move').querySelectorAll('button')) {
    const key = button.dataset.move;
    button.addEventListener('pointerdown', event => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      keys.add(key);
      invalidate();
    });
    button.addEventListener('lostpointercapture', () => keys.delete(key));
  }

  let pointer;
  canvas.addEventListener('pointerdown', event => {
    if (inspection || view !== 'walk' || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, distance: 0 };
  });
  canvas.addEventListener('pointermove', event => {
    if (pointer?.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    pointer = { ...pointer, x: event.clientX, y: event.clientY, distance: pointer.distance + Math.hypot(dx, dy) };
    angle.y -= dx * .005;
    angle.x = THREE.MathUtils.clamp(angle.x - dy * .005, -1.25, 1.25);
    camera.quaternion.setFromEuler(angle);
    invalidate();
  });
  canvas.addEventListener('lostpointercapture', () => { pointer = undefined; });
  canvas.addEventListener('pointerup', event => {
    if (pointer?.id !== event.pointerId || pointer.distance > 5) return;
    const rect = canvas.getBoundingClientRect();
    pointerNdc.set(2 * (event.clientX - rect.left) / rect.width - 1, 1 - 2 * (event.clientY - rect.top) / rect.height);
    ray.setFromCamera(pointerNdc, camera);
    if (ray.ray.intersectPlane(ground, point)) {
      const dx = point.x - camera.position.x;
      const dz = point.z - camera.position.z;
      const amount = Math.min(1, 3 / Math.max(.1, Math.hypot(dx, dz)));
      move(dx * amount, dz * amount);
    }
    invalidate();
  });

  function move(dx, dz) {
    const limits = world === 'campus' ? [-30, 30, -21, 24] : workshop.walkBounds ?? [-24, 24, 2.4, 8.6];
    const canWalk=world==='workshop'?workshop.canWalk:undefined;
    const steps=canWalk?Math.max(1,Math.ceil(Math.hypot(dx,dz)/.15)):1;
    for(let i=0;i<steps;i++){
      const x=THREE.MathUtils.clamp(camera.position.x+dx/steps,limits[0],limits[1]);
      const z=THREE.MathUtils.clamp(camera.position.z+dz/steps,limits[2],limits[3]);
      if(!canWalk||canWalk(x,z)){
        camera.position.x=x;
        camera.position.z=z;
      }else{
        if(canWalk(x,camera.position.z))camera.position.x=x;
        if(canWalk(camera.position.x,z))camera.position.z=z;
      }
    }
  }

  function walk(dt) {
    const forward = Number(keys.has('KeyW') || keys.has('ArrowUp')) - Number(keys.has('KeyS') || keys.has('ArrowDown'));
    const side = Number(keys.has('KeyD')) - Number(keys.has('KeyA'));
    angle.y += (Number(keys.has('ArrowLeft')) - Number(keys.has('ArrowRight'))) * dt * 1.9;
    camera.quaternion.setFromEuler(angle);
    const distance = dt * 4.7 / Math.max(1, Math.hypot(forward, side));
    const sin = Math.sin(angle.y);
    const cos = Math.cos(angle.y);
    move((side * cos - forward * sin) * distance, (-side * sin - forward * cos) * distance);
  }

  let lastWidth, lastHeight, lastRatio;
  function resize() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (width < 2 || height < 2) return;
    const ratio = Math.min(devicePixelRatio, 1.5, Math.sqrt(1600000 / (width * height)));
    if (width === lastWidth && height === lastHeight && ratio === lastRatio) return;
    lastWidth = width;
    lastHeight = height;
    if (ratio !== lastRatio) renderer.setPixelRatio(ratio);
    lastRatio = ratio;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (inspection?.model.shell.visible) aimInspectionShell();
    else if (!visitRoom && !inspection && view === 'overview' && world === 'campus') setWide(false);
    invalidate();
  }

  function placeMarkers() {
    const entries = world === 'campus' ? campusMarkers : workshopMarkers;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    for (const [index,{ button, position }] of entries.entries()) {
      if (world==='workshop'&&index!==currentStep) {
        button.hidden=true;
        continue;
      }
      projected.copy(position).project(camera);
      const visible = projected.z > -1 && projected.z < 1 &&
        Math.abs(projected.x) < .94 && Math.abs(projected.y) < .95;
      button.hidden = !visible;
      if (visible) {
        button.style.left = ((projected.x + 1) * width / 2).toFixed(1) + 'px';
        button.style.top = ((1 - projected.y) * height / 2).toFixed(1) + 'px';
      }
    }
  }

  function invalidate() {
    dirty = true;
    if (frameId === 0) frameId = requestAnimationFrame(draw);
  }

  let visitReady = false;
  function draw(now) {
    frameId = 0;
    if (visitRoom && !inspection) return;
    const moving = !inspection && view === 'walk' && keys.size > 0;
    const living = !inspection && world === 'campus' && !reducedMotion && Boolean(campus.animate);
    const dt = lastFrame ? Math.min((now - lastFrame) / 1000, .055) : 0;
    lastFrame = now;
    if (inspection?.playing) {
      const next = inspection.phase + dt / 3.6;
      inspection.phase = inspection.operation === 'run' ? next % 1 : Math.min(1, next);
      if (inspection.phase === 1) playInspection(false);
      updateInspection();
    }
    if (playing && world === 'workshop') {
      time = Math.min(workshop.duration, time + dt);
      updateProduction();
      if (time >= workshop.duration && playing) setPlaying(false);
    }
    if (moving) walk(dt);
    if (cameraGoal) {
      const fraction = 1 - Math.exp(-dt * 8);
      camera.position.lerp(cameraGoal.destination, fraction);
      controls.target.lerp(cameraGoal.target, fraction);
      if (camera.position.distanceToSquared(cameraGoal.destination) < .0005 &&
          controls.target.distanceToSquared(cameraGoal.target) < .0005) {
        camera.position.copy(cameraGoal.destination);
        controls.target.copy(cameraGoal.target);
        cameraGoal = undefined;
      }
      controls.update();
    }
    if (living) campus.animate(now / 1000);
    if (dirty || moving || playing || living || cameraGoal || inspection?.playing) {
      renderer.render(inspection?.scene ?? (world === 'campus' ? campusScene : workshopScene), camera);
      if (visitRoom && !visitReady) {
        visitReady = true;
        window.parent.postMessage('moontown:cutaway-ready', location.origin);
      }
      if (!inspection) placeMarkers();
      stage.dataset.mode = world;
      stage.dataset.view = inspection ? 'cutaway' : view;
      if (inspection) stage.dataset.cutaway = inspection.id;
      else delete stage.dataset.cutaway;
      stage.dataset.camera = [...camera.position, ...camera.quaternion]
        .map(value => value.toFixed(3)).join(',');
      dirty = false;
    }
    if (moving || playing || living || cameraGoal || inspection?.playing) {
      if (frameId === 0) frameId = requestAnimationFrame(draw);
    } else {
      lastFrame = 0;
    }
  }

  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  resize();
  if (visitRoom) {
    for (const name of ['plan','walk','overview','markers']) get(name).hidden = true;
    get('title').textContent = room.name + ' · 机械剖视';
    openInspection(room.id, get('title').textContent, get('inspect'));
  } else {
    selectRoom(room, false);
    showCampus(false);
    const entry = campus.rooms.find(room=>workshopHash(room)===location.hash);
    if (entry) showWorkshop(false,entry);
  }
} catch (error) {
  console.error(error);
  get('loading').textContent = '三维场景载入失败。请启用 WebGL 后刷新。';
}
