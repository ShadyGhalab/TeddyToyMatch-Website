import {bonusMask,comboNames,colorCells,inputs,rowSummaries,wardrobeMatches} from "./dream-models.mjs";
const lab=document.querySelector("[data-combo-lab]");
if(lab){
 const combo=lab.querySelector("[data-combo-choice]"),gravity=lab.querySelector("[data-gravity-choice]"),board=lab.querySelector("[data-lab-board]"),status=lab.querySelector("[data-lab-status]"),rows=lab.querySelector("[data-lab-lines]");
 if(combo&&gravity&&board&&status&&rows){
  const bearArt=["/assets/game/web-demo/button.png","/assets/game/web-demo/pillow.png","/assets/game/native/block-bear.png","/assets/game/native/star-bear.png","/assets/game/web-demo/moon.png"];
  const cells=Array.from({length:64},(_,i)=>{const el=document.createElement("span");el.className="lab-cell";const image=document.createElement("img");image.src=colorCells.includes(i)?"/assets/game/web-demo/golden.png":bearArt[(i*3+Math.floor(i/8))%bearArt.length];image.alt="";image.decoding="async";image.loading="lazy";const symbol=document.createElement("span");symbol.className="lab-symbol";el.append(image,symbol);board.append(el);return {el,symbol}});
  const render=()=>{const mask=bonusMask(combo.value,gravity.value),cleared=new Set(mask);for(let i=0;i<64;i++){const hit=cleared.has(i),input=inputs.includes(i);cells[i].el.dataset.cleared=String(hit);cells[i].el.dataset.input=String(input);cells[i].symbol.textContent=input?"◆":hit?"★":colorCells.includes(i)?"●":""}status.textContent=comboNames[combo.value]+": "+cleared.size+" of 64 cells in this example's immediate effect, including the two input bonuses. Gravity: "+gravity.options[gravity.selectedIndex].text+". No blockers, cascades or live game progress.";rows.replaceChildren(...rowSummaries(mask).map(line=>{const li=document.createElement("li");li.textContent=line;return li}))};
  combo.addEventListener("change",render);gravity.addEventListener("change",render);render();lab.hidden=false;
 }
}
const filter=document.querySelector("[data-wardrobe-filter]");
if(filter){
 const search=filter.querySelector("[data-teddy-search]"),mode=filter.querySelector("[data-teddy-access]"),wins=filter.querySelector("[data-teddy-wins]"),reset=filter.querySelector("[data-teddy-reset]"),status=filter.querySelector("[data-teddy-status]"),cards=[...document.querySelectorAll(".wardrobe-item[data-unlock-wins]")];
 if(search&&mode&&wins&&reset&&status&&cards.length){
  const entries=cards.map(card=>({card,text:card.textContent,wins:Number(card.dataset.unlockWins)}));
  const render=()=>{let n=0;wins.disabled=mode.value!=="earned";for(const e of entries){const show=wardrobeMatches(e,search.value,mode.value,wins.value);e.card.hidden=!show;if(show)n++}status.textContent=n+" of "+entries.length+" teddy styles shown."+(n?"":" Try a different search or reset filters.")};
  search.addEventListener("input",render);mode.addEventListener("change",render);wins.addEventListener("input",render);reset.addEventListener("click",()=>{search.value="";mode.value="all";wins.value="0";render();search.focus()});const reveal=()=>{const id=window.location.hash.slice(1),entry=entries.find(e=>e.card.id===id);if(entry?.card.hidden){search.value="";mode.value="all";wins.value="0";render();entry.card.scrollIntoView({block:"start"});}};window.addEventListener("hashchange",reveal);render();filter.hidden=false;reveal();
 }
}
