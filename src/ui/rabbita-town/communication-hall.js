import { assignDesks, participants, replayFrames } from './communication-hall-replay.js';

const byId = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const slug = value => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value || '');
const building = slug(params.get('building')) ? params.get('building') : 'valley-market';
const local = path => new URL(path.replace(/^\//, ''), location.href).href;
const catalog = local('/api/communication-hall/' + building + '/sessions');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const stage = byId('stage');
const camera = byId('camera');
const deskLayer = byId('desk-layer');
const actorLayer = byId('actor-layer');
const speechLayer = byId('speech-layer');
const picker = byId('options');
const seek = byId('seek');
const desks = [[490, 519], [755, 488], [1032, 600], [334, 642], [604, 693], [876, 749]];
let room;
let timer;
let poll;
let playing = false;
const actorsOnFloor = new Map();
let tableIds = [];
let bubbles = [];
let cameraFrame;
let viewport = { width: 0, height: 0 };
let pose = { x: 0, y: 0, scale: 1 };

byId('town').hidden = params.get('embedded') === 'true';
byId('fullscreen').hidden = !document.documentElement.requestFullscreen;

function node(tag, text, className) {
  const item = document.createElement(tag);
  if (text != null) item.textContent = text;
  if (className) item.className = className;
  return item;
}

function control(className, title, action) {
  const item = node('button', null, className);
  item.type = 'button';
  item.title = title;
  item.setAttribute('aria-label', title);
  item.addEventListener('click', action);
  return item;
}

function notice(text = '', canRetry = false) {
  byId('notice-text').textContent = text;
  byId('notice').hidden = !text;
  byId('retry').hidden = !canRetry;
}

async function read(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error('Hall API ' + response.status);
  return response.json();
}

const current = () => room?.stream?.[room.step]?.[0];
const name = id => room.actors.get(id)?.name || id;

function index(view) {
  view.byTable = new Map();
  for (const event of view.events) {
    if (!view.byTable.has(event.table_id)) view.byTable.set(event.table_id, []);
    view.byTable.get(event.table_id).push(event);
  }
  view.ranked = [...view.tables.values()].sort((a, b) => {
    const count = table => view.byTable.get(table.id)?.filter(event => event.recipients.length).length || 0;
    return count(b) - count(a) || a.title.localeCompare(b.title, 'zh-CN');
  });
}

function filter(table, actor) {
  const group = table ? room.byTable.get(table) || [] : room.events;
  if (!table && !actor) return room.frames;
  return (actor ? group.filter(event => participants(event).includes(actor)) : group).map(event => [event]);
}

function applyFilter(table, actor, seq = current()?.seq) {
  room.table = table;
  room.actor = actor;
  room.stream = filter(table, actor);
  const match = room.stream.findIndex(frame => frame.some(event => event.seq === seq));
  room.step = match >= 0 ? match : room.follow ? Math.max(0, room.stream.length - 1) : 0;
  changeAddress();
  render(true);
  if (playing) { clearTimeout(timer); schedule(); }
  if (picker.open) drawOptions();
}

function changeAddress() {
  const url = new URL(location.href);
  for (const [key, value] of [['session', room.id], ['table', room.table], ['actor', room.actor]]) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  history.replaceState(null, '', url);
}

function liveDesks(frame) {
  if (room.table) return [{ id: room.table, point: [724, 646] }];
  tableIds = assignDesks(tableIds, frame.map(event => event.table_id), room.ranked.map(table => table.id), desks.length);
  return tableIds.flatMap((id, slot) => id ? [{ id, point: desks[slot] }] : []);
}

function chair([x, y], index, count, expanded) {
  const outer = index >= 12;
  const ringCount = expanded ? Math.min(12, count - (outer ? 12 : 0)) : count;
  const angle = (index % 12 + (outer ? .5 : .14)) / ringCount * 2 * Math.PI;
  return {
    x: x + Math.cos(angle) * (expanded ? outer ? 205 : 132 : 89),
    y: y + Math.sin(angle) * (expanded ? outer ? 104 : 64 : 42),
  };
}

const lobby = { x: 740, y: 877 };
const tween = (a, b, t) => a + (b - a) * t;

function walk(resident, next, now, animate) {
  if (resident.destination.x === next.x && resident.destination.y === next.y && animate) return;
  resident.destination = next;
  const from = { x: resident.x, y: resident.y };
  const distance = Math.hypot(next.x - from.x, next.y - from.y);
  resident.move = animate && distance > 4 ? {
    from, start: now, duration: Math.min(2300, 450 + distance * 3),
    bend: { x: tween(from.x, next.x, .49), y: Math.max(from.y, next.y) + Math.min(49, distance * .1) },
  } : null;
  if (!resident.move) { resident.x = next.x; resident.y = next.y; }
}

function residentFor(id, order) {
  if (actorsOnFloor.has(id)) return actorsOnFloor.get(id);
  const actor = control('actor', name(id), () => {
    const resident = actorsOnFloor.get(id);
    if (resident?.table) applyFilter(resident.table, room.actor === id ? '' : id);
  });
  actor.dataset.actor = id;
  const sprite = node('span', null, 'sprite');
  const variant = Array.from(id).reduce((hash, char) => (hash * 31 + char.codePointAt(0)) % 12, 0);
  sprite.style.backgroundImage = 'url("' + local('/tilemap/actors/roster/resident_' + variant + '_walk_strip.png') + '")';
  actor.append(sprite);
  actorLayer.append(actor);
  const start = { x: lobby.x - 55 + (order % 9) * 14, y: lobby.y - (order % 4) * 11 };
  const resident = { actor, ...start, destination: start, table: '', move: null };
  actorsOnFloor.set(id, resident);
  return resident;
}

function drawScene(frame, now, animate, intro) {
  const layout = liveDesks(frame);
  const active = new Map(frame.map(event => [event.table_id, event]));
  const taken = new Set(frame.flatMap(participants));
  const assigned = new Set();
  const expanded = Boolean(room.table);
  const layoutKey = layout.map(({ id, point }) => id + point[0]).join('/');
  if (deskLayer.dataset.layout !== layoutKey) {
    deskLayer.dataset.layout = layoutKey;
    deskLayer.replaceChildren(...layout.map(({ id, point: [x, y] }) => {
      const top = control('tabletop', room.tables.get(id).title, () => applyFilter(room.table === id ? '' : id, ''));
      top.style.left = x + 'px';
      top.style.top = y + 'px';
      top.style.zIndex = Math.round(y);
      top.toggleAttribute('data-expanded', expanded);
      return top;
    }));
  }
  for (const [slot, { id, point }] of layout.entries()) {
    const event = active.get(id);
    const reserved = event ? participants(event).slice(0, expanded ? 24 : 7) : [];
    const seats = [...new Set(reserved)];
    const members = room.tables.get(id).member_ids;
    const available = members.filter(actor => !taken.has(actor) && !assigned.has(actor));
    available.sort((a, b) => Number(actorsOnFloor.get(b)?.table === id) - Number(actorsOnFloor.get(a)?.table === id));
    seats.push(...available.slice(0, Math.max(0, (expanded ? 24 : 6) - seats.length)));
    seats.sort((a, b) => members.indexOf(a) - members.indexOf(b));
    deskLayer.children[slot].setAttribute('aria-pressed', String(Boolean(event)));
    seats.forEach((actorId, index) => {
      assigned.add(actorId);
      const resident = residentFor(actorId, assigned.size);
      resident.table = id;
      resident.actor.dataset.table = id;
      resident.actor.toggleAttribute('data-speaking', event?.sender === actorId);
      resident.actor.toggleAttribute('data-listening', Boolean(event?.recipients.includes(actorId)));
      const seat = chair(point, index, seats.length, expanded);
      const arriving = intro && !taken.has(actorId) && index % 2 === 0;
      if (arriving) {
        resident.x = seat.x + (seat.x < point[0] ? -54 : 54);
        resident.y = seat.y + 48;
      }
      walk(resident, seat, now, animate || arriving);
    });
  }
  for (const [id, resident] of actorsOnFloor) {
    if (assigned.has(id)) continue;
    resident.table = '';
    resident.actor.removeAttribute('data-speaking');
    resident.actor.removeAttribute('data-listening');
    walk(resident, lobby, now, animate);
  }
}

function movement(resident, now) {
  if (!resident.move) return false;
  const { from, start, duration, bend } = resident.move;
  const t = Math.max(0, Math.min(1, (now - start) / duration));
  const point = resident.destination;
  const t2 = t * t;
  const curve = axis => from[axis] * (1 - t) ** 2 + 2 * bend[axis] * t * (1 - t) + point[axis] * t2;
  resident.x = curve('x');
  resident.y = curve('y');
  if (t === 1) resident.move = null;
  return Boolean(resident.move);
}

function drawSpeech(frame) {
  const fragment = document.createDocumentFragment();
  const group = frame.length > 1;
  bubbles = frame.map(event => {
    const element = node('article', null, 'speech');
    element.classList.toggle('speech--crowd', group);
    element.dataset.seq = event.seq;
    const head = node('div', null, 'speech-head');
    head.append(node('strong', name(event.sender), 'speaker'), node('span', event.label, 'speech-kind'));
    element.append(head, node('p', event.summary || event.label, 'dialogue'));
    if (!group && event.facts.length) {
      element.append(node('small', event.facts.map(fact => fact.label + ' ' + fact.value).join(' · '), 'terms'));
    }
    const stem = node('i', null, 'speech-stem');
    fragment.append(stem, element);
    return { event, element, stem };
  });
  speechLayer.replaceChildren(fragment);
  measureSpeech();
}

function measureSpeech() {
  for (const bubble of bubbles) {
    bubble.width = bubble.element.offsetWidth;
    bubble.height = bubble.element.offsetHeight;
  }
}

function placeBubbles() {
  const occupied = [];
  const clamp = (value, lower, upper) => Math.max(lower, Math.min(value, upper));
  for (const bubble of bubbles) {
    const { event, element, stem, width, height } = bubble;
    const speaker = actorsOnFloor.get(event.sender);
    if (!speaker) continue;
    element.toggleAttribute('data-arriving', Boolean(speaker.move));
    stem.toggleAttribute('data-arriving', Boolean(speaker.move));
    const x = pose.x + speaker.x * pose.scale;
    const y = pose.y + (speaker.y - 57) * pose.scale;
    const center = clamp(x - width / 2, 8, viewport.width - width - 8);
    let left = center;
    let top = Math.max(8, y - height - 10);
    for (const other of occupied) {
      if (left < other.right + 7 && left + width > other.left - 7
        && top < other.bottom + 7 && top + height > other.top - 7) {
        const over = other.top - height - 8;
        const beside = other.right + 8;
        if (over >= 8) top = over;
        else if (beside + width < viewport.width - 8) left = beside;
        else left = Math.max(8, other.left - width - 8);
      }
    }
    const tail = clamp(x - left, 12, width - 12);
    element.style.left = Math.round(left) + 'px';
    element.style.top = Math.round(top) + 'px';
    element.style.setProperty('--tail', tail + 'px');
    const dx = x - left - tail;
    const dy = y - top - height;
    const length = Math.hypot(dx, dy);
    stem.hidden = length < 17;
    stem.style.width = length + 'px';
    stem.style.transform = 'translate(' + (left + tail) + 'px,' + (top + height - 3) + 'px) rotate(' + Math.atan2(dy, dx) + 'rad)';
    occupied.push({ left, top, right: left + width, bottom: top + height });
  }
}

function cameraTarget() {
  const { width, height } = viewport;
  const scale = room.table ? Math.min(width / 465, height / 480, 1.45)
    : Math.min(width / 1240, height / 760, 1.2);
  return { x: width / 2 - 724 * scale, y: height * .54 - (room.table ? 601 : 569) * scale, scale };
}

function animateScene(animate) {
  cancelAnimationFrame(cameraFrame);
  viewport = { width: stage.clientWidth, height: stage.clientHeight };
  measureSpeech();
  const target = cameraTarget();
  const start = pose;
  const began = performance.now();
  const tick = now => {
    const t = animate ? Math.min(1, Math.max(0, (now - began) / 480)) : 1;
    const eased = 1 - (1 - t) ** 3;
    pose = { x: tween(start.x, target.x, eased), y: tween(start.y, target.y, eased), scale: tween(start.scale, target.scale, eased) };
    camera.style.transform = 'translate(' + pose.x + 'px,' + pose.y + 'px) scale(' + pose.scale + ')';
    let moving = false;
    for (const [id, resident] of actorsOnFloor) {
      const walking = movement(resident, now);
      if (!walking && !resident.table) {
        resident.actor.remove();
        actorsOnFloor.delete(id);
        continue;
      }
      moving ||= walking;
      resident.actor.toggleAttribute('data-walking', walking);
      resident.actor.style.zIndex = Math.round(resident.y);
      resident.actor.style.transform = 'translate3d(' + resident.x + 'px,' + resident.y + 'px,0) translate(-50%, -85%)';
    }
    placeBubbles();
    if (moving || t < 1) cameraFrame = requestAnimationFrame(tick);
  };
  tick(began);
}

function render(animate = false, intro = false) {
  const frame = room.stream[room.step] || [];
  const motion = animate && !reduced.matches && !document.hidden;
  drawScene(frame, performance.now(), motion, intro && !reduced.matches && !document.hidden);
  drawSpeech(frame);
  animateScene(motion);
  seek.max = String(Math.max(0, room.stream.length - 1));
  seek.value = room.step;
  seek.disabled = room.stream.length < 2;
  seek.setAttribute('aria-valuetext', (frame.length ? room.step + 1 : 0) + ' / ' + room.stream.length);
  byId('previous').disabled = room.step <= 0;
  byId('next').disabled = room.step + 1 >= room.stream.length;
  byId('play').disabled = room.stream.length < 2;
  if (picker.open) drawSources();
}

function setPlaying(value) {
  clearTimeout(timer);
  playing = value;
  stage.toggleAttribute('data-paused', !value && !room?.follow);
  const label = value ? '暂停' : '播放';
  const play = byId('play');
  speechLayer.setAttribute('aria-live', value || room?.follow ? 'off' : 'polite');
  play.setAttribute('aria-label', label);
  play.setAttribute('aria-pressed', String(value));
  play.title = label;
  byId('play-icon').setAttribute('d', value ? 'M9 5v14m6-14v14' : 'M9 5l11 7-11 7z');
  if (value && !document.hidden) schedule();
}

function schedule() {
  const frame = room?.stream?.[room.step];
  if (!frame?.length) return;
  const longest = Math.max(...frame.map(event => Array.from(event.summary).length));
  const delay = Math.min(15000, Math.max(4600, 2750 + longest * 72));
  timer = setTimeout(() => {
    if (!playing || document.hidden) return;
    if (room.step + 1 >= room.stream.length) { setPlaying(false); return; }
    room.step++;
    render(true);
    schedule();
  }, delay);
}

function step(index) {
  room.follow = false;
  setPlaying(false);
  room.step = Math.max(0, Math.min(index, room.stream.length - 1));
  render(true);
}

function togglePlay() {
  room.follow = false;
  if (!playing && room.step + 1 >= room.stream.length) { room.step = 0; render(true); }
  setPlaying(!playing);
}

function options(select, choices, value) {
  select.replaceChildren(...choices.map(([id, label]) => {
    const option = node('option', label);
    option.value = id;
    return option;
  }));
  select.value = value;
}

function drawOptions() {
  const query = byId('find-table').value.trim().toLowerCase();
  options(byId('table'), [['', '大厅全景'], ...room.ranked.filter(table => table.title.toLowerCase().includes(query))
    .map(table => [table.id, table.title])], room.table);
  const members = room.table ? room.tables.get(room.table).member_ids : [...room.actors.keys()];
  options(byId('actor'), [['', '全部参与者'], ...members.map(id => [id, name(id)])], room.actor);
  drawSources();
}

function drawSources() {
  const event = current();
  const links = (room.stream[room.step] || []).flatMap(message => message.evidence
    ? [{ label: name(message.sender) + ' · 对话回执', href: message.evidence }]
    : message.run_id ? [{ label: message.run_id }] : []);
  links.push(...room.outputs);
  byId('sources').replaceChildren(...links.map(({ label, href }) => {
    const item = node(href ? 'a' : 'small', label);
    if (href) { item.href = local(href); item.target = '_blank'; item.rel = 'noopener'; }
    return item;
  }));
  byId('parent-message').hidden = !event?.reply_to;
  byId('follow').hidden = room.state !== 'live';
}

async function sync(view) {
  const before = view.events.length;
  let page;
  do {
    page = await read(view.url + '/events/' + view.events.length);
    if (view !== room) return;
    if (page.next !== view.events.length + page.events.length
      || page.events.some((event, index) => event.seq !== view.events.length + index + 1)
      || (page.has_more && !page.events.length)) throw new Error('Non-contiguous session');
    view.events.push(...page.events);
  } while (page.has_more);
  const changed = view.state !== page.state || view.actors.size !== page.actor_count
    || view.tables.size !== page.table_count || view.outputs.length !== page.output_count
    || [...view.tables.values()].reduce((count, table) => count + table.member_ids.length, 0) !== page.seat_count;
  if (changed) {
    const metadata = await read(view.url);
    if (view !== room) return;
    assignMetadata(view, metadata);
  }
  if (!view.stream || changed || view.events.length !== view.planned) {
    const intro = !view.stream && params.get('autoplay') !== '0';
    view.frames.push(...replayFrames(view.events.slice(view.planned)));
    view.planned = view.events.length;
    index(view);
    view.stream = filter(view.table, view.actor);
    if (view.follow) view.step = Math.max(0, view.stream.length - 1);
    render(view.follow && before > 0, intro);
    if (picker.open) drawOptions();
  }
  if (page.state === 'live' || view.events.length < page.event_count) {
    poll = setTimeout(() => refresh(view), document.hidden ? 10000 : 2500);
  }
}

function assignMetadata(view, meta) {
  view.state = meta.state;
  view.actors = new Map(meta.actors.map(actor => [actor.id, actor]));
  view.tables = new Map(meta.tables.map(table => [table.id, table]));
  view.outputs = meta.outputs;
}

async function refresh(view) {
  try {
    await sync(view);
    if (view === room) notice();
  } catch {
    if (view !== room) return;
    notice('连接中断。', true);
    poll = setTimeout(() => refresh(view), 7000);
  }
}

async function openSession(id, initial = false) {
  setPlaying(false);
  clearTimeout(poll);
  notice('正在进入大厅…');
  cancelAnimationFrame(cameraFrame);
  actorsOnFloor.clear();
  actorLayer.replaceChildren();
  speechLayer.replaceChildren();
  deskLayer.replaceChildren();
  delete deskLayer.dataset.layout;
  tableIds = [];
  const view = { id, url: catalog + '/' + id, events: [], frames: [], planned: 0, step: 0, table: '', actor: '' };
  room = view;
  try {
    const meta = await read(view.url);
    if (room !== view) return;
    assignMetadata(view, meta);
    view.follow = view.state === 'live';
    if (initial && view.tables.has(params.get('table'))) view.table = params.get('table');
    if (initial && view.actors.has(params.get('actor'))) view.actor = params.get('actor');
    await sync(view);
    if (room !== view) return;
    changeAddress();
    byId('transport').hidden = false;
    notice();
    setPlaying(initial && !view.follow && !reduced.matches && params.get('autoplay') !== '0' && view.stream.length > 1);
  } catch {
    if (room === view) notice('无法载入这场对话。', true);
  }
}

async function openHall() {
  try {
    const { sessions } = await read(catalog);
    if (!sessions.length) { notice('这座大厅还没有场次。', true); return; }
    const wanted = params.get('session');
    const selected = sessions.find(session => session.id === wanted) || sessions.find(session => session.state === 'live') || sessions[0];
    options(byId('session'), sessions.map(session => [session.id, session.title]), selected.id);
    await openSession(selected.id, true);
  } catch {
    notice('大厅暂时无法连接。', true);
  }
}

byId('retry').onclick = () => {
  clearTimeout(poll);
  if (room?.stream) refresh(room);
  else openHall();
};
byId('play').onclick = togglePlay;
byId('previous').onclick = () => step(room.step - 1);
byId('next').onclick = () => step(room.step + 1);
seek.oninput = () => step(Number(seek.value));
byId('fullscreen').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    notice('当前窗口已用整页显示大厅。');
    setTimeout(() => notice(), 3000);
  }
};
document.addEventListener('fullscreenchange', () => {
  const label = document.fullscreenElement ? '退出全屏' : '全屏';
  byId('fullscreen').setAttribute('aria-label', label);
  byId('fullscreen').title = label;
});
byId('open-options').onclick = () => { setPlaying(false); drawOptions(); picker.showModal(); };
byId('find-table').oninput = drawOptions;
byId('table').onchange = event => { applyFilter(event.target.value, ''); picker.close(); };
byId('actor').onchange = event => { applyFilter(room.table, event.target.value); picker.close(); };
byId('session').onchange = event => { picker.close(); openSession(event.target.value); };
byId('parent-message').onclick = () => {
  const event = current();
  if (event?.reply_to) {
    room.follow = false;
    applyFilter(event.table_id, '', event.reply_to);
    picker.close();
  }
};
byId('follow').onclick = () => {
  room.follow = true;
  setPlaying(false);
  room.step = Math.max(0, room.stream.length - 1);
  render(true);
  picker.close();
};
document.addEventListener('keydown', event => {
  if (!room?.stream || picker.open || event.altKey || event.ctrlKey || event.metaKey
    || event.target.closest('button, input, select, a')) return;
  if (event.key === ' ') { event.preventDefault(); togglePlay(); }
  if (event.key === 'ArrowLeft') step(room.step - 1);
  if (event.key === 'ArrowRight') step(room.step + 1);
});
window.addEventListener('resize', () => { if (room?.stream) animateScene(false); });
document.addEventListener('visibilitychange', () => {
  stage.toggleAttribute('data-paused', document.hidden || (!playing && !room?.follow));
  clearTimeout(timer);
  if (!document.hidden && playing) schedule();
});
reduced.addEventListener('change', () => {
  if (reduced.matches) { setPlaying(false); if (room?.stream) render(); }
});
openHall();
