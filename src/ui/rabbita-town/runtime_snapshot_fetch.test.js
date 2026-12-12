import assert from 'node:assert/strict'
import test from 'node:test'
import {
  setSnapshotFallback,
  setSnapshotValue,
  loadJsonGlobal,
  refreshTextSnapshot,
} from './runtime_snapshot_fetch.js'

function snapshotFixture(suffix) {
  return {
    jsonGlobal: `__moontownSnapshotValue_${suffix}`,
    versionGlobal: `__moontownSnapshotVersion_${suffix}`,
    fallback: 'unavailable',
  }
}

function clearSnapshot(snapshot) {
  delete globalThis[snapshot.jsonGlobal]
  delete globalThis[snapshot.versionGlobal]
}

test('snapshot version changes only when fetched content changes', () => {
  const snapshot = snapshotFixture('content')
  clearSnapshot(snapshot)

  assert.equal(setSnapshotValue(snapshot, 'alpha', { bumpVersion: true }), true)
  assert.equal(globalThis[snapshot.versionGlobal], 1)
  assert.equal(setSnapshotValue(snapshot, 'alpha', { bumpVersion: true }), false)
  assert.equal(globalThis[snapshot.versionGlobal], 1)
  assert.equal(setSnapshotValue(snapshot, 'beta', { bumpVersion: true }), true)
  assert.equal(globalThis[snapshot.versionGlobal], 2)

  clearSnapshot(snapshot)
})

test('fallback transition bumps once and then remains stable', () => {
  const snapshot = snapshotFixture('fallback')
  clearSnapshot(snapshot)
  setSnapshotValue(snapshot, 'live', { bumpVersion: true })

  assert.equal(setSnapshotFallback(snapshot, { bumpVersion: true }), true)
  assert.equal(globalThis[snapshot.versionGlobal], 2)
  assert.equal(setSnapshotFallback(snapshot, { bumpVersion: true }), false)
  assert.equal(globalThis[snapshot.versionGlobal], 2)

  clearSnapshot(snapshot)
})

test('static reference data revalidates; operational snapshots never cache', async t => {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({url, options})
    return new Response('{"ok":true}')
  })
  const asset = {...snapshotFixture('static'), url:'./tilemap/reference.json'}
  const live = {...snapshotFixture('live'), url:'./secret-compute-room.json'}
  try {
    await loadJsonGlobal(asset)
    await refreshTextSnapshot(live)
    assert.equal(calls[0].url, asset.url)
    assert.equal(calls[0].options.cache, 'default')
    assert.match(calls[1].url, /secret-compute-room\.json\?ts=/)
    assert.equal(calls[1].options.cache, 'no-store')
    assert.deepEqual(globalThis[asset.jsonGlobal], {ok:true})
    assert.equal(globalThis[live.versionGlobal], 1)
  } finally {clearSnapshot(asset);clearSnapshot(live)}
})

test('snapshot deadline remains active while a response body stalls', async t => {
  const snapshot = {...snapshotFixture('body-timeout'), url:'./live.json'}
  t.mock.method(globalThis, 'fetch', async (_url, {signal}) => ({
    ok:true,
    text:() => new Promise((_resolve,reject) => signal.addEventListener('abort',()=>reject(signal.reason),{once:true})),
  }))
  try {
    await refreshTextSnapshot(snapshot)
    assert.equal(globalThis[snapshot.jsonGlobal], snapshot.fallback)
  } finally {clearSnapshot(snapshot)}
})

test('compute organization is a server-validated selector and stale identity is cleared', async t => {
  const snapshot = {...snapshotFixture('scope'), url:'./secret-compute-room.json'}
  let reloads = 0
  const priorLocation = globalThis.location
  globalThis.location = {search:'?compute-organization=org-b',reload:()=>{reloads++}}
  globalThis.__moontownUnifiedAccountActive = true
  globalThis.__moontownAccountContextJson = JSON.stringify({user_id:'a',account_kind:'member'})
  t.mock.method(globalThis, 'fetch', async (_url, options) => {
    assert.equal(options.credentials,'same-origin')
    assert.deepEqual(options.headers, {'X-LunaNexa-Organization':'org-b'})
    return Response.json({scope:{state:'bound',account:{user_id:'b'}}})
  })
  try {
    setSnapshotValue(snapshot, 'old-user-data')
    await refreshTextSnapshot(snapshot)
    assert.equal(globalThis[snapshot.jsonGlobal], snapshot.fallback)
    assert.equal(reloads,1)
  } finally {
    globalThis.location = priorLocation
    delete globalThis.__moontownUnifiedAccountActive
    delete globalThis.__moontownAccountContextJson
    clearSnapshot(snapshot)
  }
})

