import {awardGroups,prizeItems,workCaption,tickerDuration} from './display-awards.js?v=5';
const display=document.querySelector('.display'),track=document.querySelector('#track'),motion=document.querySelector('#motion');
const dialog=document.querySelector('#detail'),detailImage=document.querySelector('#detail-image'),detailPrize=document.querySelector('#detail-prize');
// The installed app is an unattended exhibition, with its own Pause control.
// Ordinary browser visits continue to respect the visitor's reduced-motion preference.
const exhibition=typeof window.lepusa?.invoke==='function';
if(exhibition){
 const root=document.documentElement;let timer,lastPointer;
 const hide=()=>{if(root.dataset.cursorHidden!=='true')root.dataset.cursorHidden='true'};
 const reveal=()=>{if(root.dataset.cursorHidden!=='false')root.dataset.cursorHidden='false';clearTimeout(timer);timer=setTimeout(hide,1800)};
 document.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse')return;
  if(lastPointer&&Math.hypot(event.clientX-lastPointer.x,event.clientY-lastPointer.y)<4)return;
  lastPointer={x:event.clientX,y:event.clientY};reveal();
 },{passive:true});
 document.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse')reveal();else hide()},{passive:true});
 document.addEventListener('keydown',hide);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);hide()}});
 hide();
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let manualPaused=!exhibition&&reduced.matches,focused=false,playbackChosen=false,keyboardNavigation=false;
const direct=document.querySelector('.join-direct');
const scan=document.querySelector('.entry a');
const caption=document.querySelector('.entry figcaption');
function present(entry,event) {
 const topic=event?.topic || '主办选展';
 const title=document.querySelector('.copy h1');
 if (title.textContent!==topic) {
  title.replaceChildren(topic);
  if(topic==='就让这大雪落下') title.replaceChildren('就让这',document.createElement('br'),'大雪落下');
 }
 document.title=event?.name||'未来社区创意活动';
 document.querySelector('.series').textContent=event?.name?.split(/[：:]/)[0] || '未来社区创意活动';
 display.dataset.phase=entry.phase;
 direct.textContent=entry.label;
 caption.textContent='扫码'+entry.label;
 scan.setAttribute('aria-label',entry.label);
}
// Keep the archive and motion controls usable even on an offline kiosk.
const series=new URL(location.href).searchParams.get('series');
const kiosk=document.querySelector('#current-art');
if(series){
 direct.hidden=true;
 scan.closest('figure').hidden=true;
}
async function connect(){
 const {watchCoffee,resolveRound,showExhibit}=await import('/town/coffee-entry.js');
 const root=new URL('/town/',location.origin);
 if(series){
  if(!/^[a-z0-9_-]{1,128}$/i.test(series))throw Error('invalid series');
  const {matrix}=await import('/town/coffee-qr.js');
  const href=new URL('coffee-contest.html',root);
  href.searchParams.set('series',series);
  href.searchParams.set('source','display-direct');
  direct.href=href.href;
  href.searchParams.set('source','display-qr');
  scan.href=href.href;
  const [size,...pixels]=matrix(href.href);
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=(size+8)*8;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#111';
  pixels.forEach((bit,i)=>{if(bit)ctx.fillRect((4+i%size)*8,(4+Math.floor(i/size))*8,8,8)});
  scan.replaceChildren(canvas);
  direct.hidden=false;
  scan.closest('figure').hidden=false;
 }
 const address=async signal=>series?
  new URL('api/activities/'+await resolveRound(series,root,signal)+'/public',root):
  new URL('api/creative/public',root);
 let index=0;
 watchCoffee(address,(entry,event,retry,works)=>{
  present(entry,event);
  const allow=Boolean(event) && !(series && entry.target==='exhibit');
  direct.hidden=!allow;
  scan.closest('figure').hidden=!allow;
  const base=series && event?'api/activities/'+event.id+'/':'api/creative/';
  const work=works.length ? works[index++ % works.length] : null;
  showExhibit(kiosk,work,new URL(base,root));
 });
}
connect().catch(()=>{direct.hidden=true;scan.closest('figure').hidden=true});
const positions={figure:'0% 50%',tote:'50% 50%',coffee:'100% 50%'},items=[];
function sync(){const reason=manualPaused?'manual':dialog.open?'detail':focused?'keyboard':document.hidden?'hidden':'';display.dataset.pauseReason=reason;display.dataset.paused=String(!!reason);motion.querySelector('.motion-play').hidden=!manualPaused;motion.querySelector('.motion-pause').hidden=manualPaused;const label=manualPaused?'继续滚动':'暂停滚动';motion.setAttribute('aria-label',label);motion.title=label}
document.addEventListener('keydown',event=>{if(event.key==='Tab')keyboardNavigation=true},true);
document.addEventListener('pointerdown',()=>{keyboardNavigation=false;focused=false;sync()},true);
function showDetail(item){document.querySelector('#detail-title').textContent=item.title;document.querySelector('#detail-caption').textContent=item.caption;const full=item.full;detailImage.hidden=!full;detailPrize.hidden=!!full;if(full){detailImage.alt=item.title;detailImage.src=full}else{detailImage.removeAttribute('src');detailPrize.style.backgroundPosition=positions[item.sprite];detailPrize.setAttribute('aria-label',`${item.title}示意图`)}dialog.showModal();sync()}
function bindItem(button,item){button.dataset.item=String(items.length);items.push(item)}
function makeCard(group,work){const card=document.createElement('button');card.type='button';card.className='slide';card.setAttribute('aria-label',`放大查看第${group.issue}期${group.rank || '主办选展'}：${work.title}，${work.author}`);bindItem(card,{...work,caption:workCaption(group,work)});const img=document.createElement('img');img.className='slide-image';img.src=work.thumb;img.width=384;img.height=384;img.alt='';img.decoding='async';const copy=document.createElement('span');copy.className='slide-copy';for(const [cls,value] of [['slide-kicker',group.rank?'获奖作品':'主办选展 · AI'],['slide-title',work.title],['slide-author',work.author]]){const text=document.createElement('span');text.className=cls;text.textContent=value;copy.append(text)}card.append(img,copy);return card}
const cycle=document.createElement('div');cycle.className='carousel-cycle';
for(const group of awardGroups){const section=document.createElement('section');section.className='award-group';section.setAttribute('aria-label',`第${group.issue}期${group.theme} · ${group.rank || '主办选展'}`);const lead=document.createElement('div');lead.className='award-lead';const issue=document.createElement('span');issue.className='group-issue';issue.textContent=`第${group.issue}期`;const rank=document.createElement('strong');rank.className='group-rank';rank.textContent=group.rank || '主办选展';lead.append(issue,rank);
 if(group.prize){const data=prizeItems[group.prize],prize=document.createElement('button');prize.type='button';prize.className=`group-prize ${data.sprite}`;if(data.thumb)prize.style.backgroundImage=`url("${data.thumb}")`;prize.setAttribute('aria-label',`查看第${group.issue}期${group.rank}奖品：${data.title}`);bindItem(prize,{...data,caption:data.caption || (data.full?'实物奖品照片':'咖啡券示意，以主办方兑奖安排为准')});const prizeName=document.createElement('span');prizeName.className='group-prize-name';prizeName.textContent=data.title;lead.append(prize,prizeName)}
 section.append(lead);group.works.forEach(work=>section.append(makeCard(group,work)));cycle.append(section)}
