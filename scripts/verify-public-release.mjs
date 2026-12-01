// Local-only public deployment verification. No CI, no credentials, no writes.
import assert from 'node:assert/strict';
const base='https://teddytoymatch.com';
const checks=[['/site-release.json','"id": "rounds-32-41"'],['/','name="teddy-site-release" content="rounds-32-41"'],['/dream-journal/','data-room-planner'],['/wardrobe/','data-teddy-compare'],['/assets/collection-tools.mjs','roomPlan'],['/assets/collection-model.mjs','export const decorations']];
let failures=0;for(const [path,needle] of checks){try{const response=await fetch(base+path,{cache:'no-store',signal:AbortSignal.timeout(12000)});assert.ok(response.ok,'HTTP '+response.status);assert.equal(new URL(response.url).origin,base,'unexpected origin');assert.ok((await response.text()).includes(needle),'release content missing');console.log('PASS',path);}catch(error){failures++;console.error('FAIL',path,error.message);}}if(failures)process.exitCode=1;
