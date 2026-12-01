// Stage genuine native store screenshot PNGs for manual visual review. Never publish or replace the beta gallery.
// macOS: node scripts/stage-native-screenshots.mjs --ios ../Teddy-Bear-Puzzle-game --out /tmp/teddy-native-review
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { resolve, join, relative, isAbsolute, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const websiteRoot=resolve(dirname(fileURLToPath(import.meta.url)),'..');
export const shots=[
 ['01_iphone_69_match_magic.png','01-match-magic.jpg','Match teddy bears'],
 ['02_iphone_69_bonus_combos.png','02-bonus-combos.jpg','Bonus combinations'],
 ['03_iphone_69_dream_journey.png','03-dream-journey.jpg','Dream Journey'],
 ['04_iphone_69_teddy_wardrobe.png','04-teddy-wardrobe.jpg','Teddy wardrobe'],
 ['05_iphone_69_cozy_room.png','05-cozy-room.jpg','My Room'],
 ['06_iphone_69_daily_dream.png','06-daily-dream.jpg','Daily Dream']
];
export function pngDimensions(bytes){
 if(bytes.length<33||!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))||bytes.toString('ascii',12,16)!=='IHDR')throw new Error('Not a PNG with an IHDR');
 const width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20);
 if(width<900||height<=width)throw new Error('Expected a portrait source capture at least 900 pixels wide');
 return {width,height};
}
export function sha256(bytes){return createHash('sha256').update(bytes).digest('hex')}
export function isWithin(parent,target){const r=relative(parent,target);return r===''||(!r.startsWith('..'+(process.platform==='win32'?'\\':'/'))&&r!=='..'&&!isAbsolute(r))}
function run(command,args){const r=spawnSync(command,args,{encoding:'utf8'});if(r.error||r.status!==0)throw new Error(command+' failed: '+(r.error?.message||r.stderr||r.stdout||r.status));return r.stdout.trim()}
function main(args){
 if(args.length!==4||args[0]!=='--ios'||args[2]!=='--out')throw new Error('Usage: node scripts/stage-native-screenshots.mjs --ios PATH_TO_IOS_CHECKOUT --out NEW_REVIEW_DIRECTORY');
 const ios=resolve(args[1]),out=resolve(args[3]);if(isWithin(websiteRoot,out)||isWithin(ios,out))throw new Error('Choose a new review directory outside both repositories.');if(existsSync(out))throw new Error('Output already exists; choose a fresh directory.');
 const sourceCommit=run('git',['-C',ios,'rev-parse','HEAD']);const sourceRoot=join(ios,'fastlane','screenshots','en-US');
 const sources=shots.map(([filename,destination,caption])=>{const src=join(sourceRoot,filename);if(!statSync(src).isFile())throw new Error('Missing capture '+filename);const bytes=readFileSync(src);return {filename,destination,caption,src,sourceSha256:sha256(bytes),sourceDimensions:pngDimensions(bytes)}});
 // Check the compressor before creating a staging directory.
 run('sips',['--help']);mkdirSync(out,{recursive:false});
 const records=[];
 for(const item of sources){
  const dst=join(out,item.destination);run('sips',['-s','format','jpeg','-s','formatOptions','86','--resampleWidth','900',item.src,'--out',dst]);
  const bytes=readFileSync(dst);if(bytes.length<4||bytes[0]!==255||bytes[1]!==216)throw new Error('Invalid JPEG: '+item.destination);
  const props=run('sips',['-g','pixelWidth','-g','pixelHeight',dst]);const width=Number(props.match(/pixelWidth:\s*(\d+)/)?.[1]),height=Number(props.match(/pixelHeight:\s*(\d+)/)?.[1]);
  if(width!==900||!Number.isFinite(height)||Math.abs(height-width*item.sourceDimensions.height/item.sourceDimensions.width)>2)throw new Error('Unexpected image dimensions: '+item.destination);
  const {src,...record}=item;records.push({...record,outputSha256:sha256(bytes),outputBytes:bytes.length,outputDimensions:{width,height}});
 }
 writeFileSync(join(out,'manifest.json'),JSON.stringify({sourceCommit,reviewRequired:true,published:false,notes:'Staged store images, not verified as current live release. Manually inspect content, version and captions before replacing homepage gallery. Do not overwrite beta assets.',records},null,2)+'\n',{flag:'wx'});
 console.log('Staged '+records.length+' screenshots for manual review: '+out);
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){try{main(process.argv.slice(2))}catch(e){console.error(e.message);process.exitCode=1}}
