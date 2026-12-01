// Local-only read-only publishing verification. No CI or credentials.
import {readFileSync} from 'node:fs';
import {inspectPublicRoute} from './public-release-model.mjs';
const base='https://teddytoymatch.com';
const expected=JSON.parse(readFileSync(new URL('../site-release.json',import.meta.url),'utf8'));
const release=expected.id;
const checks=[
 ['/site-release.json',['"id": "'+release+'"']],
 ['/', ['name="teddy-site-release" content="'+release+'"','data-guide-controls','data-gallery-controls','data-gallery-layout','data-faq-controls','hero-gameplay-card','data-shot-copy']],
 ['/obstacle-academy/',['data-academy','data-gravity-lab']],
 ['/assets/obstacle-academy.mjs',['obstacleAttempt']],
 ['/assets/obstacle-model.mjs',['export const examples']],
 ['/dream-journal/',['data-room-planner']],
 ['/wardrobe/',['data-teddy-compare']],
 ['/strategy-workshop/',['data-start-daily','data-board-rows']],
 ['/assets/daily-trail-model.mjs',['export function makeDailyTrail']],
 ['/assets/strategy-workshop.mjs',['switchTrail']],
 ['/assets/home-discovery.mjs',['data-gallery-controls','data-gallery-layout']],
 ['/assets/guide-navigation.mjs',['guide-primary-links']],
 ['/how-to-play/',['id="guide-primary-links"']],
 ['/accessibility/',['id="guide-primary-links"']],
 ['/updates/',['id="guide-primary-links"']],
 ['/assets/mini-demo.js',['shareGeneration','data-shot-']],
 ['/assets/native-sync.css',['hero-gameplay-card','data-layout=grid']],
 ['/player-hub/',['data-hub-overview','data-trail="first-matches"','data-trail="accessible-play"','data-hub-save','data-hub-import','data-hub-focus','data-hub-resume']],
 ['/assets/player-hub.mjs',['toggleStep','renderTotal']],
 ['/assets/player-hub-model.mjs',['export const trails','decodeProgress','sessionKey']],
 ['/privacy.html',['website-player-hub','session storage']],
 ['/assets/player-hub.css',['hub-trail','@media print']],
 ['/404.html',['noindex, follow','This dream path ends here.']],
 ['/encyclopedia/',['data-ency-controls','data-ency-section="worlds"','entry-style-teddy-10','entry-world-20']],
 ['/assets/encyclopedia-model.mjs',['searchEntries','export const entries']],
 ['/assets/encyclopedia.mjs',['revealHash','data-ency-quick']],
 ['/assets/encyclopedia.css',['ency-card','@media print']]
];
const results=[];
for(let i=0;i<checks.length;i+=4){const batch=checks.slice(i,i+4);results.push(...await Promise.all(batch.map(([path,markers])=>inspectPublicRoute({base,path,markers,release,fetcher:fetch,makeURL:(p,b)=>new URL(p,b),timeout:()=>AbortSignal.timeout(12000)}))));}
for(const r of results)console.log(r.ok?'PASS':'FAIL',r.path,'—',r.detail);
console.log(results.filter(r=>r.ok).length+'/'+results.length+' public resources verified for '+release);
if(results.some(r=>!r.ok))process.exitCode=1;
