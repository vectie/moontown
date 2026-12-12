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
let events=[],failed=false,scene='empty',writes=0
const errors=[]
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'})
page.setDefaultTimeout(40000)
page.on('pageerror',e=>errors.push(e.stack || e.message))
const shot=async name=>{
  if(!output)return
  if(['01-street','03-mobile','05-return'].includes(name)){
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
    assert.equal(action,'bind-venue');assert.equal(expected_actor_id,'host')
    if(writes===0)assert.deepEqual(payload,{name:'一层咖啡亭',application_id:'a'})
    else assert.deepEqual(payload,{venue_id:venue,expected_revision:1,application_id:'b'})
    program.venues=[{name:'一层咖啡亭',id:venue,application_id:payload.application_id,revision:++writes}]
    program.revision++
    return json(route,program)
  }
  if(p==='/town/api/program/mine')return json(route,program)
  if(p==='/town/api/program/public')return json(route,{...program,viewer:{},applications:[],venues:program.venues.map(({revision,...v})=>v)})
  if(p.startsWith('/town/api/activities/')){
    const id=p.split('/')[4],act=program.activities.find(a=>a.id===id)
    const own=scene==='host' && p.endsWith('mine')
    return json(route,{server_ms:own?now+730000:now,revision:2,activity:{id,status:act.status,generation_allowed:true,management_allowed:own},
      viewer:{account_id:own?'host':'',operator:own},
      recap:own?{event_id:id,revision:2,works:8,submitted:0,approved:0,creators:4,exhibits:0,pending:0,failed:0,channels:[]}:null,
      event:{id,name:act.title,topic:act.title,opens_ms:now-1000,deadline_ms:now+20000,voting_opens_ms:now+30000,
        voting_closes_ms:now+60000,awards_ms:now+720000,provider_ready:true},entries:[],generations:[],gallery:[],awards:[],review_queue:[],remaining:2})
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
try{
  await visit(street)
  await visible('.street-art-preview')
  const thumb=page.locator('.street-art-preview')
  const name=await thumb.innerText()
  assert.ok(name)
  await shot('01-street')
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
  await click('#neighborhood-close')
  await visible('#g3-events:focus')
  scene='mine'
  await visit(street)
  await click('#street-events')
  const panel=page.locator('#neighborhood-panel')
  await panel.getByText('我的',{exact:true}).first().click()
  await panel.getByText(/从南门进/).waitFor()
  assert.ok(!(await panel.innerText()).includes('never-show'))
  await shot('05-return')
  await panel.getByText('会后笔记',{exact:true}).click()
  await panel.getByText('会后的记录').waitFor()
  await page.getByRole('button',{name:'返回我的街区'}).click()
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
  await visit('/town/coffee-contest.html?activity=round-b#moderation')
  await click('#recap summary')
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
  assert.deepEqual(errors,[])
  console.log('One printed QR, cancel and confirm renewal, display, cafe, old series and withdrawn venue passed')
}catch(error){
  console.error(page.url(),errors.slice(0,6),(await page.locator('body').innerText()).slice(0,230))
  await shot('failure');throw error
}finally{await browser.close()}
