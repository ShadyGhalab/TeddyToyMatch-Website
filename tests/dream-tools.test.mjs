import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { bonusMask,comboNames,rowSummaries,wardrobeMatches } from '../assets/dream-models.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('six combos, four gravity directions: immediate footprint and stable inputs',()=>{
 for(const id of Object.keys(comboNames))for(const direction of ['up','down','left','right']){
  const mask=bonusMask(id,direction);
  assert.equal(mask.length,new Set(mask).size);assert.ok(mask.every(i=>Number.isInteger(i)&&i>=0&&i<64));assert.ok(mask.includes(27)&&mask.includes(28));assert.equal(rowSummaries(mask).length,8);
 }
 assert.equal(bonusMask('rr','down').length,15);assert.equal(bonusMask('pp','down').length,25);assert.equal(bonusMask('rp','left').length,24);assert.equal(bonusMask('hh','down').length,64);assert.deepEqual(bonusMask('bad','up'),[]);
 assert.equal(rowSummaries([0,2])[0],'Row 1: columns 1, 3');
});
test('wardrobe filter handles progression, supporter-only, multiple words and accents',()=>{
 assert.ok(wardrobeMatches({text:'Moon Teddy slow gravity',wins:25},'moon gravity','earned',25));assert.ok(!wardrobeMatches({text:'Moon Teddy',wins:25},'moon','earned',24));assert.ok(!wardrobeMatches({text:'Founder',wins:-1},'','earned',10000));assert.ok(wardrobeMatches({text:'Founder',wins:-1},'','supporter',0));assert.ok(wardrobeMatches({text:'Café Teddy',wins:0},'cafe','all',0));
});
test('collection coverage and source image provenance',()=>{
 const journal=read('dream-journal/index.html'),wardrobe=read('wardrobe/index.html'),home=read('index.html');
 assert.equal((journal.match(/data-chapter="/g)||[]).length,20);assert.equal((journal.match(/class="explore-card room-collection-card"/g)||[]).length,12);assert.equal((wardrobe.match(/data-unlock-wins="/g)||[]).length,11);
 assert.match(home,/Version 2\.1\.0/);assert.match(read('updates/index.html'),/iOS 18\.6/);assert.doesNotMatch(home,/iPhone (?:and|or|&amp;) iPad/);
 const m=JSON.parse(read('docs/native-rounds-12-21-artwork.json'));assert.equal(m.artwork.length,10);
 for(const a of m.artwork){const bytes=readFileSync(new URL('../'+a.websitePath,import.meta.url));assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),a.gitBlobSha,a.websitePath)}
});
