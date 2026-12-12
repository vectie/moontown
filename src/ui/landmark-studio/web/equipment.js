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
  let room = visitRoom || campus.rooms[0];
  let world = 'campus';
  let view = 'overview';
  let time = 0;
  let playing = false;
  let following = false;
  let currentStep = -1;
  let opening;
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
    get('enter').hidden = entry.id !== 'ST-01';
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
      const offset = new THREE.Vector3(4.5, 2.8, 10.5);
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

  function mountWorkshop() {
    if (opening) return opening;
    opening = import('./equipment-workshop.js').then(({ buildWorkshop }) => {
      workshopScene = environment(0xdbe5e2);
      workshop = buildWorkshop(workshopScene);
      get('serial').textContent = workshop.serial;
      workshop.stages.forEach((operation, index) => {
        const button = document.createElement('button');
        const number = document.createElement('span');
        number.className = 'equipment-step-number';
        number.setAttribute('aria-hidden', 'true');
        number.textContent = String(index + 1).padStart(2, '0');
        button.append(number, operation.name);
        button.addEventListener('click', () => seek(index));
        stepButtons.push(button);
        get('steps').append(button);
        const labelPosition = operation.position.clone().add(new THREE.Vector3(0, 2.5, -.25));
        workshopMarkers.push(marker(operation.name, labelPosition, () => seek(index)));
      });
    }).catch(error => {
      opening = undefined;
      throw error;
    });
    return opening;
  }

  async function showWorkshop(writeHistory) {
    get('enter').disabled = true;
    get('loading').textContent = '正在载入天车车间…';
    get('loading').hidden = false;
    try {
      await mountWorkshop();
      if (writeHistory) {
        history.pushState(null, '', '#st-01');
      } else if (location.hash !== '#st-01') {
        get('loading').hidden = true;
        return;
      }
      appliedHash = location.hash;
      world = 'workshop';
      view = 'overview';
      get('overview').setAttribute('aria-pressed', 'true');
      get('walk').setAttribute('aria-pressed', 'false');
      get('hint').hidden = true;
      get('move').hidden = true;
      get('title').textContent = '天车制造车间';
      get('back').hidden = false;
      get('play').hidden = false;
      get('plan').hidden = true;
      get('record').hidden = false;
      markers.replaceChildren(...workshopMarkers.map(item => item.button));
      currentStep = -1;
      time = 0;
      following = true;
      setPlaying(!reducedMotion);
      updateProduction();
      get('overview').focus({ preventScroll: true });
    } catch (error) {
      console.error(error);
      get('loading').textContent = '车间载入失败，请再试一次。';
      return;
    } finally {
      get('enter').disabled = false;
    }
    get('loading').hidden = true;
  }

  function showCampus(writeHistory) {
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
    time = workshop.stages[index].start;
    setPlaying(false);
    following = view === 'overview';
    updateProduction();
    frameStep(index, false);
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
      if (following) frameStep(next, time > 0);
    }
    get('progress').value = time / workshop.duration;
    const status = complete ? '接盒完成 · 已通过试验线验收' : workshop.stages[next].detail;
    if (get('current').textContent !== status) get('current').textContent = status;
    stage.dataset.stage = String(next);
    stage.dataset.time = time.toFixed(2);
    stage.dataset.complete = String(complete);
    stage.dataset.loaded = String(pose.loaded);
    if (complete && playing) setPlaying(false);
    if (workshop.trolley) stage.dataset.trolley = coordinates(workshop.trolley);
    if (workshop.foup) stage.dataset.foup = coordinates(workshop.foup);
    if (workshop.agents) stage.dataset.agents = workshop.agents.map(coordinates).join(';');
  }

  function coordinates(object) {
    object.getWorldPosition(point);
    return point.toArray().map(value => value.toFixed(3)).join(',');
  }

  function replay() {
    seek(0);
    setPlaying(true);
  }

  function aimInspection(target, wide=false) {
    let distance = wide ? 1 : .74;
    distance *= 1.15 / Math.min(1.15, camera.aspect);
    const offset = new THREE.Vector3(wide ? 5.4 : 3.6, wide ? 3.5 : 2.15, wide ? 9.8 : 7.8);
    setOrbit(target, offset.multiplyScalar(distance), false);
  }

  function updateInspection() {
    if (!inspection) return;
    const { model, index, operation, phase } = inspection;
    model.animate(index, operation, phase);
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

  function selectAssembly(index, focusCamera) {
    if (!inspection) return;
    const { model, buttons } = inspection;
    inspection.index = index;
    inspection.phase = 0;
    playInspection(false);
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    get('part-detail').textContent = model.assemblies[index].detail;
    if (focusCamera) aimInspection(model.assemblies[index].target);
    updateInspection();
  }

  function chooseOperation(operation) {
    if (!inspection) return;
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
      if (originWorld !== world || (originWorld === 'campus' && id !== room.id)) {
        get('loading').hidden = true;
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
      get('cutaway-id').textContent = entry.model.serial ?? id;
      get('assemblies').replaceChildren(...buttons);
      get('shell').setAttribute('aria-pressed', 'false');
      entry.model.shell.visible = false;
      chooseOperation('assemble');
      selectAssembly(0, false);
      aimInspection(new THREE.Vector3(0, 1.55, 0), true);
      get('loading').hidden = true;
      get('close-cutaway').focus({ preventScroll:true });
    } catch (error) {
      console.error(error);
      get('loading').textContent = '机械剖视载入失败，请再试一次。';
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
    if (inspection) aimInspection(new THREE.Vector3(0,1.55,0), true);
    else setView(view);
  });
  get('enter').addEventListener('click', () => showWorkshop(true));
  get('play').addEventListener('click', () => {
    if (time >= workshop.duration) replay();
    else setPlaying(!playing);
  });
  get('replay').addEventListener('click', replay);
  get('inspect').addEventListener('click', event => openInspection(room.id, room.name + ' · 机械剖视', event.currentTarget));
  get('inspect-trolley').addEventListener('click', event => openInspection('ST-01', '天车 · 机械剖视', event.currentTarget));
  get('close-cutaway').addEventListener('click', closeInspection);
  get('assemble').addEventListener('click', () => chooseOperation('assemble'));
  get('run').addEventListener('click', () => chooseOperation('run'));
  get('shell').addEventListener('click', () => {
    inspection.model.shell.visible = !inspection.model.shell.visible;
    get('shell').setAttribute('aria-pressed', String(inspection.model.shell.visible));
    invalidate();
  });
  get('phase').addEventListener('input', event => {
    inspection.phase = Number(event.currentTarget.value) / 100;
    playInspection(false);
    updateInspection();
  });
  get('cycle').addEventListener('click', () => {
    if (inspection.phase >= 1) inspection.phase = 0;
    playInspection(!inspection.playing);
  });
  window.addEventListener('popstate', () => {
    if (visitRoom) return;
    if (location.hash === appliedHash) return;
    if (inspection) closeInspection();
    if (location.hash === '#st-01') showWorkshop(false);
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
    const limits = world === 'campus' ? [-30, 30, -21, 24] : [-24, 24, 2.4, 8.6];
    camera.position.x = THREE.MathUtils.clamp(camera.position.x + dx, limits[0], limits[1]);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z + dz, limits[2], limits[3]);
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
    if (!visitRoom && !inspection && view === 'overview' && world === 'campus') setWide(false);
    invalidate();
  }

  function placeMarkers() {
    const entries = world === 'campus' ? campusMarkers : workshopMarkers;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    for (const { button, position } of entries) {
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
    if (location.hash === '#st-01') showWorkshop(false);
  }
} catch (error) {
  console.error(error);
  get('loading').textContent = '三维场景载入失败。请启用 WebGL 后刷新。';
}
