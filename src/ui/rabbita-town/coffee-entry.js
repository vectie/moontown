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
  if (['paused','revoked'].includes(snapshot.activity?.status)) {
    return {phase:'paused',label:gallery.length?'看作品':'查看活动',status:snapshot.activity.status==='revoked'?'本期已停止':'活动暂停',target:gallery.length?'gallery':'topic',id:event.id};
  }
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
    const approved=new Set(gallery.map(work=>work.id));
    const eligible = voting?.mode === 'builtin'
      ? voting.phase === 'open' && voting.counts?.some(row => row.eligible && approved.has(row.entry_id))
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
      const address = typeof endpoint==='function' ? await endpoint(controller.signal) : endpoint;
      const response = await fetch(address, {cache:'no-store', credentials:'omit',signal:controller.signal});
      if (response.ok) data = await response.json();
    } catch { /* Keep the local exhibition available while disconnected. */ }
    finally { clearTimeout(timeout); }
    if (controller !== request || stopped || page.hidden) return;
    const entry = coffeeEntry(data);
    const event = entry.id ? data.event : null;
    const changes = event ? [event.opens_ms,event.deadline_ms,event.voting_opens_ms,event.voting_closes_ms]
      .map(t => Number(t)-Number(data.server_ms)).filter(delay => delay>0) : [];
    timer = setTimeout(sync, Math.max(1000, Math.min(60000, ...changes)));
    const exhibit=event && entry.phase!=='paused' ? exhibitedWorks(data) : [];
    onUpdate(entry,event,sync,exhibit);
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
  const art=sheet.querySelector('#street-shop-art');
  const mine=sheet.querySelector('a[href*="wall=mine"]');
  const root=new URL('./',document.baseURI);
  const series=new URL(location.href).searchParams.get('series');
  const endpoint=series?async signal=>new URL('api/activities/'+await resolveRound(series,root,signal)+'/public',root):new URL('api/creative/public',root);
  const stop=watchCoffee(endpoint,(entry,event,retry,exhibit)=>{
    if (!sheet.isConnected) { stop(); return; }
    const page=new URL('coffee-contest.html?source=street-cafe',root);
    if(series)page.searchParams.set('series',series);
    if(series && event)page.searchParams.set('activity',event.id);
    mine.href=page.href+'&wall=mine#gallery';
    showExhibit(art,exhibit[0],new URL(series && event?'api/activities/'+event.id+'/':'api/creative/',root));
    topic.textContent=event ? event.topic+' · '+entry.status : entry.status;
    const archived=entry.target==='exhibit';
    link.textContent=event ? (archived && series?'查看活动':entry.label) : '重试';
    link.href=page.href+({gallery:'#gallery',awards:'#awards',upload:'#choose-upload',exhibit:series?'':'#exhibition'}[entry.target] || '');
    link.onclick=event ? null : e=>{
      e.preventDefault();
      topic.textContent='正在查看活动…';
      retry();
    };
  });
  sheet.addEventListener('close',()=>{stop();showExhibit(art,null);link.onclick=null;link.href='./coffee-contest.html?source=street-cafe'},{once:true});
}

// Resolve only within the selected organizer's approved application. The
// publication list is server-filtered. A link to a work always stays pinned.
export function currentRound(program,series) {
  const now=Number(program.server_ms);
  if (!Number.isFinite(now) || !series) return null;
  const rounds=(program.activities||[]).filter(a=>a.application_id===series &&
    ['published','paused'].includes(a.status) && /^[a-zA-Z0-9_-]{1,128}$/.test(a.id))
    .sort((a,b)=>Number(b.opens_ms)-Number(a.opens_ms) || a.id.localeCompare(b.id));
  return rounds.find(a=>a.opens_ms<=now && now<=a.awards_ms) ||
    rounds.findLast(a=>a.opens_ms>now) || rounds[0] || null;
}
export async function resolveRound(series,root,signal) {
  const response=await fetch(new URL('api/program/public',root),{signal,credentials:'omit',cache:'no-store'});
  if(!response.ok)throw new Error('活动暂未连接');
  const round=currentRound(await response.json(),series);
  if(!round)throw new Error('本系列暂未发布活动');
  return round.id;
}

export function exhibitedWorks(data) {
  return (data?.gallery||[]).filter(work=>work.showcase===true && /^[a-f0-9]{64}$/.test(work.generation_id));
}
export function showExhibit(container,work,root) {
  if (!container) return;
  if (!work) {
    container.replaceChildren();
    container.hidden=true;
    return;
  }
  const url=new URL('images/'+work.generation_id+'/thumb',root).href;
  if (container.querySelector('img')?.src===url) return;
  const img=document.createElement('img');
  img.alt=work.title;
  img.onload=()=>{if(img.isConnected)container.hidden=false;};
  img.onerror=()=>{if(img.isConnected)showExhibit(container,null);};
  container.hidden=true;
  container.replaceChildren(img);
  img.src=url;
}

const channelName={'street-cafe':'咖啡亭','display-qr':'大屏扫码','display-direct':'大屏直达','activity-direct':'直接访问','work-share':'作品分享','merchant':'店方链接'};
export function recapLines(data) {
  const stats=data.recap;
  if(!data.viewer?.operator || data.activity?.management_allowed===false || !stats ||
    data.event.id!==stats.event_id || data.revision!==stats.revision) return [];
  const rows=[
    '完成 '+stats.works+' 件 · 投稿 '+stats.submitted+' 件 · 展出 '+stats.approved+' 件',
    '创作身份 '+stats.creators+' 个（含访客） · 待审 '+stats.pending+' 件 · 失败 '+stats.failed+' 次',
    '授权橱窗 '+stats.exhibits+' 件'
  ];
  if(stats.works)rows.push('投稿比例 '+stats.submitted+' / '+stats.works+'（按作品去重，含后续撤回）');
  else rows.push('尚无完成作品，无法计算投稿比例。');
  for (const row of stats.channels) {
    rows.push((channelName[row.source]||'来源未知')+' · 完成 '+row.works+' · 投稿 '+row.submitted+' · 展出 '+row.approved);
  }
  rows.push('依据创作时的入口。到访人数、复访率和到店转化尚无数据。');
  return rows;
}
