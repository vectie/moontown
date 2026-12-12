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

import {currentRound,exhibitedWorks,recapLines} from './coffee-entry.js';
test('series changes on the server clock within one approved application only',()=>{
 const round=(id,start,status='published')=>({id,application_id:'merchant',status,opens_ms:String(start),awards_ms:String(start+20)});
 const activities=[round('last',10),round('next',70),round('current',40),round('draft',45,'ready'),round('expired',48,'revoked'),{...round('notours',49),application_id:'other'}];
 const current=server_ms=>currentRound({activities,server_ms},'merchant')?.id;
 assert.deepEqual([1,25,36,48,61,76,99].map(current),['last','last','current','current','next','next','next']);
 activities[2].status='paused';
 assert.equal(current(50),'current');
 assert.equal(currentRound({activities,server_ms:50},'unbound'),null);
});
test('only explicit display consent in the current approved gallery can supply street art',()=>{
 const allowed={generation_id:'a'.repeat(64),showcase:true};
 assert.deepEqual(exhibitedWorks({gallery:[allowed,{...allowed,showcase:false},{...allowed,generation_id:'../secret'}]}),[allowed]);
 assert.deepEqual(exhibitedWorks({gallery:[],entries:[allowed]}),[]);
 assert.deepEqual(exhibitedWorks({gallery:[{generation_id:allowed.generation_id}]}),[]);
});
test('a recap is scoped to the current revision and does not invent a conversion rate',()=>{
 const data={event,revision:2,viewer:{operator:true},recap:{event_id:event.id,revision:2,creators:0,works:0,failed:0,approved:0,pending:0,submitted:0,exhibits:0,channels:[]}};
 assert.match(recapLines(data).join(' '),/无法计算/);
 assert.deepEqual(recapLines({...data,revision:3}),[]);
 assert.deepEqual(recapLines({...data,viewer:{operator:false}}),[]);
 assert.deepEqual(recapLines({...data,activity:{management_allowed:false}}),[]);
});

import {shopScope,shopRound,publicEndpoint,previousActivity,archiveChoice} from './coffee-entry.js';
const scopeFor=query=>shopScope('https://example.test/town/?'+query);
test('a shop moves between approved series, independent of a second shop, old print and withdrawn works',()=>{
  const program={server_ms:150,
    venues:[{id:'one',application_id:'a'},{id:'two',application_id:'b'}],
    activities:['a','b','c'].map(label=>({id:label+'1',application_id:label,status:'published',opens_ms:100,awards_ms:180}))};
  const chosen=query=>shopRound(program,scopeFor(query))?.id;
  assert.equal(chosen('venue=one'),'a1');
  program.venues[0].application_id='c';
  assert.equal(chosen('venue=one'),'c1');
  assert.equal(chosen('venue=two'),'b1');
  assert.equal(chosen('series=a'),'a1');
  program.activities[2].status='paused';
  assert.equal(chosen('venue=one'),'c1');
  program.activities[2].status='revoked';
  for(const query of ['venue=one','venue=wrong','venue=','venue=two&series=a','venue=two&venue=one','series=../a']){
    assert.equal(chosen(query),undefined);
  }
});
test('anonymous endpoints refuse missing shop bindings without falling through to another event',async t=>{
  const root=new URL('https://example.test/town/');
  const fetch=t.mock.method(globalThis,'fetch',async()=>({ok:true,json:async()=>({server_ms:3,activities:[]})}));
  await assert.rejects(publicEndpoint(scopeFor('venue=shop'),root)(),/暂无公开活动/);
  assert.equal(fetch.mock.callCount(),1);
  assert.equal(fetch.mock.calls[0].arguments[0].pathname,'/town/api/program/public');
  assert.equal(fetch.mock.calls[0].arguments[1].credentials,'omit');
  assert.equal(publicEndpoint(null,root).pathname,'/town/api/creative/public');
});
test('local return to a previous activity is scoped by account and venue, with no prompt or image',()=>{
  const items=new Map(), storage={getItem:k=>items.get(k),setItem:(k,v)=>items.set(k,v)};
  const previous=(actor,id,hasWorks,scope='venue=one')=>previousActivity(storage,scopeFor(scope),actor,id,hasWorks);
  assert.equal(previous('a','last',true),'');
  assert.equal(previous('a','current',false),'last');
  assert.equal(previous('b','current',false),'');
  assert.equal(previous('a','current',false,'venue=two'),'');
  assert.equal(previous('','last',true),'');
  assert.equal(previous('a','current',true),'last');
  assert.equal(previous('a','last',true),'current');
  assert.deepEqual([...items.values()],['current,last']);
});
test('the window rotates at midnight in Beijing, keeps a pin only while present and handles an empty archive',()=>{
  const works=['a','b'].map(thumb=>({work:{thumb}}));
  assert.equal(archiveChoice(works,null,16*3600000-1),works[0]);
  assert.equal(archiveChoice(works,null,16*3600000),works[1]);
  assert.equal(archiveChoice(works,'a',16*3600000),works[0]);
  assert.equal(archiveChoice(works.slice(1),'a',16*3600000),works[1]);
  assert.equal(archiveChoice([],null,1),undefined);
});
test('a current operator recap prioritizes one observed issue and never invents an empty-day explanation',()=>{
  const feedback=stats=>recapLines({revision:2,event,viewer:{operator:true},recap:{event_id:event.id,revision:2,works:0,creators:0,submitted:0,pending:0,failed:0,approved:0,exhibits:0,channels:[],...stats}});
  assert.equal(feedback({pending:2,failed:3}).filter(x=>x.includes('下一期')).length,0);
  assert.match(feedback({pending:2,failed:3})[0],/先审核剩余 2/);
  assert.match(feedback({works:4})[0],/完成 4 件，尚无人投稿/);
  assert.match(feedback({approved:2,works:3,submitted:2})[0],/尚无橱窗授权/);
  assert.doesNotMatch(feedback({}).join(' '),/下一期/);
});

