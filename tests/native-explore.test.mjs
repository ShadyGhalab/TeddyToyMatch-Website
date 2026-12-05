import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { pngDimensions, shots, isWithin } from '../scripts/stage-native-screenshots.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const files=['index.html','how-to-play/index.html','wardrobe/index.html','dream-journal/index.html','accessibility/index.html','updates/index.html','strategy-workshop/index.html','obstacle-academy/index.html','player-hub/index.html','encyclopedia/index.html'];
const read=p=>readFileSync(resolve(root,p),'utf8');
const ids=s=>[...s.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
function target(raw,current){
 const u=new URL(raw,'https://teddytoymatch.com/'+current);
 if(u.origin!=='https://teddytoymatch.com'||!/^https?:$/.test(u.protocol))return null;
 let path=decodeURIComponent(u.pathname).slice(1);if(!path||path.endsWith('/'))path+='index.html';else if(existsSync(resolve(root,path))&&statSync(resolve(root,path)).isDirectory())path+='/index.html';
 return {path,fragment:u.hash.slice(1)};
}
test('all guide and homepage links, assets, fragments and structured data resolve',()=>{
 for(const file of files){
  const html=read(file),ownIds=ids(html);
  assert.equal(ownIds.length,new Set(ownIds).size,file+' duplicate ids');
  assert.equal((html.match(/<h1\b/g)||[]).length,1,file+' heading count');
  assert.match(html,/<main\b/);assert.match(html,/rel="canonical"/);
  for(const [,raw] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
   const t=target(raw,file);if(!t)continue;
   assert.ok(existsSync(resolve(root,t.path)),file+' missing '+t.path);
   if(t.fragment&&t.path.endsWith('.html'))assert.ok(ids(read(t.path)).includes(t.fragment),file+' missing #'+t.fragment);
  }
  for(const [,json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))assert.ok(JSON.parse(json)['@context']);
 }
});
test('native content counts, version caveat and preserved homepage functionality',()=>{
 const home=read('index.html'),guide=read('how-to-play/index.html'),wardrobe=read('wardrobe/index.html');
 assert.equal((home.match(/class="screenshot-link"/g)||[]).length,10);
 assert.equal((home.match(/data-cell="/g)||[]).length,16);
 assert.match(home,/id="shot-viewer"/);assert.match(home,/id="website-menu-toggle"/);
 assert.equal((guide.match(/class="explore-card combo-card"/g)||[]).length,6);
 assert.equal((wardrobe.match(/class="wardrobe-item"/g)||[]).length,11);
 assert.match(wardrobe,/Support Pack · optional purchase/);
 for(const file of files.slice(1).filter(file=>file!=='strategy-workshop/index.html'))assert.match(read(file),/iOS source preview/i);
 assert.match(guide,/There is no time limit/);
});
test('native artwork bytes match repository source hashes',()=>{
 const manifest=JSON.parse(read('docs/native-explore-artwork.json'));
 assert.equal(manifest.artwork.length,18);
 for(const item of manifest.artwork){
  const bytes=readFileSync(resolve(root,item.websitePath));
  const gitBlob=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  assert.equal(gitBlob,item.gitBlobSha,item.websitePath);
 }
});
test('sitemap has unique valid routes and robots points to sitemap',()=>{
 const urls=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);assert.equal(urls.length,24);assert.equal(new Set(urls).size,24);
 for(const url of urls){const t=target(url,'index.html');assert.ok(t&&existsSync(resolve(root,t.path)));assert.ok(read(t.path).includes(url)||t.path==='privacy.html');}
 assert.match(read('robots.txt'),/Sitemap: https:\/\/teddytoymatch\.com\/sitemap\.xml/);
});
test('screenshot staging validates portrait PNG headers, has six distinct output names and rejects repository paths',()=>{
 const buf=Buffer.alloc(33);Buffer.from([137,80,78,71,13,10,26,10]).copy(buf);buf.write('IHDR',12);buf.writeUInt32BE(1290,16);buf.writeUInt32BE(2796,20);
 assert.deepEqual(pngDimensions(buf),{width:1290,height:2796});
 assert.throws(()=>pngDimensions(Buffer.alloc(10)));buf.writeUInt32BE(200,20);assert.throws(()=>pngDimensions(buf));
 assert.equal(shots.length,6);assert.equal(new Set(shots.map(s=>s[1])).size,6);
 assert.ok(isWithin(root,resolve(root,'assets')));assert.ok(!isWithin(root,resolve(root,'../other-review')));
});


test('English and German practice guides have reciprocal language links and current canonicals',()=>{
 const en=read('voiceover-match3-practice/index.html'),de=read('de/voiceover-match3-practice/index.html');
 for(const h of [en,de]){assert.match(h,/hreflang="en" href="https:\/\/teddytoymatch\.com\/voiceover-match3-practice\/"/);assert.match(h,/hreflang="de" href="https:\/\/teddytoymatch\.com\/de\/voiceover-match3-practice\/"/);}
 assert.match(en,/<html lang="en"/);assert.match(de,/<html lang="de"/);
 assert.match(read('accessibility/index.html'),/href="\/de\/voiceover-match3-practice\/"/);
});
