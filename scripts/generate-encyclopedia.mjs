import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {renderEncyclopedia} from './encyclopedia-render.mjs';
const output=new URL('../encyclopedia/index.html',import.meta.url),expected=renderEncyclopedia();
if(process.argv.includes('--check')){if(readFileSync(output,'utf8')!==expected){console.error('Encyclopedia HTML is stale. Run node scripts/generate-encyclopedia.mjs');process.exitCode=1;}else console.log('Encyclopedia is current.');}
else{mkdirSync(new URL('../encyclopedia/',import.meta.url),{recursive:true});writeFileSync(output,expected);}
