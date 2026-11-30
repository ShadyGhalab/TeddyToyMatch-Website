(() => {
"use strict";
const root=document.querySelector('[data-game="match"]'); if(!root)return;
const cells=[...root.querySelectorAll('[data-cell]')], status=root.querySelector('.web-demo-status'), progress=root.querySelector('[data-progress]'), score=root.querySelector('[data-score]');
const boards=[["A","B","A","C","B","C","B","A","D","A","A","C","C","B","D","B"],["B","A","C","D","C","A","B","A","B","D","B","C","D","A","C","A"],["A","B","C","D","B","A","C","D","C","D","B","A","A","B","C","D"]], names=["Golden bear","Button bear","Pillow bear","Moon bear"], symbols=["Golden","Button","Pillow","Moon"];

/* A UTC-day remix of the existing solvable boards, not a new native level. */
const baseBoards=boards.map(b=>b.slice());let dailyDate=null;
const dailyButton=document.createElement('button');dailyButton.type='button';dailyButton.textContent='Start daily remix (resets puzzles)';
dailyButton.setAttribute('aria-pressed','false');root.querySelector('[data-reset]').before(dailyButton);
function remixBoards(day){
 const order=((day%baseBoards.length)+baseBoards.length)%baseBoards.length;
 const variant=((day%8)+8)%8;
 return baseBoards.map((_,index)=>{
   const source=baseBoards[(index+order)%baseBoards.length],target=Array(16);
   source.forEach((value,i)=>{let r=Math.floor(i/4),c=i%4;if(variant>=4)c=3-c;for(let t=0;t<variant%4;t++){[r,c]=[c,3-r];}target[r*4+c]=value;});
   return target;
 });
}
function setDaily(date){
 dailyDate=date;
 boards.splice(0,boards.length,...(date?remixBoards(Math.floor(Date.parse(date+'T00:00:00Z')/86400000)):baseBoards.map(b=>b.slice())));
 dailyButton.setAttribute('aria-pressed',String(!!dailyDate));
 dailyButton.textContent=dailyDate?'Exit '+dailyDate+' remix (resets puzzles)':'Start daily remix (resets puzzles)';
}
function validDate(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const parsed=new Date(value+'T00:00:00Z');
 return Number.isFinite(parsed.getTime())&&parsed.toISOString().slice(0,10)===value;
}
try{const requested=new URL(window.location.href).searchParams.get('demo-date');if(validDate(requested))setDaily(requested);}catch{}
dailyButton.addEventListener('click',()=>{
 setDaily(dailyDate?null:new Date().toISOString().slice(0,10));
 root.querySelector('[data-reset]').click();
 if(dailyDate)status.textContent='Daily remix '+dailyDate+' (UTC). Existing puzzles in a different arrangement. '+status.textContent;
});
function adjacent(a,b){return Math.abs(Math.floor(a/4)-Math.floor(b/4))+Math.abs(a%4-b%4)===1}
let round=0, selected=[], done=false, hints=[], attempts=0, hintUses=0;
const hintButton=root.querySelector('[data-hint]'),result=root.querySelector('[data-demo-result]');const recap=document.createElement('p');result.querySelector('h4').after(recap);
function render(message){
  const b=boards[Math.min(round,boards.length-1)];
  cells.forEach((cell,i)=>{const k=b[i],n=k.charCodeAt(0)-65;cell.dataset.kind=k;cell.querySelector('span').textContent=symbols[n];cell.setAttribute('aria-label',names[n]+', row '+(Math.floor(i/4)+1)+', column '+(i%4+1));cell.setAttribute('aria-pressed',String(selected.includes(i)));cell.disabled=done;cell.dataset.hint=String(hints.includes(i));});
  hintButton.disabled=done;result.hidden=!done;if(done)recap.textContent='You solved all '+boards.length+' puzzles in '+attempts+' swap attempt'+(attempts===1?'':'s')+' with '+hintUses+' hint'+(hintUses===1?'':'s')+'. '+(attempts===boards.length&&hintUses===0?'Perfect puzzle trail!':'Replay for fewer attempts or hints.');
  progress.textContent=done?'All puzzles complete':'Puzzle '+(round+1)+' / '+boards.length;
  score.textContent=round+' / '+boards.length+' solved'; status.textContent=message;
  
}
function advance(){round++;selected=[];hints=[];done=round===boards.length;if(done)personalRecords.record(dailyDate?'remix':'classic',attempts,hintUses);render(done?'Wonderful! You solved every puzzle. Restart to play again.':'Great! Next puzzle is ready.'); if(done)root.querySelector('[data-reset]').focus();}
root.querySelector('[data-reset]').addEventListener('click',()=>{round=0;selected=[];hints=[];done=false;attempts=hintUses=0;render('Choose a bear, then a neighboring bear to swap.');cells[0].focus();});
function matching(board){const found=new Set();for(let i=0;i<16;i++){let r=Math.floor(i/4),c=i%4;for(const d of [1,4]){if(d===1&&c>1||d===4&&r>1)continue;if(board[i]===board[i+d]&&board[i]===board[i+2*d]){found.add(i);found.add(i+d);found.add(i+2*d)}}}return [...found]}
function swap(board,a,b){if(!adjacent(a,b))return null;const next=board.slice();[next[a],next[b]]=[next[b],next[a]];return matching(next).length?next:null}
cells.forEach((cell,i)=>cell.addEventListener('click',()=>{if(done)return;hints=[];if(!selected.length){selected=[i];render('Now choose an adjacent bear.');return}const first=selected[0];if(first===i){selected=[];render('Choose a bear to start.');return}if(!adjacent(first,i)){selected=[i];render('Choose a neighbor of this bear.');return}attempts++;if(swap(boards[round],first,i)){advance();return}selected=[];render('That swap does not make a match. Try another pair.');}));
cells.forEach((cell,i)=>cell.addEventListener('keydown',event=>{const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4}[event.key];if(delta===undefined||done)return;event.preventDefault();const n=i+delta;if(n>=0&&n<16&&adjacent(i,n))cells[n].focus();}));
hintButton.addEventListener('click',()=>{if(done)return;let b=boards[round],pair=null;for(let i=0;i<16&&!pair;i++)for(let k=i+1;k<16;k++)if((!selected.length||[i,k].includes(selected[0]))&&swap(b,i,k)){pair=[i,k];break;}if(!pair){selected=[];for(let i=0;i<16&&!pair;i++)for(let k=i+1;k<16;k++)if(swap(b,i,k)){pair=[i,k];break;}}if(!pair)return;hintUses++;hints=pair;const label=i=>names[b[i].charCodeAt(0)-65]+' at row '+(Math.floor(i/4)+1)+', column '+(i%4+1);render('Hint: swap '+label(pair[0])+' with '+label(pair[1])+'.');});


/* Personal demo records. Fixed, anonymous numeric summaries only. */
function makeDemoRecords(mount){
 const rules={"classic":{"label":"Classic puzzle","single":"trail solved","plural":"trails solved","min":3,"max":1000000,"direction":"min","metric":" swap attempts","detail":" hints","detailMax":1000000},"remix":{"label":"Daily remix","single":"trail solved","plural":"trails solved","min":3,"max":1000000,"direction":"min","metric":" swap attempts","detail":" hints","detailMax":1000000}};
 const storageKey="teddy.web-demo.records.v1";
 const persistent=true;
 let records=Object.create(null), saving=false;
 const panel=document.createElement('section'), heading=document.createElement('h3'), note=document.createElement('p'), summary=document.createElement('p'), feedback=document.createElement('p'), clear=document.createElement('button');
 panel.className='demo-personal-records';panel.style.marginTop='1.25rem';panel.style.padding='1rem';panel.style.border='1px solid currentColor';panel.style.borderRadius='12px';
 heading.textContent='Your browser milestones';heading.style.marginTop='0';
 note.textContent=persistent?'Records stay in this page unless you choose to save them in this browser. No account, uploads or native rewards.':'Records are only kept in this open page. No browser storage or native rewards.';
 summary.setAttribute('aria-live','polite');feedback.setAttribute('role','status');
 clear.type='button';clear.textContent=persistent?'Clear records and turn off saving':'Clear page records';
 const save=document.createElement('button');save.type='button';save.textContent='Save records on this device';
 panel.append(heading,note,summary);
 if(persistent)panel.append(save);
 panel.append(clear,feedback);mount.append(panel);
 const bounded=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 function clean(value){
  const next=Object.create(null);
  if(!value||typeof value!=='object'||Array.isArray(value))return next;
  for(const name of Object.keys(rules)){
   const v=value[name], rule=rules[name];
   if(Array.isArray(v)&&v.length===3&&bounded(v[0],1,1000000)&&bounded(v[1],rule.min,rule.max)&&bounded(v[2],0,rule.detailMax))next[name]=v.slice();
  }
  return next;
 }
 function load(){
  try{
   const raw=window.localStorage.getItem(storageKey);
   if(!raw)return null;
   const data=JSON.parse(raw);
   return data?.version===1&&data.optIn===true?clean(data.records):null;
  }catch{return null;}
 }
 function write(){
  try{window.localStorage.setItem(storageKey,JSON.stringify({version:1,optIn:true,records}));return true;}catch{return false;}
 }
 function render(){
  const entries=Object.keys(rules).filter(name=>records[name]);
  summary.replaceChildren();
  if(!entries.length){summary.textContent='Complete a challenge to see your progress here.';}
  else{
   for(const name of entries){
    const rule=rules[name], [count,best,detail]=records[name], line=document.createElement('span');
    line.style.display='block';
    let text=rule.label+': '+count+' '+(count===1?rule.single:rule.plural);
    if(rule.metric)text+=' · best '+best+rule.metric+(rule.detail?' ('+detail+rule.detail+')':'');
    if(count>=10)text+=' · 10-completion milestone';else if(count>=3)text+=' · 3-completion milestone';
    line.textContent=text;summary.append(line);
   }
  }
  save.hidden=saving;clear.disabled=!entries.length&&!saving&&!persistent;
  note.textContent=persistent?(saving?'Saving enabled: these anonymous records are stored in this browser until you clear them.':'Records stay in this page unless you choose to save them in this browser. No account, uploads or native rewards.'):'Records are only kept in this open page. No browser storage or native rewards.';
 }
 function record(name,best=0,detail=0){
  if(!Object.hasOwn(rules,name))return;
  const rule=rules[name];
  if(!bounded(best,rule.min,rule.max)||!bounded(detail,0,rule.detailMax))return;
  if(saving&&load()===null){saving=false;feedback.textContent='Saved records are no longer available. Continuing in this page only.';}
  const old=records[name], improved=!old||(rule.direction==='min'?best<old[1]:best>old[1])||(best===old[1]&&detail<old[2]);
  records[name]=[Math.min(1000000,(old?.[0]||0)+1),improved?best:old[1],improved?detail:old[2]];
  if(saving&&!write()){saving=false;feedback.textContent='Could not save this result. It remains in this page; a previous saved copy may still exist.';}
  else if(improved&&rule.metric)feedback.textContent=old?'New personal best for '+rule.label+'!':'First personal best for '+rule.label+'!';
  else feedback.textContent='';
  render();
 }
 if(persistent){
  const loaded=load();if(loaded!==null){records=loaded;saving=true;}
  save.addEventListener('click',()=>{saving=write();feedback.textContent=saving?'Saving enabled on this device.':'Browser storage is unavailable. Records stay in this page.';render();});
  window.addEventListener('storage',event=>{
   if(event.key!==storageKey&&event.key!==null)return;
   if(!saving)return;
   const loaded=load();
   if(loaded===null){saving=false;records=Object.create(null);feedback.textContent='Saved records were cleared in another tab.';}
   else records=loaded;
   render();
  });
 }
 clear.addEventListener('click',()=>{
  let removed=true;
  if(persistent){try{window.localStorage.removeItem(storageKey);}catch{removed=false;}}
  saving=false;records=Object.create(null);feedback.textContent=removed?'Records cleared.':'Page records cleared; browser storage could not be cleared. Use your browser site-data settings.';render();
 });
 render();return {record};
}

const personalRecords=makeDemoRecords(root);
/* Explicit, local challenge sharing. Never publish automatically. */
{
 const button=document.createElement('button'), feedback=document.createElement('p'), fallback=document.createElement('textarea');
 button.type='button';button.textContent="Share puzzle challenge";button.className="demo-hint";
 feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
 fallback.readOnly=true;fallback.rows=4;fallback.hidden=true;fallback.setAttribute('aria-label',"Puzzle challenge text");
 fallback.style.width='100%';fallback.style.boxSizing='border-box';
 result.append(button,feedback,fallback);
 let busy=false;
 button.addEventListener('click',async()=>{
   if(busy)return;busy=true;fallback.hidden=true;feedback.textContent='';
   try{
     let text=(()=>'Teddy Dreams browser puzzle: '+boards.length+' solved in '+attempts+' swap attempts, '+hintUses+' hints. '+(dailyDate?'Daily remix '+dailyDate+' UTC. Open this link to try the same remix.':'Classic puzzles. Can you solve them in fewer swap attempts?'))();
     const url=new URL(window.location.href);url.search='';if(dailyDate)url.searchParams.set('demo-date',dailyDate);url.hash="#mini-demo";text+='\n'+url.href;
     if(typeof navigator.share==='function'){try{await navigator.share({text});feedback.textContent='Share completed.';return;}catch(error){if(error?.name==='AbortError'){feedback.textContent='Share canceled.';return;}}}
     try{if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');await navigator.clipboard.writeText(text);feedback.textContent='Copied. You can paste it into a message.';}
     catch{fallback.value=text;fallback.hidden=false;fallback.focus();fallback.select();feedback.textContent='Copy the selected text manually.';}
   }catch{feedback.textContent='Sharing is unavailable. Please try again.';}
   finally{busy=false;}
 });
}
render((dailyDate?'Daily remix '+dailyDate+' (UTC). ':'')+'Choose a bear, then a neighboring bear to swap.');
})();
/* Enhance existing image links only when native modal dialogs are available. */
(() => {
  'use strict';
  const dialog=document.getElementById('shot-viewer'), links=[...document.querySelectorAll(".screenshot-rail .screenshot-link")];
  if(!dialog||typeof dialog.showModal!=='function'||!links.length)return;
  const image=dialog.querySelector('[data-shot-image]'),caption=dialog.querySelector('[data-shot-caption]'),count=dialog.querySelector('[data-shot-count]'),previous=dialog.querySelector('[data-shot-prev]'),next=dialog.querySelector('[data-shot-next]'),close=dialog.querySelector('[data-shot-close]'),original=dialog.querySelector('[data-shot-original]');
  let index=0, opener=null;
  function show(i){index=Math.max(0,Math.min(links.length-1,i));const link=links[index],thumb=link.querySelector('img');image.src=link.href;image.alt=thumb?.alt||link.getAttribute('aria-label')||'App screenshot';caption.textContent=thumb?.alt||link.getAttribute('aria-label')||'App screenshot';count.textContent=(index+1)+' / '+links.length;original.href=link.href;previous.disabled=index===0;next.disabled=index===links.length-1;}
  links.forEach((link,i)=>link.addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();opener=link;show(i);if(!dialog.open)dialog.showModal();close.focus();}));
  previous.addEventListener('click',()=>show(index-1));next.addEventListener('click',()=>show(index+1));close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(index-1);}else if(e.key==='ArrowRight'){e.preventDefault();show(index+1);}});
  dialog.addEventListener('close',()=>{image.removeAttribute('src');opener?.focus();opener=null;});
})();