track.append(cycle);
function layout(){const width=cycle.getBoundingClientRect().width,visible=document.querySelector('.carousel-viewport').getBoundingClientRect().width;if(!width)return;track.style.setProperty('--cycle-width',`${width}px`);track.style.setProperty('--duration',`${tickerDuration(width,display.clientWidth)}s`);track.querySelectorAll('[data-clone]').forEach(node=>node.remove());for(let i=1;i<Math.ceil(visible/width)+1;i++){const clone=cycle.cloneNode(true);clone.dataset.clone='true';clone.setAttribute('aria-hidden','true');clone.querySelectorAll('button').forEach(button=>button.tabIndex=-1);track.append(clone)}}
track.addEventListener('click',event=>{const card=event.target.closest('[data-item]');if(card)showDetail(items[Number(card.dataset.item)])});motion.addEventListener('click',()=>{playbackChosen=true;manualPaused=!manualPaused;sync()});track.addEventListener('focusin',()=>{focused=keyboardNavigation;sync()});track.addEventListener('focusout',event=>{focused=keyboardNavigation&&track.contains(event.relatedTarget);sync()});document.querySelector('#close-detail').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{detailImage.removeAttribute('src');sync()});document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',()=>{if(!exhibition&&!playbackChosen)manualPaused=reduced.matches;sync()});new ResizeObserver(layout).observe(display);document.fonts.ready.then(layout);layout();sync();
