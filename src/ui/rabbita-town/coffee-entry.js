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
function observePublic(page,read,paint) {
  let timer, request, stopped=false;
  const clear=()=>{ clearTimeout(timer); request?.abort(); };
  async function sync() {
    clear();
    if(page.hidden || stopped)return;
    const controller=request=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),8000);
    let data;
    try { data=await read(controller.signal); }
    catch { /* A stale invitation or withdrawn picture must not survive a failed refresh. */ }
    finally { clearTimeout(timeout); }
    if(controller!==request || stopped || page.hidden)return;
    const delay=paint(data,sync);
    if(!stopped)timer=setTimeout(sync,Math.max(1000,Math.min(60000,delay || 60000)));
  }
  page.addEventListener('visibilitychange',sync);
  page.defaultView?.addEventListener('online',sync);
  sync();
  return ()=>{
    stopped=true;clear();
    page.removeEventListener('visibilitychange',sync);
    page.defaultView?.removeEventListener('online',sync);
  };
}

async function publicData(address,signal) {
  const response=await fetch(address,{cache:'no-store',credentials:'omit',signal});
  if(response.ok)return response.json();
}

export function watchCoffee(endpoint,onUpdate,page=document) {
  return observePublic(page,async signal=>{
    const address=typeof endpoint==='function'?await endpoint(signal):endpoint;
    return publicData(address,signal);
  },(data,retry)=>{
    const entry=coffeeEntry(data);
    const event=entry.id?data.event:null;
    onUpdate(entry,event,retry,event && entry.phase!=='paused'?exhibitedWorks(data):[]);
    if(!event)return;
    const changes=[event.opens_ms,event.deadline_ms,event.voting_opens_ms,event.voting_closes_ms,event.awards_ms]
      .map(t=>Number(t)-Number(data.server_ms)+(t===event.awards_ms?1:0)).filter(delay=>delay>0);
    return Math.min(...changes);
  });
}

// One public object has a stable original and, optionally, a changing next step.
// Never carry an old period's id into the invitation for the current round.
export function visitLinks(scope,root,exhibit) {
  const work=exhibit?.work, id=exhibit?.activity_id, link=exhibit?.link;
  if(scope?.key!=='venue' || !scope.value || work?.retain!==true || work.showcase!==true ||
     ![work.id,work.generation_id,id].every(v=>/^[a-f0-9]{64}$/.test(v)))return null;
  const original=new URL('coffee-contest.html',root);
  original.search=new URLSearchParams({venue:scope.value,activity:id,entry:work.id,source:'street-cafe'});
  let next=null;
  if(['events','stories'].includes(link?.section) && /^[a-zA-Z0-9_-]{1,80}$/.test(link.id)){
    const url=new URL('./',root);
    url.search=new URLSearchParams({view:'living-room',place:'cafe',venue:scope.value,
      community:'1','street-content':link.section+'/'+link.id});
    next={href:url.href,label:link.section==='stories'?'看讲解':'去听讲解',title:link.title};
  }
  return {work,original:original.href,images:new URL('api/activities/'+id+'/',root),next};
}

export function watchVenue(scope,root,update,page=document) {
  if(scope?.key!=='venue' || !scope.value)return ()=>{};
  const url=new URL('api/program/window/'+scope.value,root);
  return observePublic(page,signal=>publicData(url,signal),data=>{
    update(visitLinks(scope,root,data?.exhibit));
  });
}

export function showVisit(container,visit) {
  if(!visit){showExhibit(container,null);return;}
  showExhibit(container,visit.work,visit.images,visit.original);
  if(container.id==='street-shop-art'){
    const label=container.querySelector('.visit-credit') || document.createElement('div');
    label.className='visit-credit';
    label.textContent=[visit.work.title,visit.work.display_name].filter(Boolean).join(' · ');
    if(!label.isConnected)container.append(label);
  }
  const old=container.querySelector('.visit-next');
  if(!visit.next){old?.remove();return;}
  const link=old || document.createElement('a');
  link.className='visit-next';
  link.href=visit.next.href;
  link.textContent=visit.next.label;
  link.title=visit.next.title;
  link.setAttribute('aria-label',visit.next.label+' · '+visit.next.title);
  if(!old)container.append(link);
}

