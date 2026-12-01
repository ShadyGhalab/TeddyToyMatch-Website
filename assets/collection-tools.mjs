import {slots,slotLabels,decorations,characters,chapters,chapterMatches,roomPlan,nextUnlock,compareTeddies} from './collection-model.mjs';
function element(tag,text,cls){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;}
function option(value,text){const node=element('option',text);node.value=value;return node;}
function image(src){const node=element('img');node.src=src;node.alt='';node.decoding='async';return node;}
const atlas=document.querySelector('[data-atlas]');
if(atlas){
 const query=atlas.querySelector('[data-atlas-query]'),mode=atlas.querySelector('[data-atlas-mode]'),reset=atlas.querySelector('[data-atlas-reset]'),status=atlas.querySelector('[data-atlas-status]');
 const cards=[...document.querySelectorAll('.chapter-card[data-chapter]')].map(card=>({card,item:chapters.find(c=>c.chapter===Number(card.dataset.chapter))}));
 if(query&&mode&&reset&&status&&cards.every(e=>e.item)){
  const render=()=>{let count=0;for(const {card,item} of cards){const show=chapterMatches(item,query.value,mode.value);card.hidden=!show;if(show)count++;}status.textContent=count+' of '+cards.length+' chapters shown.'+(count?'':' Try another search or reset.');};
  query.addEventListener('input',render);mode.addEventListener('change',render);reset.addEventListener('click',()=>{query.value='';mode.value='all';render();query.focus();});render();atlas.hidden=false;
  window.addEventListener('hashchange',()=>{const id=window.location.hash.slice(1),target=cards.find(e=>e.card.id===id);if(target?.card.hidden){query.value='';mode.value='all';render();target.card.scrollIntoView();}});
 }
}
const planner=document.querySelector('[data-room-planner]');
if(planner){
 const get=k=>planner.querySelector('[data-room-'+k+']'),budget=get('budget'),chapter=get('chapter'),selects=get('selects'),preview=get('preview'),summary=get('summary'),locked=get('locked'),reset=get('reset');
 if([budget,chapter,selects,preview,summary,locked,reset].every(Boolean)){
  const controls={},tiles={};
  for(const slot of slots){const label=element('label',slotLabels[slot]),select=element('select');select.append(option('','No new decoration'));for(const d of decorations.filter(d=>d.slot===slot))select.append(option(d.id,d.name+' — '+d.cost+' sparks'+(d.chapter?' · Chapter '+d.chapter:'')));label.append(select);selects.append(label);controls[slot]=select;const tile=element('div',undefined,'room-preview-tile');tiles[slot]=tile;preview.append(tile);select.addEventListener('change',render);}
  function render(){const plan=roomPlan(Object.fromEntries(slots.map(s=>[s,controls[s].value])),budget.value,chapter.value);for(const slot of slots){const d=plan.chosen.find(x=>x.slot===slot),tile=tiles[slot];tile.replaceChildren(element('strong',slotLabels[slot]));if(d)tile.append(image(d.asset),element('span',d.name));else tile.append(element('span','No new decoration'));}summary.textContent=plan.chosen.length+' of 4 slots selected · '+plan.cost+' sparks total. '+(plan.remaining>=0?plan.remaining+' sparks left.':Math.abs(plan.remaining)+' more sparks needed.')+(plan.eligible?' All selected chapter requirements met.':' Some selections require more chapters.');locked.replaceChildren(...plan.locked.map(d=>element('li',d.name+' requires chapter '+d.chapter+'.')));}
  budget.addEventListener('input',render);chapter.addEventListener('input',render);reset.addEventListener('click',()=>{for(const select of Object.values(controls))select.value='';render();controls[slots[0]].focus();});render();planner.hidden=false;
 }
}
const compare=document.querySelector('[data-teddy-compare]');
if(compare){
 const get=k=>compare.querySelector('[data-'+k+']'),a=get('teddy-a'),b=get('teddy-b'),wins=get('compare-wins'),status=get('next-unlock'),result=get('compare-result'),reset=get('compare-reset');
 if([a,b,wins,status,result,reset].every(Boolean)){
  for(const select of [a,b])for(const c of characters)select.append(option(c.id,c.name));
  a.value=characters[0].id;b.value=characters[1].id;
  function render(){const unlock=nextUnlock(wins.value);status.textContent=unlock.earned+' of '+unlock.total+' Journey-earned styles available at these wins. '+(unlock.next?'Next: '+unlock.next.name+' in '+unlock.remaining+' more wins.':'All Journey-earned styles reached.')+' Cozy Founder requires the separate optional Support Pack.';result.replaceChildren(...compareTeddies(a.value,b.value).map(c=>{const card=element('article',undefined,'collection-compare-card'),art=image(c.asset);card.append(art,element('h3',c.name),element('p',c.unlock),element('strong','Signature skill'),element('p',c.skill),element('strong','Style level 3'),element('p',c.level3));return card;}));}
  a.addEventListener('change',render);b.addEventListener('change',render);wins.addEventListener('input',render);reset.addEventListener('click',()=>{a.value=characters[0].id;b.value=characters[1].id;wins.value='0';render();a.focus();});render();compare.hidden=false;
 }
}
