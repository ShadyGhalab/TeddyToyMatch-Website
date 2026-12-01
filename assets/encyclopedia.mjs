import {categories,entries,searchEntries,entryFor} from './encyclopedia-model.mjs';
const root=document.querySelector('[data-ency-controls]'),list=document.querySelector('[data-ency-list]');
if(root&&list){
 const get=k=>root.querySelector('[data-ency-'+k+']'),query=get('query'),category=get('category'),illustrated=get('illustrated'),compact=get('compact'),reset=get('reset'),print=get('print'),status=get('status');
 const cards=[...list.querySelectorAll('[data-ency-entry]')],sections=[...list.querySelectorAll('[data-ency-section]')];
 if([query,category,illustrated,compact,reset,print,status].every(Boolean)&&cards.length===entries.length&&sections.length===categories.length){
  function render(){const shown=searchEntries(query.value,category.value,illustrated.checked),ids=new Set(shown.map(e=>e.id)),topics=new Set(shown.map(e=>e.category));for(const card of cards)card.hidden=!ids.has(card.dataset.encyEntry);for(const section of sections)section.hidden=!topics.has(section.dataset.encySection);list.dataset.compact=String(compact.checked);status.textContent=shown.length+' of '+entries.length+' entries shown.'+(shown.length?'':' Try another search or reset filters.');}
  function clear(){query.value='';category.value='all';illustrated.checked=false;render();}
  query.addEventListener('input',render);category.addEventListener('change',render);illustrated.addEventListener('change',render);compact.addEventListener('change',render);
  reset.addEventListener('click',()=>{clear();query.focus();});print.addEventListener('click',()=>window.print());
  for(const button of root.querySelectorAll('[data-ency-quick]'))button.addEventListener('click',()=>{query.value=button.dataset.encyQuick;category.value='all';illustrated.checked=false;render();query.focus();});
  function revealHash(){const id=window.location.hash.slice(1);const entry=id.startsWith('entry-')?entryFor(id.slice(6)):null,topic=id.startsWith('topic-')&&categories.some(([k])=>k===id.slice(6));if(!entry&&!topic)return;const target=document.getElementById(id);if(!target)return;const section=entry?sections.find(s=>s.dataset.encySection===entry.category):target;if(target.hidden||section?.hidden){clear();target.scrollIntoView({block:'start'});}}
  window.addEventListener('hashchange',revealHash);render();root.hidden=false;revealHash();
 }
}
