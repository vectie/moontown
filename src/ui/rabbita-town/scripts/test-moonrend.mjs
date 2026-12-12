// Exercise the same static modules as the account gateway with all external traffic disabled.
import { readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
import test from 'node:test'
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright')
const packaged = process.env.MOONTOWN_PACKAGED === '1'
const base = new URL(packaged ? '../dist/landmark-studio/' : '../../landmark-studio/web/', import.meta.url)
const origin = 'https://town.invalid'
const types = { js: 'text/javascript', css: 'text/css', html: 'text/html', json: 'application/json' }
const db = JSON.parse(await readFile(new URL('district-studies.json', base)))
const district = db.blocks.find((block) => block.units.length).key
const names = process.argv.slice(2)
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  for (const name of names.length
    ? names
    : ['index', 'interior', 'datacenter', 'districts', 'fab', 'spaces', 'projections']) {
    await test(name, async (t) => {
      const page = await browser.newPage({
        viewport: { width: 850, height: 580 },
        reducedMotion: 'reduce',
        serviceWorkers: 'block',
      })
      t.after(() => page.close())
      const errors = []
      const failure = (text) => {
        if (!errors.includes(text)) {
          errors.push(text)
          console.error(name, text)
        }
      }
      page.on('pageerror', (e) => failure(e.stack))
      page.on('console', (msg) => {
        if (msg.type() === 'error' || /GL_INVALID|WebGL: INVALID|shader:|GL_OUT_OF_MEMORY/.test(msg.text()))
          failure(msg.text())
      })
      await page.route('**/*', async (route) => {
        const url = new URL(route.request().url())
        if (url.origin !== origin) return route.abort()
        if (url.pathname === '/spaces.html' || url.pathname === '/projections.html')
          return route.fulfill({
            body: '<!doctype html><link rel="stylesheet" href="./town-space.css"><main id="app"></main>',
            contentType: 'text/html',
          })
        const file = new URL('.' + url.pathname, base)
        if (!file.href.startsWith(base.href)) return route.abort()
        try {
          const body = await readFile(file)
          return route.fulfill({ body, contentType: types[file.pathname.split('.').pop()] })
        } catch {
          return route.fulfill({ status: 404 })
        }
      })
      await page.goto(
        origin + '/' + name + '.html' + (name === 'districts' ? '#' + encodeURIComponent(district) : ''),
      )
      assert.deepEqual(errors, [])
      if (name === 'projections') {
        const hash = createHash('sha256')
        for (const path of ['models.js', 'scene-adapter.js', 'town-bake.js', 'vendor/moonrend-v1.js'])
          hash.update(await readFile(new URL(path, base)))
        const { schema, registration } = JSON.parse(
          await readFile(new URL('town-projections/manifest.json', base)),
        )
        const places = JSON.parse(registration).map((p) => ({
          ...p,
          component: p.id.startsWith('center-') ? Number(p.id.slice(7)) : 0,
        }))
        const tiles = await page.evaluate(async (places) => {
          const { bakeTiles } = await import('./town-bake.js')
          const tiles = await bakeTiles(places)
          for (const part of tiles.flatMap((t) => (t.front ? [t, t.front] : [t]))) {
            const im = new Image()
            im.src = part.source
            await im.decode()
            const c = document.createElement('canvas')
            c.width = c.height = 128
            const ctx = c.getContext('2d')
            ctx.drawImage(im, 0, 0, 128, 128)
            const rgba = ctx.getImageData(0, 0, 128, 128).data
            if (!rgba.some((v, i) => i % 4 === 3 && v)) throw Error('Empty projection')
          }
          return tiles
        }, places)
        assert.equal(tiles.length, 10)
        assert.equal(tiles.filter((t) => t.front).length, 2)
        assert.deepEqual(errors, [])
        const pack = { schema, registration, version: hash.digest('hex'), tiles }
        console.log('Rendered 12 projection layers', pack.version)
        if (process.env.MOONREND_IMAGES && !packaged)
          await writeFile(process.env.MOONREND_IMAGES + '/projections.json', JSON.stringify(pack))
        return
      }
      if (name === 'spaces') {
        await page.evaluate(async () => {
          const { installTownSpaces } = await import('./town-space.js')
          const host = document.createElement('section')
          host.className = 'town-space-host'
          host.dataset.space = JSON.stringify({ context: { key: 'compute' }, kind: 'compute' })
          document.querySelector('#app').append(host)
          installTownSpaces(() => {})
        })
      }
      await page.waitForFunction(
        () => document.querySelector('[data-traffic],[data-draw-calls]') !== null,
        null,
        { timeout: 30000 },
      )
      const advance = () =>
        page.evaluate(
          () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
        )
      await advance()
      const state = await page.evaluate(
        () => window.wenyuStudio || { ...document.querySelector('[data-traffic],[data-draw-calls]').dataset },
      )
      console.log(name, JSON.stringify(state))
      if (name !== 'districts') assert.ok(state.drawCalls > 0)
      if (process.env.MOONREND_IMAGES)
        await page.screenshot({ path: process.env.MOONREND_IMAGES + '/' + name + '.png' })
      if (name === 'index') {
        const view = () => page.evaluate(() => window.wenyuStudio)
        await page.locator('#scene').press('ArrowLeft')
        await advance()
        assert.notDeepEqual((await view()).camera, state.camera)
        for (const study of ['vision', 'east-bridge', 'arch-bridge']) {
          await page.locator('[data-study="' + study + '"]').click()
          await advance()
          const current = await view()
          assert.equal(current.study, study)
          assert.ok(current.triangles > 0)
          console.log(study, current.triangles)
        }
        await page.evaluate(() => {
          for (const s of ['#projection', '#clay', '[data-light="blue"]']) document.querySelector(s).click()
        })
        await advance()
        assert.equal((await view()).projection, 'orthographic')
        assert.equal((await view()).lightMode, 'blue')
        await page.setViewportSize({ width: 390, height: 844 })
        await advance()
      }
      if (name === 'districts') await page.locator('#plan').evaluate((b) => b.click())
      if (name === 'interior') await page.locator('#cutaway').evaluate((b) => b.click())
      if (name === 'spaces') {
        await page
          .locator('[data-entity]')
          .first()
          .evaluate((b) => b.click())
        await page.locator('canvas').first().press('ArrowRight')
      }
      if (name === 'datacenter')
        await page
          .locator('#levels [data-view]')
          .last()
          .evaluate((b) => b.click())
      await advance()
      assert.equal(
        await page.evaluate(() => document.querySelector('canvas').getContext('webgl2').getError()),
        0,
      )
      assert.deepEqual(errors, [])
    })
  }
} finally {
  await browser.close()
}
