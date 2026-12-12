// Anonymous, read-only check of a deployed town and its companion display.
// node scripts/public-street-journey.mjs https://host:port
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { coffeeEntry } from '../coffee-entry.js'

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright')
const origin = new URL(process.argv[2]).origin
const town = origin + '/town/'
const output = process.argv[3]
if (output) await mkdir(output, { recursive: true })
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
  page.setDefaultTimeout(180000)
  const capture = async name => {
    if (output) await page.screenshot({ path: path.join(output, name + '.png') })
  }
  const failures = []
  page.on('pageerror', error => failures.push(error.message))
  page.on('response', response => {
    const { pathname } = new URL(response.url())
    if (response.status() >= 400 && ![401, 403].includes(response.status())) {
      failures.push([pathname, response.status()])
    }
  })
  const publicSnapshot = async name => {
    const response = await page.request.get(town + 'api/' + name + '/public')
    assert.equal(response.status(), 200, name)
    return response.json()
  }
  assert.equal((await publicSnapshot('neighborhood')).payload.mine, null)
  const round = await publicSnapshot('creative')
  const invitation = coffeeEntry(round)
  assert.ok(invitation.id, 'A configured public round is required for this check')

  const street = town + '?view=living-room&community=0'
  const open = address => page.goto(address, { waitUntil: 'domcontentloaded' })
  await open(street)
  await page.locator('#street-cafe').click()
  await page.locator('#street-shop[open]').waitFor()
  await page.waitForFunction(topic => document.querySelector('#street-shop-topic')?.textContent.includes(topic), round.event.topic)
  assert.equal(await page.locator('#street-shop-entry').innerText(), invitation.label)
  await capture('cafe')
  await page.locator('#street-shop-entry').click()
  await page.waitForURL(url => url.pathname === '/town/coffee-contest.html' && url.searchParams.get('source') === 'street-cafe')

  await open(street + '&layer=indoor&building=future-center-g3')
  await page.locator('.town-space-host canvas').waitFor()
  await page.locator('#g3-events').click()
  await page.locator('#neighborhood-close').waitFor()
  await page.waitForURL(url => url.searchParams.get('street-content') === 'events')
  const panel = await page.locator('#neighborhood-panel').boundingBox()
  const view = await page.locator('.building-interior-grid').boundingBox()
  assert.ok(panel.x >= view.x + view.width - 1, 'The side sheet must leave the room visible')
  await capture('seminar')
  await page.locator('#neighborhood-close').click()
  await page.locator('#g3-events:focus').waitFor()
  const returned = new URL(page.url())
  assert.equal(returned.searchParams.get('building'), 'future-center-g3')
  assert.equal(returned.searchParams.has('street-content'), false)

  await page.setViewportSize({ width: 390, height: 844 })
  await open(street)
  await page.locator('#street-events').click()
  await page.locator('#neighborhood-close').click()
  await page.locator('#street-events:focus').waitFor()
  await capture('mobile')
  for (const width of [390, 320, 768, 1280]) {
    await page.setViewportSize({ width, height: width === 320 ? 568 : 844 })
    const controls = page.locator('.street-header .town-topbar-chip')
    assert.equal(await controls.count(), 2)
    for (const link of await controls.all()) {
      await link.click({ trial: true })
      const rect = await link.boundingBox()
      assert.ok(rect.width >= 44 && rect.height >= 44 && rect.x >= 0 && rect.x + rect.width <= width)
    }
  }

  await page.setViewportSize({ width: 3840, height: 2160 })
  await open(origin + '/disp/')
  await page.locator('.display[data-phase]').waitFor()
  await page.waitForFunction(() => document.querySelector('.entry img')?.naturalWidth > 0)
  assert.equal(await page.locator('.display').getAttribute('data-phase'), invitation.phase)
  assert.equal(await page.locator('.join-direct').innerText(), invitation.label)
  const entry = new URL(await page.locator('.entry a').getAttribute('href'), page.url())
  assert.equal(entry.origin + entry.pathname, town + 'coffee-contest.html')
  assert.equal(entry.searchParams.get('source'), 'display-qr')
  await capture('display')
  assert.deepEqual(failures, [])
  console.log('Public street, indoor return, mobile controls and display passed', invitation.phase)
} finally {
  await browser.close()
}
