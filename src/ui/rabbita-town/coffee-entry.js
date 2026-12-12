// One public invitation for the shop, wall and display. The service still
// authorizes each write. Never use the device clock to open participation.
export function creationPhase(event, now) {
  return now < Number(event.opens_ms) ? 'waiting' : now < Number(event.deadline_ms) ? 'open' : 'closed';
}

export function coffeeEntry(snapshot, now = Number(snapshot?.server_ms)) {
  const event = snapshot?.event;
  const fallback = {phase:'offline', label:'看选展', status:'活动暂未连接', target:'exhibit', id:''};
  if (!event?.id || !Number.isFinite(now)) return fallback;
  const times = [event.opens_ms,event.deadline_ms,event.voting_opens_ms,event.voting_closes_ms].map(Number);
  if (!times.every((t,i) => t > 0 && (i === 0 || t >= times[i-1]))) return fallback;
  const gallery = snapshot.gallery || [];
  const available = gallery.length > 0;
  const action = (phase,label,status,target) => ({phase,label,status,target,id:event.id});
  const browse = (phase,status) => action(phase,available?'看作品':'看选展',status,available?'gallery':'exhibit');
  if (snapshot.activity?.generation_allowed === false && now < times[1]) return browse('paused','征集暂停');
  if (now < times[0]) return action('waiting','查看赛题','即将开始','topic');
  if (now < times[1]) {
    if (event.provider_ready && snapshot.event_remaining !== 0)
      return action('open','做一张','正在征集灵感','create');
    if (Number(event.upload_max_bytes)>0)
      return action('upload','上传作品','开放上传','upload');
    return browse('paused','生成暂不可用');
  }
  if (now < times[2]) return browse('review','投稿结束 · 正在审核');
  if (now < times[3]) {
    const voting = snapshot.voting;
    const eligible = voting?.mode === 'builtin'
      ? voting.phase === 'open' && voting.counts?.some(row => row.eligible && gallery.some(e => e.id === row.entry_id))
      : Boolean(snapshot.voting_url);
    return available && eligible && !snapshot.voting_preview
      ? action('vote','去投票','一起为灵感投票','gallery')
      : browse('review','投稿已截止');
  }
  return snapshot.awards?.some(a => gallery.some(e => e.id === a.entry_id))
    ? action('results','看结果','本期结果已公布','awards')
    : browse('closed','本期已结束');
}

// Re-read at the next deadline, also while an unattended screen stays open.
// No private snapshot or visitor cookie needed. Dispose on leaving the street.
export function watchCoffee(endpoint, onUpdate, page = document) {
  let timer, request, stopped = false;
  const clear = () => { clearTimeout(timer); request?.abort(); };
  async function sync() {
    clear();
    if (page.hidden || stopped) return;
    const controller = request = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    let data;
    try {
      const response = await fetch(endpoint, {cache:'no-store', credentials:'omit',signal:controller.signal});
      if (response.ok) data = await response.json();
    } catch { /* Keep the local exhibition available while disconnected. */ }
    finally { clearTimeout(timeout); }
    if (controller !== request || stopped || page.hidden) return;
    const entry = coffeeEntry(data);
    const event = entry.id ? data.event : null;
    const changes = event ? [event.opens_ms,event.deadline_ms,event.voting_opens_ms,event.voting_closes_ms]
      .map(t => Number(t)-Number(data.server_ms)).filter(delay => delay>0) : [];
    timer = setTimeout(sync, Math.max(1000, Math.min(60000, ...changes)));
    onUpdate(entry,event,sync);
  }
  page.addEventListener('visibilitychange',sync);
  page.defaultView?.addEventListener('online',sync);
  sync();
  return () => {
    stopped = true;
    clear();
    page.removeEventListener('visibilitychange',sync);
    page.defaultView?.removeEventListener('online',sync);
  };
}

export function connectShop(sheet) {
  const topic=sheet.querySelector('#street-shop-topic');
  const link=sheet.querySelector('#street-shop-entry');
  const stop=watchCoffee(new URL('./api/creative/public',document.baseURI),(entry,event,retry)=>{
    if (!sheet.isConnected) { stop(); return; }
    topic.textContent=event ? event.topic+' · '+entry.status : entry.status;
    link.textContent=event ? entry.label : '重试';
    link.href=entry.target==='exhibit' && event ? '/disp/#track' : './coffee-contest.html?source=street-cafe'+
      ({gallery:'#gallery',awards:'#awards',upload:'#choose-upload',exhibit:'#exhibition'}[entry.target] || '');
    link.onclick=event ? null : e=>{
      e.preventDefault();
      topic.textContent='正在查看活动…';
      retry();
    };
  });
  sheet.addEventListener('close',()=>{stop();link.onclick=null;link.href='./coffee-contest.html?source=street-cafe'},{once:true});
}
