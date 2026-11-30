(() => {
"use strict";
const root=document.querySelector('[data-game="match"]'); if(!root)return;
const cells=[...root.querySelectorAll('[data-cell]')], status=root.querySelector('.web-demo-status'), progress=root.querySelector('[data-progress]'), score=root.querySelector('[data-score]');
const boards=[["A","B","A","C","B","C","B","A","D","A","A","C","C","B","D","B"],["B","A","C","D","C","A","B","A","B","D","B","C","D","A","C","A"],["A","B","C","D","B","A","C","D","C","D","B","A","A","B","C","D"]], names=["Golden bear","Button bear","Pillow bear","Moon bear"], symbols=["Golden","Button","Pillow","Moon"];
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
function advance(){round++;selected=[];hints=[];done=round===boards.length;render(done?'Wonderful! You solved every puzzle. Restart to play again.':'Great! Next puzzle is ready.'); if(done)root.querySelector('[data-reset]').focus();}
root.querySelector('[data-reset]').addEventListener('click',()=>{round=0;selected=[];hints=[];done=false;attempts=hintUses=0;render('Choose a bear, then a neighboring bear to swap.');cells[0].focus();});
function matching(board){const found=new Set();for(let i=0;i<16;i++){let r=Math.floor(i/4),c=i%4;for(const d of [1,4]){if(d===1&&c>1||d===4&&r>1)continue;if(board[i]===board[i+d]&&board[i]===board[i+2*d]){found.add(i);found.add(i+d);found.add(i+2*d)}}}return [...found]}
function swap(board,a,b){if(!adjacent(a,b))return null;const next=board.slice();[next[a],next[b]]=[next[b],next[a]];return matching(next).length?next:null}
cells.forEach((cell,i)=>cell.addEventListener('click',()=>{if(done)return;hints=[];if(!selected.length){selected=[i];render('Now choose an adjacent bear.');return}const first=selected[0];if(first===i){selected=[];render('Choose a bear to start.');return}if(!adjacent(first,i)){selected=[i];render('Choose a neighbor of this bear.');return}attempts++;if(swap(boards[round],first,i)){advance();return}selected=[];render('That swap does not make a match. Try another pair.');}));
cells.forEach((cell,i)=>cell.addEventListener('keydown',event=>{const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4}[event.key];if(delta===undefined||done)return;event.preventDefault();const n=i+delta;if(n>=0&&n<16&&adjacent(i,n))cells[n].focus();}));
hintButton.addEventListener('click',()=>{if(done)return;let b=boards[round],pair=null;for(let i=0;i<16&&!pair;i++)for(let k=i+1;k<16;k++)if((!selected.length||[i,k].includes(selected[0]))&&swap(b,i,k)){pair=[i,k];break;}if(!pair){selected=[];for(let i=0;i<16&&!pair;i++)for(let k=i+1;k<16;k++)if(swap(b,i,k)){pair=[i,k];break;}}if(!pair)return;hintUses++;hints=pair;const label=i=>names[b[i].charCodeAt(0)-65]+' at row '+(Math.floor(i/4)+1)+', column '+(i%4+1);render('Hint: swap '+label(pair[0])+' with '+label(pair[1])+'.');});
render('Choose a bear, then a neighboring bear to swap.');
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
