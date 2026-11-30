(() => {
"use strict";
const root=document.querySelector('[data-game="match"]'); if(!root)return;
const cells=[...root.querySelectorAll('[data-cell]')], status=root.querySelector('.web-demo-status'), progress=root.querySelector('[data-progress]'), score=root.querySelector('[data-score]');
const boards=[["A","B","A","C","B","C","B","A","D","A","A","C","C","B","D","B"],["B","A","C","D","C","A","B","A","B","D","B","C","D","A","C","A"],["A","B","C","D","B","A","C","D","C","D","B","A","A","B","C","D"]], names=["Honey","Berry","Mint","Moon"], symbols=["🐻","♥","✦","☾"];
function adjacent(a,b){return Math.abs(Math.floor(a/4)-Math.floor(b/4))+Math.abs(a%4-b%4)===1}
let round=0, selected=[], done=false;
function render(message){
  const b=boards[Math.min(round,boards.length-1)];
  cells.forEach((cell,i)=>{const k=b[i],n=k.charCodeAt(0)-65;cell.dataset.kind=k;cell.querySelector('span').textContent=symbols[n];cell.setAttribute('aria-label',names[n]+', row '+(Math.floor(i/4)+1)+', column '+(i%4+1));cell.setAttribute('aria-pressed',String(selected.includes(i)));cell.disabled=done;});
  progress.textContent=done?'All puzzles complete':'Puzzle '+(round+1)+' / '+boards.length;
  score.textContent=round+' / '+boards.length+' solved'; status.textContent=message;
  
}
function advance(){round++;selected=[];done=round===boards.length;render(done?'Wonderful! You solved every puzzle. Restart to play again.':'Great! Next puzzle is ready.'); if(done)root.querySelector('[data-reset]').focus();}
root.querySelector('[data-reset]').addEventListener('click',()=>{round=0;selected=[];done=false;render('Choose a bear, then a neighboring bear to swap.');cells[0].focus();});
function matching(board){const found=new Set();for(let i=0;i<16;i++){let r=Math.floor(i/4),c=i%4;for(const d of [1,4]){if(d===1&&c>1||d===4&&r>1)continue;if(board[i]===board[i+d]&&board[i]===board[i+2*d]){found.add(i);found.add(i+d);found.add(i+2*d)}}}return [...found]}
function swap(board,a,b){if(!adjacent(a,b))return null;const next=board.slice();[next[a],next[b]]=[next[b],next[a]];return matching(next).length?next:null}
cells.forEach((cell,i)=>cell.addEventListener('click',()=>{if(done)return;if(!selected.length){selected=[i];render('Now choose an adjacent bear.');return}const first=selected[0];if(first===i){selected=[];render('Choose a bear to start.');return}if(!adjacent(first,i)){selected=[i];render('Choose a neighbor of this bear.');return}if(swap(boards[round],first,i)){advance();return}selected=[];render('That swap does not make a match. Try another pair.');}));
render('Choose a bear, then a neighboring bear to swap.');
})();