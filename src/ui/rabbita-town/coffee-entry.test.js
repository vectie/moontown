import test from 'node:test';
import assert from 'node:assert/strict';
import {coffeeEntry,watchCoffee} from './coffee-entry.js';
const event={id:'five',opens_ms:100,deadline_ms:200,voting_opens_ms:300,voting_closes_ms:400,provider_ready:true};
const snapshot={event,server_ms:100,gallery:[{id:'public'}],voting:{mode:'builtin',phase:'open',counts:[{entry_id:'public',eligible:true}]}};

test('one clock changes the invitation at all four boundaries',()=>{
  assert.deepEqual([99,100,199,200,299,300,399,400].map(now=>coffeeEntry(snapshot,now).phase),
    ['waiting','open','open','review','review','vote','vote','closed']);
  assert.equal(coffeeEntry({...snapshot,server_ms:'400',awards:[{entry_id:'public'}]}).target,'awards');
  assert.equal(coffeeEntry({...snapshot,server_ms:'400',awards:[{entry_id:'withdrawn'}]}).target,'gallery');
});
test('preview, empty roster, no provider, a paused shop and an outage cannot overpromise',()=>{
  for(const data of [{gallery:[]},{voting_preview:true},{voting:{mode:'builtin',phase:'waiting'}},{voting:{mode:'builtin',phase:'open',counts:[{entry_id:'gone',eligible:true}]}}]){
    assert.notEqual(coffeeEntry({...snapshot,...data},310).phase,'vote');
  }
  assert.equal(coffeeEntry({...snapshot,voting:null,voting_url:'https://example.test'},310).phase,'vote');
  assert.equal(coffeeEntry({...snapshot,activity:{generation_allowed:false}}).phase,'paused');
  assert.equal(coffeeEntry({...snapshot,event_remaining:0}).phase,'paused');
  assert.equal(coffeeEntry({...snapshot,event:{...event,provider_ready:false,upload_max_bytes:12}}).phase,'upload');
  assert.equal(coffeeEntry({...snapshot,server_ms:401,gallery:[]}).target,'exhibit');
  assert.equal(coffeeEntry({event}).phase,'offline');
  assert.equal(coffeeEntry(null).phase,'offline');
});
test('public display ignores an out of order response and disconnects without polling',async()=>{
  const requests=[],updates=[],page=new EventTarget();
  const old=globalThis.fetch;
  globalThis.fetch=(url,options)=>new Promise(resolve=>requests.push({resolve,options}));
  const stop=watchCoffee('/public',entry=>updates.push(entry.phase),page);
  try {
    page.dispatchEvent(new Event('visibilitychange'));
    assert.equal(requests[0].options.credentials,'omit');
    assert.ok(requests[0].options.signal.aborted);
    requests[1].resolve({ok:false});
    requests[0].resolve({ok:true,json:async()=>snapshot});
    await new Promise(setImmediate);
    assert.deepEqual(updates,['offline']);
    stop();
    page.dispatchEvent(new Event('visibilitychange'));
    assert.equal(requests.length,2);
  } finally { stop(); globalThis.fetch=old; }
});
