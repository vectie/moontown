// Run from the UI package with Playwright and an installed Chrome.
// All network requests are intercepted. Session services stay offline.
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
import { reviewedTour } from './derive-wlxk.mjs'

const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright')
const assets=new URL('../../landmark-studio/web/',import.meta.url)
const html=await readFile(new URL('wlxk.html',assets))
const module=await readFile(process.env.WLXK_RENDERER || new URL('vendor/moonrend-v1.js',assets))
assert.deepEqual(html, await reviewedTour())
assert.doesNotMatch(html.toString('utf8'),/three@|three\/addons|cdn\.jsdelivr\.net/)
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try {
  for (const route of ['/wlxk','/wlxk/','/town/landmark-studio/wlxk.html']) {
    const page=await browser.newPage({viewport:{width:760,height:500},serviceWorkers:'block'})
    const errors=[]
    page.on('pageerror', e => {
      if(!errors.includes(e.stack)){errors.push(e.stack);console.error(e.stack?.slice(0,500))}
    })
    page.on('console',msg=>{
      if(/GL_INVALID|WebGL: INVALID|shader:|GL_OUT_OF_MEMORY/.test(msg.text()))errors.push(msg.text())
    })
    let rendererRequests=0
    await page.route('**/*', r=>{
      const url=new URL(r.request().url())
      if (url.origin!=='https://moontown.invalid') {
        errors.push('Unexpected remote asset '+url.origin)
        return r.abort()
      }
      if (url.pathname===route)return r.fulfill({contentType:'text/html',body:html})
      if (url.pathname==='/town/landmark-studio/vendor/moonrend-v1.js'){
        rendererRequests++
        return r.fulfill({contentType:'text/javascript',body:module})
      }
      return r.fulfill({status:503,json:{ok:false}})
    })
    await page.goto('https://moontown.invalid'+route,{waitUntil:'domcontentloaded'})
    assert.deepEqual(errors,[])
    await page.waitForFunction(()=>window.__fcv?.probe().kids>0,null,{timeout:15000})
    await page.locator('#loading').waitFor({state:'hidden'})
    assert.equal(rendererRequests,1)
    const scene=await page.evaluate(()=>{
      let pointSets=0
      __fcv.scene.traverse(o=>{if(o.isPoints)pointSets++})
      const canvas=document.querySelector('#app canvas')
      return {pointSets,cars:__fcv.cars.length,menu:__fcv.player.state,gl:canvas.getContext('webgl2').getError()}
    })
    console.log(route,scene)
    assert.ok(scene.cars>0 && scene.pointSets>=3)
    assert.equal(scene.menu,'menu')
    assert.equal(scene.gl,0)
    if(route==='/wlxk'){
      await page.setViewportSize({width:900,height:600})
      await page.locator('#nameInput').fill('本地漫游')
      await page.locator('#btnStart').click()
      await page.waitForFunction(()=>__fcv.player.state==='heli')
      await page.locator('#skipBtn').click()
      await page.waitForFunction(()=>__fcv.player.state==='walk',null,{timeout:90000})
      const before=await page.evaluate(()=>__fcv.probe())
      await page.keyboard.down('w')
      await page.waitForFunction(pos=>Math.hypot(__fcv.probe().x-pos.x,__fcv.probe().z-pos.z)>.1,before)
      await page.keyboard.up('w')
      await page.evaluate(async()=>{
        const slider=document.getElementById('daySlider')
        slider.value='720'
        slider.dispatchEvent(new Event('input'))
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
      })
      assert.equal(await page.evaluate(()=>document.querySelector('#app canvas').getContext('webgl2').getError()),0)
      console.log('Resized, skipped arrival, walked and advanced to midday')
      if(process.env.WLXK_LOCAL_IMAGE)await page.screenshot({path:process.env.WLXK_LOCAL_IMAGE})
      const bloom=await page.evaluate(async()=>{
        const {WebGLRenderer,UnrealBloomPass,Vector2}=await import('/town/landmark-studio/vendor/moonrend-v1.js')
        const renderer=new WebGLRenderer()
        const gl=renderer.getContext(),pass=new UnrealBloomPass(new Vector2(64,64),.8,.7,.86)
        const sample=(x,y)=>{
          const bytes=new Uint8Array(4)
          gl.readPixels(x,y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,bytes)
          return bytes[0]
        }
        const values=[]
        for(const width of [64,89]){
          renderer.setSize(width,64)
          gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT)
          gl.enable(gl.SCISSOR_TEST);gl.scissor(26,26,12,12)
          gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT)
          gl.disable(gl.SCISSOR_TEST)
          pass.render(renderer)
          values.push([sample(1,1),sample(24,32),sample(32,32)])
        }
        pass.dispose()
        const result={values,resources:renderer.resources.size,error:gl.getError()}
        renderer.dispose()
        return result
      })
      assert.equal(bloom.error,0)
      assert.equal(bloom.resources,0)
      for(const [black,edge,white] of bloom.values)assert.ok(black===0&&edge>0&&edge<white&&white===255)
      console.log('Bloom samples before and after resize',bloom.values)
    }
    assert.deepEqual(errors,[])
    await page.close()
  }
} finally { await browser.close() }