import {renewalSource} from './coffee-entry.js';
test('a renewal needs a live organizer, an available slot and no later round in the same series',()=>{
  const grant={status:'active',starts_ms:1,ends_ms:86400000,remaining_instances:1,remaining_generation_quota:4};
  const app={id:'spring',grant};
  const round={application_id:app.id,opens_ms:10,awards_ms:80000,status:'published',may_manage:true};
  const program={server_ms:100000,activities:[round],applications:[app]};
  assert.equal(renewalSource(program,round),app);
  assert.equal(renewalSource(program,{...round,may_manage:false}),null);
  assert.equal(renewalSource({...program,activities:[{...round,status:'ready',opens_ms:110000}]},round),null);
  for(const patch of [{remaining_instances:0},{remaining_generation_quota:0},{ends_ms:130000},{status:'revoked'}]){
    assert.equal(renewalSource({...program,applications:[{...app,grant:{...grant,...patch}}]},round),null);
  }
});

import {visitLinks,recapSuggestion} from './coffee-entry.js';
test('a retained original, the next invitation and a published note have independent destinations',()=>{
  const scope={key:'venue',value:'shop-a'},root='https://town.test/town/';
  const work={id:'1'.repeat(64),generation_id:'a'.repeat(64),showcase:true,retain:true};
  const entry={activity_id:'2'.repeat(64),work,link:{section:'events',id:'g3',title:'一杯知识'}};
  const visit=visitLinks(scope,root,entry);
  const original=new URL(visit.original),next=new URL(visit.next.href);
  assert.equal(original.searchParams.get('entry'),work.id);
  assert.equal(original.searchParams.get('activity'),entry.activity_id);
  assert.equal(next.searchParams.get('street-content'),'events/g3');
  assert.equal(next.searchParams.get('venue'),scope.value);
  assert.equal(next.searchParams.has('activity'),false);
  assert.equal(next.pathname,'/town/');
  assert.equal(visitLinks(scope,root,{...entry,link:{section:'stories',id:'note'}}).next.label,'看讲解');
  assert.equal(visitLinks(scope,root,{...entry,link:null}).next,null);
  assert.equal(visitLinks(scope,root,{...entry,link:{section:'events',id:'../admin'}}).next,null);
  assert.equal(visitLinks(scope,root,{...entry,work:{...work,retain:false}}),null);
  assert.equal(visitLinks(scope,root,{...entry,work:{...work,showcase:false}}),null);
  assert.equal(visitLinks({key:'series',value:'shop-a'},root,entry),null);
  assert.equal(visitLinks(scope,root,null),null);
});
test('an operator sees a question, not an inferred preference, when people keep their work private',()=>{
  const data={revision:2,event,viewer:{operator:true},recap:{event_id:event.id,revision:2,works:4,submitted:0}};
  assert.match(recapSuggestion(data),/想私藏/);
  assert.equal(recapSuggestion({...data,revision:3}),'');
  assert.equal(recapSuggestion({...data,viewer:{operator:false}}),'');
});
