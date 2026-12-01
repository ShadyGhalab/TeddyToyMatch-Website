// Static, deterministic illustrations. No live board, network, or native save access.
export const comboNames={"rr":"Rocket + Rocket","rp":"Rocket + Pillow Pop","pp":"Pillow Pop + Pillow Pop","hr":"Honey Heart + Rocket","hp":"Honey Heart + Pillow Pop","hh":"Honey Heart + Honey Heart"};
export const colorCells=[4,11,18,28,40,52,61];
export const inputs=[27,28];
export function bonusMask(combo,gravity){
 if(!Object.hasOwn(comboNames,combo)||!["up","down","left","right"].includes(gravity))return [];
 const horizontal=gravity==="up"||gravity==="down", set=new Set(inputs);
 const row=i=>Math.floor(i/8),col=i=>i%8;
 const add=predicate=>{for(let i=0;i<64;i++)if(predicate(i))set.add(i)};
 const line=at=>add(i=>horizontal?row(i)===row(at):col(i)===col(at));
 const patch=(at,r)=>add(i=>Math.abs(row(i)-row(at))<=r&&Math.abs(col(i)-col(at))<=r);
 switch(combo){
 case "rr":add(i=>row(i)===row(27)||col(i)===col(27));break;
 case "rp":add(i=>horizontal?Math.abs(row(i)-row(27))<=1:Math.abs(col(i)-col(27))<=1);break;
 case "pp":patch(27,2);break;
 case "hr":for(const i of colorCells)line(i);break;
 case "hp":for(const i of colorCells)patch(i,1);break;
 case "hh":add(()=>true);break;
 }
 return [...set].sort((a,b)=>a-b);
}

export function rowSummaries(indices){
 const set=new Set(indices);
 return Array.from({length:8},(_,r)=>{const cols=Array.from({length:8},(_,c)=>c+1).filter(c=>set.has(r*8+c-1));return "Row "+(r+1)+": "+(cols.length===8?"all columns":cols.length?"columns "+cols.join(", "):"no cleared cells")});
}

export function normalizeSearch(s){return String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().split(/\s+/).filter(Boolean)}

export function wardrobeMatches({text,wins},query,mode,earned){
 const words=normalizeSearch(query),hay=normalizeSearch(text).join(" ");
 if(!words.every(word=>hay.includes(word)))return false;
 if(mode==="supporter")return wins===-1;
 if(mode==="earned")return wins>=0&&wins<=Math.max(0,Number.isFinite(Number(earned))?Math.floor(Number(earned)):0);
 return true;
}
