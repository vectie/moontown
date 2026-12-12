// Run against a built town base URL, e.g. http://127.0.0.1:17878/.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE||'playwright')
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:760}, reducedMotion:'reduce'})
  page.setDefaultTimeout(24000)
  const errors=[]
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  await page.goto(new URL('landmark-studio/fab.html',process.argv[2]).href)
  await page.locator('#fab-stage[data-ready=true]').waitFor()
  const choices=page.locator('#fab-stations button')
  assert.equal(await choices.count(),12)
  const seen=new Set()
  for(let n=0;n<12;n++){
    await choices.nth(n).click()
    await page.locator('#fab-open-tool').click()
    const stage=page.locator('#fab-stage[data-machine]')
    await stage.waitFor()
    const id=await stage.getAttribute('data-machine')
    assert(!seen.has(id))
    seen.add(id)
    await page.locator('#fab-cutaway').click()
    const before=await stage.getAttribute('data-camera')
    const frame=page.frameLocator('#fab-visit iframe')
    await frame.locator('#equipment-stage[data-cutaway="'+id+'"]').waitFor()
    assert.equal(await frame.locator('#equipment-close-cutaway').getAttribute('aria-label'),'返回设备')
    if(process.env.CUTAWAY_SCREENSHOTS && (n===0||id==='LI-03')) {
      await page.screenshot({path:process.env.CUTAWAY_SCREENSHOTS+'/mt-inspect-'+id+'.png'})
    }
    if(n%2===0)await frame.locator('#equipment-close-cutaway').click()
    else await frame.locator('#equipment-close-cutaway').press('Escape')
    await page.locator('#fab-visit iframe').waitFor({state:'detached'})
    assert.equal(await stage.getAttribute('data-machine'),id)
    assert.equal(await stage.getAttribute('data-camera'),before)
    assert.equal(await page.locator('#fab-cutaway:focus').count(),1)
    console.log(id,'cutaway / return OK')
    await page.locator('#fab-close-tool').click()
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
