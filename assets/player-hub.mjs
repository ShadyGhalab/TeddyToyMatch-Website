import {trails,trailFor,trailProgress,toggleStep,allProgress} from './player-hub-model.mjs';
const overview=document.querySelector('[data-hub-overview]');
if(overview){
 const total=overview.querySelector('[data-hub-total]'),summary=overview.querySelector('[data-hub-summary]'),clear=overview.querySelector('[data-hub-clear]'),print=overview.querySelector('[data-hub-print]');
 const state=Object.create(null),views=[];
 for(const root of document.querySelectorAll('[data-trail]')){
  const trail=trailFor(root.dataset.trail);
  const progress=root.querySelector('[data-hub-progress]'),meter=progress?.querySelector('progress'),count=root.querySelector('[data-hub-count]'),next=root.querySelector('[data-hub-next]'),message=root.querySelector('[data-hub-message]'),action=root.querySelector('[data-hub-action]'),reset=root.querySelector('[data-hub-reset]'),boxes=[...root.querySelectorAll('[data-hub-step]')];
  if(!trail||!progress||!meter||!count||!next||!message||!action||!reset||boxes.length!==trail.steps.length)continue;
  state[trail.id]=[];
  const view={trail,root,progress,meter,count,next,message,action,reset,boxes};views.push(view);
  for(const box of boxes){box.closest('label').hidden=false;box.addEventListener('change',()=>{state[trail.id]=toggleStep(trail.id,state[trail.id],box.dataset.hubStep,box.checked);render(view);renderTotal();});}
  reset.addEventListener('click',()=>{state[trail.id]=[];render(view);renderTotal();});
  progress.hidden=false;next.hidden=false;
 }
 function render(v){const p=trailProgress(v.trail.id,state[v.trail.id]);v.meter.value=p.done;v.count.textContent=p.done+' of '+p.total+' checked';for(const box of v.boxes)box.checked=state[v.trail.id].includes(box.dataset.hubStep);v.action.hidden=p.complete;if(p.next){v.message.textContent='Next activity: '+p.next.title;v.action.href=p.next.href;}else v.message.textContent='Path complete! Choose another adventure whenever you like.';v.reset.disabled=p.done===0;}
 function renderTotal(){const p=allProgress(state),done=p.reduce((n,r)=>n+r.done,0),completed=p.filter(r=>r.complete).length;total.textContent=done+' of 16 activities checked';summary.textContent=completed+' of 4 paths complete. Self-reported on this page only.';clear.disabled=done===0;}
 if(total&&summary&&clear&&print&&views.length===trails.length){clear.addEventListener('click',()=>{for(const v of views){state[v.trail.id]=[];render(v);}renderTotal();});print.addEventListener('click',()=>window.print());views.forEach(render);renderTotal();overview.hidden=false;}
}
