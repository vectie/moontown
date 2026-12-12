import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {awardGroups,prizeItems,workCaption,tickerDuration} from './display-awards.js';
const here=new URL('./',import.meta.url);
test('phone ticker keeps the established readable speed and minimum duration',()=>{const seconds=tickerDuration(2942,390);assert.ok(seconds>45&&seconds<70);assert.ok(tickerDuration(2942,320)<70);assert.ok(tickerDuration(500,390)>=45)});
test('only confirmed winners have ranks and prizes, including mixed issues',()=>{
 assert.deepEqual(awardGroups.filter(g=>g.rank).map(g=>[g.issue,g.rank,g.works.length]),[[3,'一等奖',1],[1,'一等奖',1],[1,'三等奖',2],[2,'一等奖',1]]);
 assert.equal(awardGroups.filter(g=>!g.rank).length,4);
 const fourth=awardGroups.filter(g=>g.issue===4);assert.ok(fourth.every(g=>g.theme==='把冬天泡开'&&g.works.every(w=>w.ai&&w.selection==='organizer-display'&&!w.entryId)));
 const winners=awardGroups.filter(g=>g.issue!==4&&g.rank==='一等奖').map(g=>g.works[0]);
 assert.deepEqual(winners.map(w=>w.author),['勺子','小王','魔法使']);assert.ok(winners.every(w=>!w.ai));
 assert.equal(winners[0].confirmedOn,'2026-11-27');assert.equal(winners[2].confirmedOn,'2026-11-22');
});
test('organizer exhibits retain internal provenance and organizer selection without creating participant records',()=>{
 const ai=awardGroups.flatMap(g=>g.works.map(w=>[g,w])).filter(([,w])=>w.ai);assert.equal(ai.length,19);
 assert.equal(new Set(ai.map(([,w])=>w.author)).size,19);
 for(const [g,w] of ai){assert.ok(w.author);assert.notEqual(w.author,'主办方 AI 创作');assert.equal(w.selection,'organizer-display');assert.match(workCaption(g,w),/主办选展 · AI 创作/);assert.doesNotMatch(workCaption(g,w),/等奖|获奖/);assert.equal(g.rank,undefined);assert.equal(g.prize,undefined);assert.equal(w.entryId,undefined)}
});
test('second issue uses the supplied Judy prize while first issue keeps Stitch',async()=>{
 const first=awardGroups.find(g=>g.issue===1&&g.rank==='一等奖'),second=awardGroups.find(g=>g.issue===2&&g.rank==='一等奖');
 assert.equal(first.prize,'figure');assert.equal(prizeItems[first.prize].title,'史迪奇公仔');
 assert.equal(second.prize,'judy');assert.equal(prizeItems[second.prize].title,'朱迪侦探手办');
 const prize=prizeItems[second.prize];assert.ok((await stat(new URL(prize.full,here))).size>0);assert.ok((await stat(new URL(prize.thumb,here))).size<100*1024);
});
test('real second winner keeps the exact approved entry and organizer selection',()=>{
 const g=awardGroups.find(g=>g.issue===2&&g.rank==='一等奖'),w=g.works[0];
 assert.equal(w.entryId,'c14d65aa5fc59a9269078b73a8d4ddf5d374d273ecbd4391a5058e4780587125');assert.equal(w.title,'执豆为杖 予你醇香');assert.match(workCaption(g,w),/主办方确认获奖/);assert.doesNotMatch(workCaption(g,w),/大众投票/);
});
test('third first prize is the exact shown and approved original selected by the owner',async()=>{
 const group=awardGroups.find(g=>g.issue===3&&g.rank==='一等奖'),work=group.works[0];
 assert.equal(work.title,'惬意');assert.equal(work.author,'勺子');assert.equal(work.entryId,'bf30aa696e7e0e6f8a03c29486744b1ff0ad69686d623655b2a2212f5ba9c7ce');
 assert.equal(createHash('sha256').update(await readFile(new URL(work.full,here))).digest('hex'),'08fac9a1a1796b26862638174fd2b278bc338baae20671723a64ee4be2f8bb72');
 assert.match(workCaption(group,work),/主办方确认获奖/);assert.doesNotMatch(workCaption(group,work),/大众投票/);
});
test('all preview and enlargement images exist with safe local paths',async()=>{
 const paths=awardGroups.flatMap(g=>g.works.flatMap(w=>[w.thumb,w.full]));assert.equal(new Set(paths).size,48);
 for(const path of paths){assert.match(path,/^assets\/[a-z0-9-]+\.(png|webp)$/);assert.ok((await stat(new URL(path,here))).size>0)}
});
test('thumbnails and cover derivatives have bounded eager-loading cost',async()=>{
 let thumbBytes=0;for(const g of awardGroups)for(const w of g.works){const bytes=(await stat(new URL(w.thumb,here))).size;assert.ok(bytes<100*1024,w.thumb);thumbBytes+=bytes}assert.ok(thumbBytes<1024*1024);
 assert.ok((await stat(new URL('assets/snowfall-cover-v2.webp',here))).size<700*1024);
 assert.ok((await stat(new URL('assets/snowfall-cover-mobile-v2.webp',here))).size<250*1024);
});
test('the current QR matches the visible link module for module and does not freeze an issue',async()=>{
 const {matrix}=await import('../rabbita-town/coffee-qr.js');
 const html=await readFile(new URL('index.html',here),'utf8');
 const href=html.match(/class="qr-frame" href="([^"]+)"/)[1];
 assert.equal(href,'https://suanli.kechuangfuwu.com:8443/town/coffee-contest.html?source=display-qr');
 assert.ok(html.includes(href.replace('display-qr','display-direct')));
 assert.doesNotMatch(html,/一键参赛有奖|创作参赛|历届获奖|coffee-05|week03.svg/);
 const svg=await readFile(new URL('assets/participate-current.svg',here),'utf8');
 const [size,...pixels]=matrix(href);
 assert.ok(svg.includes('viewBox="0 0 '+(size+8)+' '+(size+8)+'"'));
 const path=pixels.map((v,i)=>v?'M'+(i%size+4)+' '+(Math.floor(i/size)+4)+'h1v1h-1z':'').join('');
 assert.equal(svg.match(/<path d="([^"]+)"/)[1],path);
});
test('participation QR keeps its quiet zone and third-cover acquisition campaign',async()=>{
 const svg=await readFile(new URL('assets/participate-week03.svg',here),'utf8');assert.match(svg,/campaign=coffee-03/);assert.match(svg,/source=display-qr/);assert.match(svg,/fill="white"/);assert.match(svg,/M4 4h1v1h-1z/);
});
test('current cover UTF-8, local assets and module dependencies resolve from a clean checkout',async()=>{
 const html=new TextDecoder('utf-8',{fatal:true}).decode(await readFile(new URL('index.html',here)));assert.ok(html.startsWith('<!doctype html>'));
 const local=[...html.matchAll(/(?:src|srcset|href)="((?:assets\/|display\.)[^"?]+)(?:\?[^" ]*)?"/g)].map(m=>m[1]);
 assert.ok(local.includes('assets/snowfall-cover-v2.webp'));assert.ok(local.includes('assets/snowfall-cover-mobile-v2.webp'));
 for(const path of local)assert.ok((await stat(new URL(path,here))).size>0,path);
 const js=await readFile(new URL('display.js',here),'utf8');assert.match(js,/from '\.\/display-awards\.js\?v=5'/);assert.match(html,/display\.js\?v=street-1/);
});