// A kept work and today's rotating gallery share one slot. The two clocks
// never borrow each other's image root or replace the current invitation.
export function shopArtwork(container,scope,root,onVisit) {
  let kept=null,current=null,images=null;
  const paint=()=>kept?showVisit(container,kept):showExhibit(container,current,images);
  const stop=watchVenue(scope,root,visit=>{kept=visit;paint();onVisit?.(visit);});
  return {
    update(event,work){
      current=work;
      images=new URL(scope && event?'api/activities/'+event.id+'/':'api/creative/',root);
      paint();
    },
    close(){stop();showExhibit(container,null);}
  };
}

export function connectShop(sheet) {
  const topic=sheet.querySelector('#street-shop-topic');
  const link=sheet.querySelector('#street-shop-entry');
  const art=sheet.querySelector('#street-shop-art');
  const mine=sheet.querySelector('a[href*="wall=mine"]');
  const root=new URL('./',document.baseURI);
  const scope=shopScope(location.href);
  const endpoint=publicEndpoint(scope,root);
  const artwork=shopArtwork(art,scope,root);
  const stop=watchCoffee(endpoint,(entry,event,retry,exhibit)=>{
    if (!sheet.isConnected) { stop();artwork.close();return; }
    const page=new URL('coffee-contest.html?source=street-cafe',root);
    if(scope)page.searchParams.set(scope.key,scope.value);
    if(scope && event)page.searchParams.set('activity',event.id);
    mine.hidden=Boolean(scope && !event);
    mine.href=page.href+'&wall=mine#gallery';
    artwork.update(event,exhibit[0]);
    topic.textContent=event ? event.topic+' · '+entry.status : entry.status;
    const archived=entry.target==='exhibit';
    link.hidden=false;
    link.textContent=event ? (archived && scope?'查看活动':entry.label) : '重试';
    link.href=page.href+({gallery:'#gallery',awards:'#awards',upload:'#choose-upload',exhibit:scope?'':'#exhibition'}[entry.target] || '');
    link.onclick=event ? null : e=>{
      e.preventDefault();
      topic.textContent='正在查看活动…';
      retry();
    };
  });
  sheet.addEventListener('close',()=>{stop();artwork.close();link.onclick=null;link.removeAttribute('href');mine.hidden=true},{once:true});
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
// Never silently lose an address (including a blank or ambiguous one).
export function shopScope(href) {
  const params=new URL(href).searchParams;
  const keys=['venue','series'].filter(key=>params.has(key));
  if(!keys.length)return null;
  const key=keys[0], values=params.getAll(key);
  const value=keys.length===1 && values.length===1 && /^[a-z0-9_-]{1,128}$/i.test(values[0]) ? values[0] : '';
  return {key,value};
}

export function publicEndpoint(scope,root) {
  return scope
    ? async signal=>new URL('api/activities/'+await resolveRound(scope,root,signal)+'/public',root)
    : new URL('api/creative/public',root);
}

export function shopRound(program,scope) {
  if(!scope?.value)return null;
  const series=scope.key==='venue'
    ? program.venues?.find(venue=>venue.id===scope.value)?.application_id
    : scope.value;
  return currentRound(program,series);
}

export async function resolveRound(scope,root,signal) {
  // Preserve existing display clients during a rolling upgrade.
  if(typeof scope==='string')scope={key:'series',value:scope};
  if(!scope?.value)throw new Error('活动链接无效');
  const response=await fetch(new URL('api/program/public',root),{signal,credentials:'omit',cache:'no-store'});
  if(!response.ok)throw new Error('活动暂未连接');
  const round=shopRound(await response.json(),scope);
  if(!round)throw new Error('暂无公开活动');
  return round.id;
}

// Generate only on explicit request or when a scoped display is connected.
export async function shopCode(href) {
  const {matrix}=await import('./coffee-qr.js');
  const [size,...pixels]=matrix(href);
  if(!size || pixels.length!==size*size)throw new Error('无法生成二维码');
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=(size+8)*8;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#111';
  pixels.forEach((bit,i)=>{if(bit)ctx.fillRect((4+i%size)*8,(4+Math.floor(i/size))*8,8,8)});
  return canvas;
}

export function exhibitedWorks(data) {
  return (data?.gallery||[]).filter(work=>work.showcase===true && /^[a-f0-9]{64}$/.test(work.generation_id));
}
export function showExhibit(container,work,root,original) {
  if (!container) return;
  if (!work) {
    container.replaceChildren();
    container.hidden=true;
    return;
  }
  const url=new URL('images/'+work.generation_id+'/thumb',root).href;
  if (container.querySelector('img')?.src===url &&
      container.querySelector('.visit-original')?.href===original)return;
  const img=document.createElement('img');
  img.alt=work.title;
  img.onload=()=>{if(img.isConnected)container.hidden=false;};
  img.onerror=()=>{if(img.isConnected)showExhibit(container,null);};
  container.hidden=true;
  if(original){
    const link=document.createElement('a');
    link.className='visit-original';
    link.href=original;
    link.title=work.title;
    link.append(img);
    container.replaceChildren(link);
  }else container.replaceChildren(img);
  img.src=url;
}

const channelName={'street-cafe':'咖啡亭','display-qr':'大屏扫码','display-direct':'大屏直达','activity-direct':'直接访问','work-share':'作品分享','merchant':'店方链接'};
// Remember one prior activity per account and printed address, never the work.
// Re-opening it still requires the ordinary authenticated projection.
export function previousActivity(storage,scope,actor,activity,hasWorks) {
  if(!actor || !scope?.value || !/^[a-z0-9_-]{1,128}$/i.test(activity || ''))return '';
  const key='town-work-history:'+JSON.stringify([actor,scope.key,scope.value]);
  try {
    const known=(storage.getItem(key)||'').split(',').filter(s=>/^[a-z0-9_-]{1,128}$/i.test(s));
    const previous=known.find(id=>id!==activity) || '';
    if(hasWorks && !known.includes(activity))storage.setItem(key,[activity,previous].filter(Boolean).join(','));
    return previous;
  } catch {return '';}
}

function verifiedRecap(data) {
  const stats=data.recap;
  return data.viewer?.operator && data.activity?.management_allowed!==false && stats &&
    data.event?.id===stats.event_id && data.revision===stats.revision ? stats : null;
}

export function recapSuggestion(data) {
  const stats=verifiedRecap(data);
  if(!stats)return '';
  if(stats.pending>0)return '先审核剩余 '+stats.pending+' 件投稿，再判断展出结果。';
  if(stats.failed>0)return '有 '+stats.failed+' 次创作失败。下一期先试跑一次创作。';
  if(stats.works>0 && stats.submitted===0)return '完成 '+stats.works+' 件，尚无人投稿。先问问大家是想私藏，还是没找到投稿入口。';
  if(stats.approved>0 && stats.exhibits===0)return '已展出 '+stats.approved+' 件，尚无橱窗授权。下一期在投稿时说明橱窗用途。';
  return '';
}

export function launchAvailability(app,now) {
  const grant=app?.grant;
  if(!grant || grant.status!=='active')return {allowed:false,reason:'活动授权不可用'};
  if(Number(now)<Number(grant.starts_ms))return {allowed:false,reason:'授权尚未开始'};
  if(Number(now)>=Number(grant.ends_ms))return {allowed:false,reason:'活动授权已到期'};
  if(Number(grant.remaining_instances)<=0 || Number(grant.remaining_generation_quota)<=0)return {allowed:false,reason:'授权额度已用完'};
  return {allowed:true,reason:''};
}

export function renewalSource(program,round) {
  if(!round?.may_manage || round.status!=='published')return null;
  const app=program.applications.find(row=>row.id===round.application_id);
  if(!launchAvailability(app,program.server_ms).allowed)return null;
  if(program.activities.some(other=>other.application_id===round.application_id &&
    Number(other.opens_ms)>Number(round.opens_ms) && other.status!=='revoked'))return null;
  const earliest=Math.max(Number(program.server_ms)+300000,Number(round.awards_ms || 0)+60000);
  return Number(app.grant.ends_ms)-Math.ceil(earliest/60000)*60000>=1800000?app:null;
}

export function recapLines(data) {
  const stats=verifiedRecap(data);
  if(!stats)return [];
  const rows=[recapSuggestion(data)].filter(Boolean);
  rows.push(
    '完成 '+stats.works+' 件 · 投稿 '+stats.submitted+' 件 · 展出 '+stats.approved+' 件',
    '创作身份 '+stats.creators+' 个（含访客） · 待审 '+stats.pending+' 件 · 失败 '+stats.failed+' 次',
    '授权橱窗 '+stats.exhibits+' 件'
  );
  if(stats.works)rows.push('投稿比例 '+stats.submitted+' / '+stats.works+'（按作品去重，含后续撤回）');
  else rows.push('尚无完成作品，无法计算投稿比例。');
  for (const row of stats.channels) {
    rows.push((channelName[row.source]||'来源未知')+' · 完成 '+row.works+' · 投稿 '+row.submitted+' · 展出 '+row.approved);
  }
  rows.push('依据创作时的入口。到访人数、复访率和到店转化尚无数据。');
  return rows;
}

// Public archive only. Never read an account or keep a copy of an image.
// A pinned key is resolved against the current catalog on every visit.
export function archiveChoice(works, pinned, now) {
  if(!works.length)return undefined;
  const saved=works.find(row=>row.work.thumb===pinned);
  return saved || works[Math.floor((now+8*3600000)/86400000)%works.length];
}

// A shop address never borrows an unrelated piece from the general archive.
function venuePreview(frame,scope) {
  const launch=document.createElement('button'), image=document.createElement('img'), title=document.createElement('span');
  launch.className='street-art-preview';
  launch.type='button';
  launch.hidden=true;
  launch.onclick=()=>document.getElementById('street-cafe')?.click();
  image.alt='';
  image.onload=()=>{launch.hidden=false;};
  image.onerror=()=>{launch.hidden=true;};
  launch.append(image,title);
  frame.replaceChildren(launch);
  const stop=watchVenue(scope,new URL('./',document.baseURI),visit=>{
    if(!frame.isConnected){stop();return;}
    if(!visit){launch.hidden=true;image.removeAttribute('src');return;}
    title.textContent=visit.work.title;
    const thumb=new URL('images/'+visit.work.generation_id+'/thumb',visit.images);
    if(image.src!==thumb.href){launch.hidden=true;image.src=thumb.href;}
  });
}

export async function streetWindow(frame, catalog) {
  const scope=globalThis.location && shopScope(location.href);
  if(scope)return venuePreview(frame,scope);
  const {awardGroups,workCaption}=catalog || await import(new URL('coffee-archive.js',import.meta.url).href);
  if(!frame.isConnected) return;
  const works=awardGroups.flatMap(group=>group.works.map(work=>({group,work})));
  if(!works.length) return;
  const key='town-public-window';
  let saved='';
  try { saved=localStorage.getItem(key)||''; } catch {}
  let current=archiveChoice(works,saved,Date.now());
  const create=(tag,cls,label='')=>{
    const el=document.createElement(tag);
    el.className=cls;el.textContent=label;
    if(tag==='button') el.type='button';
    return el;
  };
  const launch=create('button','street-art-preview');
  const thumb=create('img','');
  thumb.alt='';thumb.decoding='async';
  const name=create('span','');
  launch.append(thumb,name);
  const dialog=create('dialog','street-shop street-gallery');
  const head=create('header','nh-header');
  const title=create('h2','');
  const close=create('button','town-ui-icon-button','×');
  close.setAttribute('aria-label','回到街区');close.title='回到街区';
  const photo=create('img','street-gallery-image');
  const caption=create('p','');
  const actions=create('div','nh-actions');
  const keep=create('button','nh-button');
  const next=create('button','nh-button nh-button-primary','下一幅');
  head.append(title,close);actions.append(keep,next);next.hidden=works.length<2;
  dialog.append(head,photo,caption,actions);
  const updatePin=()=>{
    keep.textContent=saved===current.work.thumb?'取消保留':'留在橱窗';
    keep.setAttribute('aria-pressed',String(saved===current.work.thumb));
  };
  function select(row) {
    current=row;
    const {work,group}=row;
    name.textContent=work.title;
    launch.setAttribute('aria-label','往期选展 · '+work.title);
    launch.title=workCaption(group,work);
    title.textContent=work.title;
    caption.textContent=launch.title;
    dialog.setAttribute('aria-label',work.title);
    photo.alt=work.title;
    updatePin();
    thumb.src='/disp/'+work.thumb;
    if(dialog.open) photo.src='/disp/'+work.full;
  }
  launch.hidden=true;
  thumb.onload=()=>{launch.hidden=false;};
  thumb.onerror=()=>{launch.hidden=true;};
  photo.onerror=()=>{photo.hidden=true;caption.textContent='作品暂时无法查看';};
  photo.onload=()=>{photo.hidden=false;};
  launch.onclick=()=>{dialog.showModal();photo.src='/disp/'+current.work.full;};
  close.onclick=()=>dialog.close();
  dialog.onclose=()=>{
    photo.removeAttribute('src');
    select(archiveChoice(works,saved,Date.now()));
    launch.focus({preventScroll:true});
  };
  keep.onclick=()=>{
    const target=saved===current.work.thumb?'':current.work.thumb;
    try {
      if(target)localStorage.setItem(key,target);else localStorage.removeItem(key);
      saved=target;updatePin();
    } catch {keep.textContent='本机无法保留';keep.disabled=true;}
  };
  next.onclick=()=>select(works[(works.indexOf(current)+1)%works.length]);
  frame.replaceChildren(launch,dialog);
  select(current);
}