test('revoked hosted gateway clears the previous account before reloading', async t => {
  const snapshot = {...snapshotFixture('revoked'), url:'./secret-compute-room.json'}
  const previousLocation = globalThis.location
  let reloads = 0
  globalThis.location = {reload:()=>{reloads++}}
  globalThis.__moontownUnifiedAccountActive = true
  globalThis.__moontownAccountContextJson = '{"user_id":"a"}'
  globalThis.__moontownSessionToken = 'legacy-token'
  t.mock.method(globalThis, 'fetch', async () => new Response('Reopen from portal', {status:401}))
  try {
    setSnapshotValue(snapshot, 'private old resources')
    await refreshTextSnapshot(snapshot)
    assert.equal(globalThis[snapshot.jsonGlobal], snapshot.fallback)
    assert.equal(globalThis.__moontownAccountContextJson, '{}')
    assert.equal(globalThis.__moontownSessionToken, '')
    assert.equal(reloads, 1)
  } finally {
    globalThis.location = previousLocation
    delete globalThis.__moontownUnifiedAccountActive
    delete globalThis.__moontownAccountContextJson
    delete globalThis.__moontownSessionToken
    clearSnapshot(snapshot)
  }
})

test('public town refreshes compute without polling workspace files', async () => {
  const { RUNTIME_TEXT_SNAPSHOTS } = await import('./runtime_snapshot_manifest.js')
  const requested = []
  const savedFetch = globalThis.fetch
  const savedScope = globalThis.__MOONTOWN_PUBLIC_PLATFORM
  try {
    globalThis.fetch = async url => {
      requested.push(url.split('?')[0])
      return new Response('{}')
    }
    globalThis.__MOONTOWN_PUBLIC_PLATFORM = true
    const privateData = RUNTIME_TEXT_SNAPSHOTS.find(item => item.url === './town.json')
    globalThis[privateData.jsonGlobal] = 'old workspace'
    for (let i = 0; i < 2; i++) {
      await Promise.all(RUNTIME_TEXT_SNAPSHOTS.map(refreshTextSnapshot))
    }
    assert.deepEqual(requested, ['./secret-compute-room.json', './secret-compute-room.json'])
    assert.equal(globalThis[privateData.jsonGlobal], privateData.fallback)
    assert.equal(globalThis[privateData.versionGlobal], 1)
    globalThis.__MOONTOWN_PUBLIC_PLATFORM = false
    await refreshTextSnapshot(privateData)
    assert.equal(requested.at(-1), './town.json')
  } finally {
    globalThis.fetch = savedFetch
    if (savedScope === undefined) delete globalThis.__MOONTOWN_PUBLIC_PLATFORM
    else globalThis.__MOONTOWN_PUBLIC_PLATFORM = savedScope
    RUNTIME_TEXT_SNAPSHOTS.forEach(clearSnapshot)
  }
})

test('the public street uses the packaged geometry while private module handoff stays local', async t => {
  const {WENYU_TOWN_MODULES_SNAPSHOT: geometry, RUNTIME_TEXT_SNAPSHOTS} = await import('./runtime_snapshot_manifest.js')
  const handoff=RUNTIME_TEXT_SNAPSHOTS.find(row=>row.url.endsWith('/moondesk-handoff.json'))
  const saved=globalThis.__MOONTOWN_PUBLIC_PLATFORM
  const body='{"modules":[{"id":"town-shell"}]}'
  const requests=[]
  t.mock.method(globalThis,'fetch',async url=>{
    requests.push(url)
    return new Response(body)
  })
  try {
    globalThis.__MOONTOWN_PUBLIC_PLATFORM=true
    await refreshTextSnapshot(geometry)
    await refreshTextSnapshot(handoff)
    assert.deepEqual(requests,[geometry.url])
    assert.equal(globalThis[geometry.jsonGlobal],body)
    assert.equal(globalThis[handoff.jsonGlobal],handoff.fallback)
    assert.ok(!RUNTIME_TEXT_SNAPSHOTS.includes(geometry))
  } finally {
    if(saved===undefined) delete globalThis.__MOONTOWN_PUBLIC_PLATFORM
    else globalThis.__MOONTOWN_PUBLIC_PLATFORM=saved
    clearSnapshot(geometry)
    clearSnapshot(handoff)
  }
})
