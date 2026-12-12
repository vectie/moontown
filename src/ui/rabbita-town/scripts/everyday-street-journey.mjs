// Offline acceptance of the packaged town and display. All identities and
// activities are fixtures. No test traffic or writes hit the live gateway.
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
import {resolve,sep} from 'node:path'
import {mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {RUNTIME_TEXT_SNAPSHOTS} from '../runtime_snapshot_manifest.js'

const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright')
const town=resolve(process.argv[2] || fileURLToPath(new URL('../dist',import.meta.url)))
const display=fileURLToPath(new URL('../../coffee-display/',import.meta.url))
const output=process.argv[3]
if(output)await mkdir(output,{recursive:true})
const origin='https://town.test'
const now=Date.now()
const grant={status:'active',starts_ms:now-1000,ends_ms:now+20*86400000,remaining_instances:3,
  remaining_generation_quota:40,per_event_quota:8,participant_quota:2,remaining_cash_budget_cny:0}
const program={server_ms:now,revision:1,viewer:{account_id:'host'},template:{},venues:[],
  applications:['a','b'].map((id,i)=>({id,title:['春季画展','夏季画展'][i],actor:'host',grant,status:'approved'})),
  activities:['a','b'].map((id,i)=>({id:'round-'+id,application_id:id,status:'published',title:['窗前的春天','小满来信'][i],
    topic:'给未来中心的一封信',scope:'一张街区插画',first_person_solution:'画下从窗边看到的街区。',prize_plan:'主办选展',
    opens_ms:now-1000,awards_ms:now+720000,may_manage:true,event_quota:8,participant_quota:2}))}
const venue='e'.repeat(64)
let events=[],failed=false,scene='empty',writes=0,kept=null,link=null
const first='d'.repeat(64),later='f'.repeat(64)
const work={id:'c'.repeat(64),generation_id:'b'.repeat(64),showcase:true,retain:true,title:'墨色未来',display_name:'画友'}
let buyer='',priorQueries=0,cutaways=0
const originalRoute='/town/api/activities/'+first+'/images/'+work.generation_id
const errors=[]
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'})
const timeout=Number(process.env.TOWN_UI_TEST_TIMEOUT || 40000)
page.setDefaultTimeout(timeout)
page.on('pageerror',e=>errors.push(e.stack || e.message))
const shot=async name=>{
  if(!output)return
  if(['01-street','03-mobile','05-return','11-meeting','14-note'].includes(name)){
    await page.waitForFunction(()=>document.documentElement.dataset.landmarkModels==='ready')
    await page.waitForLoadState('networkidle')
  }
  await page.screenshot({path:resolve(output,name+'.png')})
}
const visit=path=>page.goto(origin+path,{waitUntil:'domcontentloaded'})
const street='/town/?view=living-room&community=0'
const visible=selector=>page.locator(selector).waitFor()
const click=selector=>page.locator(selector).click()
const mobile=()=>page.setViewportSize({width:390,height:844})
const desktop=()=>page.setViewportSize({width:1280,height:800})
const json=(route,value,status=200)=>route.fulfill({status,json:value})
await page.route('**/*',async route=>{
  const request=route.request(),url=new URL(request.url()),p=url.pathname
  if(url.origin!==origin)return route.abort()
  if(p==='/town/landmark-studio/equipment.html')cutaways++
  if(p.startsWith(originalRoute))return route.fulfill({path:resolve(display,'assets/award-second-ink-thumb.webp')})
  if(p.startsWith('/town/api/program/window/'))return json(route,{exhibit:kept?{activity_id:first,work,link}:null})
  if(p.startsWith('/town/api/program/returns/')){
    priorQueries++
    if(priorQueries===1)return json(route,{},503)
    return json(route,{account_id:buyer,activities:buyer==='reader'?[{id:first,title:'之前的一期',opens_ms:now-400000}]:[]})
  }
  if(p==='/town/platform-scope.js')return route.fulfill({contentType:'text/javascript',body:"globalThis.__MOONTOWN_PUBLIC_PLATFORM=true;globalThis.__MOONTOWN_ACCOUNT_SCOPE='public'"})
  if(p==='/town/secret-compute-room.json')return json(route,JSON.parse(RUNTIME_TEXT_SNAPSHOTS.find(s=>s.url==='./secret-compute-room.json').fallback))
  if(p==='/town/account/self.json')return json(route,{},401)
  if(p.startsWith('/town/api/neighborhood/')){
    if(failed)return json(route,{},503)
    const mine=p.endsWith('mine')
    if(mine && scene!=='mine')return json(route,{},401)
    const personal={actor_id:'visitor',can_host:false,events:[],stories:[],registrations:[
      {event_id:'g3',state:'confirmed',question:'从哪边进？',answer:'从南门进，乘电梯到三层。',contact:'never-show'}],followups:[]}
    return json(route,{ok:true,payload:{schema:'moontown.neighborhood.v1',revision:3,events,
      stories:scene==='mine'?[{id:'note',title:'窗边的画',state:'published',event_id:'g3',body:'会后的记录'}]:[],mine:mine?personal:null}})
  }
  if(p==='/town/api/program/actions'){
    const {action,payload,expected_actor_id}=request.postDataJSON()
    if(action==='set-exhibit'){
      assert.equal(expected_actor_id,'host')
      assert.deepEqual(payload,{venue_id:venue,application_id:'b',expected_revision:2,activity_id:first,entry_id:work.id,event_id:'g3'})
      kept={activity_id:first,entry_id:work.id,event_id:'g3'}
      link={section:'events',id:'g3',title:'一层发起的画友会'}
      program.venues[0].exhibit=kept
      program.venues[0].revision++;program.revision++
      return json(route,program)
    }
    assert.equal(action,'bind-venue');assert.equal(expected_actor_id,'host')
    if(writes===0)assert.deepEqual(payload,{name:'一层咖啡亭',application_id:'a'})
    else assert.deepEqual(payload,{venue_id:venue,expected_revision:1,application_id:'b'})
    program.venues=[{name:'一层咖啡亭',id:venue,application_id:payload.application_id,revision:++writes}]
    program.revision++
    return json(route,program)
  }
  if(p==='/town/api/program/mine')return json(route,program)
  if(p==='/town/api/program/public')return json(route,{...program,viewer:{},applications:[],activities:program.activities.map(({lesson,...a})=>a),venues:program.venues.map(({revision,exhibit,...v})=>v)})
  if(p.startsWith('/town/api/activities/') && !p.includes('/images/')){
    const id=p.split('/')[4],act=program.activities.find(a=>a.id===id)
    const own=scene==='host' && p.endsWith('mine')
    return json(route,{server_ms:own?now+730000:now,revision:2,activity:{id,status:act.status,generation_allowed:true,management_allowed:own},
      event_remaining:7,viewer:{account_id:own?'host':p.endsWith('mine')?buyer:'',operator:own},
      recap:own?{event_id:id,revision:2,works:8,submitted:0,approved:0,creators:4,exhibits:0,pending:0,failed:0,channels:[]}:null,
      event:{id,name:act.title,topic:act.title,opens_ms:now-1000,deadline_ms:now+20000,voting_opens_ms:now+30000,
        voting_closes_ms:now+60000,awards_ms:now+720000,participant_quota:2,provider_ready:true,upload_max_bytes:8388608},entries:[],generations:[],gallery:id===first?[work,{...work,id:'8'.repeat(64),retain:false,title:'仅限当期'}]:[],awards:[],review_queue:[],remaining:2})
  }
  if(p.startsWith('/town/api/creative/')){errors.push('unexpected fallback to default coffee');return json(route,{},404)}
  const root=p.startsWith('/town/')?town:p.startsWith('/disp/')?resolve(display):''
  const path=resolve(root,p.slice(6)||'index.html')
  if(root && path.startsWith(root+sep)){
    try{return await route.fulfill({path})}catch{}
  }
  errors.push(p)
  return json(route,{},404)
})
// The same fixtures and packed files as the journey. Keep test instrumentation
// out of production and measure the first rendered model, not the HTML shell.
async function profileStreet(){
  await page.emulateMedia({reducedMotion:'no-preference'})
  const cdp=await page.context().newCDPSession(page)
  await cdp.send('Performance.enable')
  const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]))
  await page.addInitScript(compact=>{
    if(compact)Object.defineProperty(navigator,'deviceMemory',{value:4,configurable:true})
    window.probe={street:0,campus:0,cutaway:0}
    const p=window.probe
    if(window===parent){
      document.addEventListener('load',e=>{
        if(!p.street && e.target.matches?.('.street-art-preview img'))
          requestAnimationFrame(()=>{p.street=Math.round(performance.now())})
      },true)
      document.addEventListener('click',e=>{
        if(e.target.closest('#nh-view-equipment'))p.click=performance.timeOrigin+performance.now()
      },true)
      return
    }
    const observer=new MutationObserver(records=>{
      for(const {target} of records){
        if(target.id!=='equipment-stage')continue
        if(target.dataset.view==='overview')p.campus++
        if(!p.cutaway && target.dataset.view==='cutaway'){
          p.cutaway=Math.round(performance.now())
          p.firstFrame=Math.round(performance.timeOrigin+performance.now()-parent.probe.click)
          observer.disconnect()
        }
      }
    })
    observer.observe(document,{subtree:true,attributes:true,attributeFilter:['data-view']})
  },process.env.TOWN_COMPACT==='1')
  const activity=[{id:'g3',state:'published',title:'画友会',location:'未来中心 G 座三层',place_id:'future-center-g3',
    starts_ms:now+100000,ends_ms:now+600000,capacity:10,equipment:'ST-01'}]
  const sizes=(process.env.TOWN_WIDTHS||'390,1280,3840').split(',').map(Number)
  for(const width of sizes){
    const height=width===390?844:width===3840?2160:800
    await page.setViewportSize({width,height})
    events=[]
    await visit(street)
    await visible('.street-art-preview')
    await page.waitForFunction(()=>window.probe.street && document.documentElement.dataset.landmarkModels==='ready' && window.__townLandmarkPainter.districtReady())
    await page.waitForLoadState('networkidle')
    const start=await metrics()
    const result=await page.evaluate(async()=>{
      const canvas=document.querySelector('#energy-valley-canvas')
      const cam=window.__moontownGoldenValleyCamera, z=cam.z
      const counts=()=>window.__moontownGoldenValleyRenderBenchmark||{}, gaps=[]
      const paints=counts().invokedFullPaints||0, duration=counts().invokedFullPaintTotalMs||0
      const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve))
      const life=window.__moontownGoldenValleyCanvasLifecycle
      let composites=0,minZoom=z
      const begin=await tick()
      let last=begin
      for(let i=0;i<36;i++){
        canvas.dispatchEvent(new WheelEvent('wheel',{deltaY:i<18?54:-54,clientX:innerWidth/2,clientY:innerHeight/2,cancelable:true,bubbles:true}))
        const now=await tick()
        minZoom=Math.min(minZoom,cam.z)
        if(life.zoomPresented)composites++
        gaps.push(now-last);last=now
      }
      if(!(minZoom<z/2 && Math.abs(cam.z-z)<.001))throw Error('Wheel round trip failed')
      return {composites,baseline:!!window.__townPublicBaseline,street:window.probe.street,fcp:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0),
        compact:!!window.__townDisplay?.compact,fps:+(36000/(last-begin)).toFixed(1),maxGap:Math.round(Math.max(...gaps)),
        paintMs:+(counts().invokedFullPaintTotalMs-duration).toFixed(1),paints:counts().invokedFullPaints-paints,zoom:[z,cam.z].map(v=>+v.toFixed(3))}
    })
    const end=await metrics()
    console.log('wheel',JSON.stringify({width,...result,taskMs:Math.round(1000*(end.TaskDuration-start.TaskDuration)),
      layouts:end.LayoutCount-start.LayoutCount,heapMB:Math.round(end.JSHeapUsedSize/1048576)}))
    // A fast gesture must give up its overlay and restore live actors.
    await page.waitForFunction(()=>{
      const owner=window.__moontownGoldenValleyCanvasLifecycle
      return !owner.wheelMotion && !owner.zoomPresented && performance.now()>window.__moontownGoldenValleyCamera.zoomUntil
    })
    if(width===3840){
      const traffic=()=>page.evaluate(()=>window.__townLandmarkPainter.trafficStats())
      const a=await traffic()
      await page.waitForTimeout(400)
      const b=await traffic()
      console.log('traffic after zoom',b.visible,'visible',a.seconds!==b.seconds,JSON.stringify(a.position)!==JSON.stringify(b.position))
      if(a.visible && b.visible)assert.notDeepEqual(a.position,b.position)
    }
    if(width!==390)continue
    events=activity
    await visit('/town/?view=living-room&community=1&street-content=events/g3')
    await visible('#nh-view-equipment')
    await page.waitForLoadState('networkidle')
    assert.equal(cutaways,0)
    await page.evaluate(()=>document.getElementById('energy-valley-canvas').dispatchEvent(new PointerEvent('pointermove')))
    const t0=await metrics()
    await click('#nh-view-equipment')
    const frame=page.frameLocator('.nh-equipment iframe')
    await frame.locator('#equipment-stage[data-cutaway="ST-01"]').waitFor()
    const t1=await metrics()
    const sample=await frame.locator('#equipment-stage').evaluate(()=>({...window.probe,
      rooms:document.querySelectorAll('#equipment-rooms button').length}))
    const paints=()=>page.evaluate(()=>window.__moontownGoldenValleyRenderBenchmark?.invokedFullPaints||0)
    const startPaints=await paints()
    await page.waitForTimeout(1000)
    const hiddenPaints=(await paints())-startPaints
    await shot('cutaway')
    await frame.locator('#equipment-close-cutaway').click()
    await visible('#nh-view-equipment:focus')
    console.log('cutaway',JSON.stringify({...sample,hiddenPaints,taskMs:Math.round(1000*(t1.TaskDuration-t0.TaskDuration)),
      heapMB:Math.round(t1.JSHeapUsedSize/1048576)}))
  }
  assert.deepEqual(errors,[])
}
async function journey(){
  await visit(street)
  await visible('.street-art-preview')
  const thumb=page.locator('.street-art-preview')
  const name=await thumb.innerText()
  assert.ok(name)
  await shot('01-street')
  assert.equal(await page.evaluate(()=>!!window.__townPublicBaseline),true,'published world must load under the public gateway scope')
  for(const selector of ['#street-location','#street-me','.street-art-preview']){
    const box=await page.locator(selector).boundingBox()
    assert.ok(box.width>=44 && box.height>=44)
  }
  await page.locator('#street-location').focus()
  await page.keyboard.press('Enter')
  await visible('#street-overview')
  await visible('#street-fab')
  await page.keyboard.press('Escape')
  await visible('#street-location:focus')
  assert.equal(await page.locator('.street-menu[open]').count(),0)
  await click('#street-me')
  await visible('#street-mine')
  await click('#street-character')
  await visible('#street-character-dialog[open]')
  await shot('01-character')
  await page.keyboard.press('Escape')
  await page.locator('#street-character-dialog').waitFor({state:'detached'})
  await thumb.click()
  await visible('.street-gallery[open]')
  await page.waitForFunction(()=>document.querySelector('.street-gallery-image').naturalWidth>0)
  assert.equal(await page.locator('.street-gallery h2').innerText(),name)
  await page.getByRole('button',{name:'下一幅'}).click()
  const next=await page.locator('.street-gallery h2').innerText()
  assert.notEqual(next,name)
  await page.getByRole('button',{name:'留在橱窗'}).click()
  await page.waitForFunction(()=>document.querySelector('.street-gallery-image').naturalWidth>0)
  await shot('02-gallery')
  await page.keyboard.press('Escape')
  await visible('.street-art-preview:focus')
  await mobile()
  await visit(street)
  await visible('.street-art-preview')
  assert.equal(await thumb.innerText(),next)
  await shot('03-mobile')
  await page.waitForFunction(()=>document.documentElement.dataset.landmarkModels==='ready')
  assert.ok(await page.evaluate(()=>window.__moontownGoldenValleyCamera.z<=6.4),'mobile entry uses the phone camera after history restoration')
  await click('#street-location')
  await visible('.street-places a[href*="layer=compute"]')
  await click('#street-me')
  await visible('#street-character')
  assert.equal(await page.locator('.street-menu[open]').count(),1)
  await page.keyboard.press('Escape')
  await click('#street-events')
  await visible('#neighborhood-panel')
  assert.equal(await page.getByRole('link',{name:'看往期选展'}).getAttribute('href'),'/disp/#track')
  await click('#neighborhood-close')
  await visible('#street-events:focus')
  failed=true
  await visit(street)
  await visible('#street-events[title="暂未连接"]')
  assert.equal(await thumb.count(),0)
  failed=false
  await click('#street-events')
  await visible('.street-art-preview')
  console.log('Empty day, pin, focus, offline and mobile return passed')
  await desktop()
  events=['other','g3'].map((id,i)=>({id,state:'published',title:['露台晨读','一层发起的画友会'][i],location:'未来中心 G 座三层',
    place_id:i?'future-center-g3':'',starts_ms:now+100000,ends_ms:now+600000,capacity:10}))
  await visit(street+'&layer=indoor&building=future-center-g3')
  await visible('.town-space-host canvas')
  await click('#g3-events')
  await page.getByText('一层发起的画友会').first().waitFor()
  assert.equal(await page.getByText('露台晨读').first().isVisible(),false)
  await shot('04-room')
  await page.locator('.space-toolbar').getByRole('button',{name:'全层'}).click()
  await page.locator('.space-toolbar').getByRole('button',{name:'复位'}).click()
  await mobile()
  await shot('04-room-mobile')
  const meeting=page.locator('#neighborhood-panel .nh-card').filter({hasText:'一层发起的画友会'})
  await meeting.click({position:{x:50,y:60}})
  await visible('#neighborhood-back:focus')
  await page.keyboard.press('Enter')
  await visible('#neighborhood-panel .nh-card-open:focus')
  assert.equal(await page.locator('.pack-bridge-launch:visible,.street-floor .space-objects:visible').count(),0)
  assert.equal(await page.locator('.street-floor').evaluate(el=>el.scrollWidth<=el.clientWidth),true)
  await desktop()
  await click('#neighborhood-close')
  await visible('#g3-events:focus')
  scene='mine'
  await visit(street)
  await click('#street-events')
  const panel=page.locator('#neighborhood-panel')
  await click('#neighborhood-back')
  await visible('#nh-open-events-g3:focus')
  await panel.getByText('我的',{exact:true}).first().click()
  await panel.getByText(/从南门进/).waitFor()
  assert.ok(!(await panel.innerText()).includes('never-show'))
  await shot('05-return')
  await panel.getByText('会后笔记',{exact:true}).click()
  await panel.getByText('会后的记录').waitFor()
  await page.getByRole('button',{name:'返回我的街区'}).click()
  await visible('#nh-open-stories-note:focus')
  await panel.getByText(/从南门进/).waitFor()
  console.log('Room, private answer, public note and back passed')
  await visit('/town/activity-program.html')
  const channels=id=>page.locator('#channels-'+id)
  await channels('a').locator('summary').click()
  await channels('a').locator('input').fill('一层咖啡亭')
  await channels('a').getByText('生成店码').click()
  await visible('.venue-qr canvas')
  const shop=await channels('a').getByText('常驻入口').getAttribute('href')
  const kiosk=await channels('a').getByText('现场大屏').getAttribute('href')
  const place=await channels('a').getByText('咖啡亭',{exact:true}).getAttribute('href')
  assert.ok(shop.includes('venue='+venue))
  await shot('06-venue')
  await channels('b').locator('summary').click()
  await channels('b').locator('select').selectOption(venue)
  page.once('dialog',d=>d.dismiss())
  await channels('b').getByText('确认切换企划').click()
  assert.equal(writes,1)
  page.once('dialog',d=>d.accept())
  await channels('b').getByText('确认切换企划').click()
  await visible('#channels-b .venue-qr canvas')
  assert.equal(writes,2)
  assert.equal(await channels('b').getByText('常驻入口').getAttribute('href'),shop)
  await visit(kiosk)
  await visible('.qr-frame canvas')
  assert.equal(await page.locator('.copy h1').innerText(),'小满来信')
  await visit(new URL(place,origin+'/town/').pathname+new URL(place,origin+'/town/').search)
  await click('#street-cafe')
  await page.locator('#street-shop-topic').filter({hasText:'小满来信'}).waitFor()
  const target=await page.locator('#street-shop-entry').getAttribute('href')
  assert.equal(new URL(target,origin).searchParams.get('activity'),'round-b')
  await click('#street-shop-entry')
  await page.waitForURL(/coffee-contest\.html/)
  await page.waitForFunction(()=>document.querySelector('.town-link').href.includes('venue='))
  await visit('/town/coffee-contest.html?series=a')
  await page.waitForURL(/activity=round-a/)
  scene='host'
  program.activities[1].lesson='只改海报的位置'
  await visit('/town/coffee-contest.html?activity=round-b#moderation')
  await click('#recap summary')
  await page.getByText('本期尝试 · 只改海报的位置').waitFor()
  await click('#renew-round')
  await page.getByText(/上期 · 完成 8 件/).waitFor()
  assert.equal(await page.locator('#launch-name').inputValue(),'小满来信')
  assert.equal(await page.locator('#launch-cash').inputValue(),'0')
  assert.equal(await page.locator('#launch-topic').inputValue(),'给未来中心的一封信')
  assert.equal(await page.locator('#launch-scope').inputValue(),'一张街区插画')
  assert.equal(writes,2)
  await shot('07-renew')
  await visit('/town/coffee-contest.html?venue=missing')
  await page.getByText('暂无公开活动').waitFor()
  assert.equal(await page.locator('#create-form').isVisible(),false)
  // Another round opens under the same grant. The invitation changes, the
  // retained exhibit does not. A second visitor can open the public note.
  program.activities=program.activities.filter(a=>a.application_id!=='b')
  const template={...program.activities[0],application_id:'b'}
  program.activities.push({...template,id:first,title:'之前的一期',opens_ms:now-720000,awards_ms:now-1000},
    {...template,id:later,title:'下期征集',opens_ms:now+5000})
  events.find(e=>e.id==='g3').equipment='ST-01'
  await visit('/town/activity-program.html')
  const picker=page.locator('#exhibit-'+first)
  await click('.earlier > summary')
  await picker.locator('summary').click()
  await picker.getByLabel('关联分享').selectOption('g3')
  assert.equal(await picker.getByRole('combobox',{name:'作品'}).locator('option').count(),1)
  await picker.getByText('留在本店',{exact:true}).click()
  await picker.locator('summary').filter({hasText:'本店留展'}).waitFor()
  await visible('.exhibit-preview')
  assert.equal(await page.locator('#activity-list > :first-child').getAttribute('id'),'activity-'+first)
  await page.evaluate(()=>window.scrollTo(0,0))
  await shot('08-exhibit')
  scene='guest'
  await visit(kiosk)
  await visible('#current-art .visit-original')
  await visible('.entry a[aria-label="去听讲解"] canvas')
  assert.equal(await page.locator('.qr-frame').count(),1)
  assert.equal(await page.locator('.copy h1').innerText(),work.title)
  assert.equal(new URL(await page.locator('.entry a').getAttribute('href')).searchParams.get('street-content'),'events/g3')
  assert.equal(new URL(await page.locator('#current-art .visit-original').getAttribute('href')).searchParams.get('entry'),work.id)
  for(const [width,height] of [[1280,800],[3840,2160],[390,844]]){
    await page.setViewportSize({width,height})
    const action=page.locator(width<700?'.join-direct':'.entry a')
    await action.click({trial:true,timeout:4000})
    assert.equal(new URL(await action.getAttribute('href')).searchParams.get('street-content'),'events/g3')
    assert.ok(await page.locator('#current-art').evaluate(art=>
      art.getBoundingClientRect().bottom<=document.querySelector('.bottom-banner').getBoundingClientRect().top))
    assert.ok(await page.locator('.entry figcaption').evaluateAll(labels=>
      labels.every(label=>parseFloat(getComputedStyle(label).fontSize)>=12 && label.scrollWidth<=label.clientWidth)))
    if(width===1280)await shot('09-display')
  }
  await mobile()
  await visit('/town/coffee-contest.html?venue='+venue)
  await page.waitForURL(new RegExp('activity='+later))
  await visible('#shop-window .visit-next')
  const visibleMs=Math.round(await page.evaluate(()=>performance.now()))
  await shot('10-visit')
  await visible('#choose-upload.primary')
  assert.equal(await page.locator('#generate').isVisible(),false)
  await click('#draft-toggle')
  await page.locator('#prompt').fill('保留灵感')
  await click('#draft-toggle')
  await click('#draft-toggle')
  assert.equal(await page.locator('#prompt').inputValue(),'保留灵感')
  await click('#shop-window .visit-original')
  await visible('#gallery-grid [data-entry-id="'+work.id+'"]:focus')
  assert.equal(new URL(page.url()).searchParams.get('activity'),first)
  assert.equal(await page.locator('#shop-window img').count(),0)
  await page.goBack({waitUntil:'domcontentloaded'})
  await visible('#shop-window .visit-next')
  assert.equal(new URL(page.url()).searchParams.get('activity'),later)
  assert.equal(cutaways,0)
  await click('#shop-window .visit-next')
  await visible('#nh-view-equipment')
  assert.equal(cutaways,0)
  await shot('11-meeting')
  assert.equal(await page.locator('#neighborhood-panel .nh-tabs').count(),0)
  assert.equal(await page.locator('#neighborhood-panel [aria-label="刷新登录"]').count(),1)
  await visible('#neighborhood-back')
  const openedAt=Date.now()
  await click('#nh-view-equipment')
  const frame=page.frameLocator('.nh-equipment iframe')
  await frame.locator('#equipment-close-cutaway').waitFor({timeout:Math.max(60000,timeout)})
  await page.locator('.nh-equipment iframe').waitFor()
  await page.locator('.nh-equipment > button[hidden]').waitFor({state:'attached'})
  assert.equal(cutaways,1)
  const modelMs=Date.now()-openedAt
  await shot('12-machine')
  assert.equal(await frame.locator('#equipment-rooms button').count(),0)
  assert.equal(await frame.locator('#equipment-cycle').evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight),true)
  await frame.locator('#equipment-assemblies button').last().click()
  await frame.locator('#equipment-run').click()
  await frame.locator('#equipment-cycle').click()
  await frame.locator('#equipment-stage[data-operation="run"]').waitFor()
  await page.waitForFunction(()=>Number(document.querySelector('.nh-equipment iframe')?.contentDocument?.querySelector('#equipment-phase')?.value)>0)
  await frame.locator('#equipment-cycle').click()
  const closedAt=Date.now()
  await frame.locator('#equipment-close-cutaway').click()
  await page.locator('.nh-equipment').waitFor({state:'detached'})
  await visible('#nh-view-equipment:focus')
  console.log('Local Chromium, ms (final page to invitation, click to controls, close to focus)',visibleMs,modelMs,Date.now()-closedAt)
  scene='mine'
  link={section:'stories',id:'note',title:'窗边的画'}
  events.find(e=>e.id==='g3').state='ended'
  await visit(street+'&venue='+venue)
  await visible('.street-art-preview')
  await page.waitForFunction(()=>document.documentElement.dataset.landmarkModels==='ready')
  await click('.street-art-preview')
  await page.locator('#street-shop-art .visit-next').filter({hasText:'看讲解'}).waitFor()
  await page.waitForLoadState('networkidle')
  await shot('13-cafe')
  await click('#street-shop-art .visit-next')
  await panel.getByText('会后的记录').waitFor()
  await visible('#nh-view-equipment')
  await shot('14-note')
  await click('#nh-view-equipment')
  await frame.locator('#equipment-close-cutaway').waitFor({timeout:Math.max(60000,timeout)})
  await frame.locator('#equipment-close-cutaway').click()
  await visible('#nh-view-equipment:focus')
  assert.equal(cutaways,2)
  assert.equal(priorQueries,0)
  buyer='reader'
  await visit('/town/coffee-contest.html?venue='+venue+'&wall=mine#gallery')
  await click('#older-works button')
  await visible('#older-works a')
  assert.equal(new URL(await page.locator('#older-works a').getAttribute('href')).searchParams.get('activity'),first)
  assert.equal(priorQueries,2)
  kept=null;buyer='other'
  await Promise.all([
    page.waitForResponse(res=>res.url().includes('/returns/')),
    visit('/town/coffee-contest.html?venue='+venue+'&wall=mine#gallery')
  ])
  assert.equal(await page.locator('#older-works a').count(),0)
  assert.equal(await page.locator('#shop-window img').count(),0)
  await visit(kiosk)
  await visible('.join-direct')
  const afterWithdrawal=new URL(await page.locator('.join-direct').getAttribute('href'))
  assert.equal(afterWithdrawal.searchParams.get('venue'),venue)
  assert.equal(afterWithdrawal.searchParams.has('street-content'),false)
  assert.equal(await page.locator('#current-art img').count(),0)
  await desktop()
  await visible('.qr-frame canvas')
  assert.equal(new URL(await page.locator('.qr-frame').getAttribute('href')).searchParams.has('street-content'),false)
  console.log('Kept work, invitation, ST-01 cutaway, note, private history, switch and withdrawal passed')
  assert.deepEqual(errors,[])
  console.log('One printed QR, cancel and confirm renewal, display, cafe, old series and withdrawn venue passed')
}

try{
  if(process.env.TOWN_PROFILE)await profileStreet()
  else await journey()
}catch(error){
  console.error(page.url(),errors.slice(0,6),error.message)
  if(output)await page.screenshot({path:resolve(output,'failure.png'),timeout:5000}).catch(()=>{})
  throw error
}finally{await browser.close()}
