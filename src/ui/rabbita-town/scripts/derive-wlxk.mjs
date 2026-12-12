import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = new URL('../../landmark-studio/', import.meta.url)
const approved = '0af7631133bf393539be890e6be01d19965326c58af52cccfcb45f776e1d096c'

// Keep the reviewed account-aware release immutable. Replace exactly the
// module prelude. All other bytes, including mixed line endings, survive.
export function deriveTour(source) {
  if (createHash('sha256').update(source).digest('hex') !== approved) {
    throw Error('WLXK source differs from the reviewed server-integrated release')
  }
  const open = Buffer.from('<!-- Three.js 通过 CDN 引入(importmap) -->')
  const close = Buffer.from("import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';")
  const start = source.indexOf(open)
  const end = source.indexOf(close)
  if (start < 0 || end <= start) throw Error('Missing WLXK import block')
  // The short route is rewritten by the gateway, so its URL is outside
  // the landmark studio asset tree. Direct/embedded URLs stay relative.
  const prelude = Buffer.from(`<script type="module">
const THREE = await import(location.pathname === '/wlxk' || location.pathname === '/wlxk/'
  ? '/town/landmark-studio/vendor/moonrend-v1.js'
  : './vendor/moonrend-v1.js');
const { EffectComposer, RenderPass, UnrealBloomPass } = THREE;`)
  return Buffer.concat([source.subarray(0, start), prelude, source.subarray(end + close.length)])
}

export async function reviewedTour() {
  return deriveTour(await readFile(new URL('sources/wlxk.html', root)))
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await writeFile(new URL('web/wlxk.html', root), await reviewedTour())
}
