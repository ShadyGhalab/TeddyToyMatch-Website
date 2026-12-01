import {matches} from './discovery-model.mjs';
function setText(node,value){node.textContent=value;}
const guide=document.querySelector('[data-guide-controls]');
if(guide){
 const query=guide.querySelector('[data-guide-query]'),category=guide.querySelector('[data-guide-category]'),reset=guide.querySelector('[data-guide-reset]'),status=guide.querySelector('[data-guide-status]');
 const cards=[...document.querySelectorAll('[data-guide-card]')];
 if(query&&category&&reset&&status&&cards.length){
  const render=()=>{let count=0;for(const card of cards){const show=matches({text:card.textContent,categories:card.dataset.categories,keywords:card.dataset.keywords},query.value,category.value);card.hidden=!show;if(show)count++;}setText(status,count+' of '+cards.length+' guides shown.'+(count?'':' Try a different keyword or reset filters.'));};
  query.addEventListener('input',render);category.addEventListener('change',render);reset.addEventListener('click',()=>{query.value='';category.value='all';render();query.focus();});render();guide.hidden=false;
 }
}
const gallery=document.querySelector('[data-gallery-controls]');
if(gallery){
 const category=gallery.querySelector('[data-gallery-category]'),jump=gallery.querySelector('[data-gallery-jump]'),go=gallery.querySelector('[data-gallery-go]'),reset=gallery.querySelector('[data-gallery-reset]'),status=gallery.querySelector('[data-gallery-status]'),layout=gallery.querySelector('[data-gallery-layout]'),rail=document.querySelector('[data-gallery-rail]');
 const cards=[...document.querySelectorAll('[data-gallery-card]')];
 if(category&&jump&&go&&reset&&status&&cards.length){
  function render(){const previous=jump.value,shown=[];for(const card of cards){const show=matches({text:'',categories:card.dataset.categories},'',category.value);card.hidden=!show;if(show)shown.push(card);}jump.replaceChildren(...shown.map(card=>{const option=document.createElement('option');option.value=card.id;option.textContent=card.id.slice(5)+'. '+(card.querySelector('figcaption strong')?.textContent||'Screenshot');return option;}));jump.value=shown.some(card=>card.id===previous)?previous:(shown[0]?.id||'');go.disabled=!shown.length;setText(status,shown.length+' of '+cards.length+' screenshots shown. The full-size viewer still includes all ten.');}
  function reveal(card,focus){if(!card)return;if(card.hidden){category.value='all';render();}jump.value=card.id;card.scrollIntoView({block:'nearest',inline:'center',behavior:'auto'});if(focus)card.querySelector('.screenshot-link')?.focus({preventScroll:true});}
  function onHash(){const id=window.location.hash.slice(1),card=cards.find(c=>c.id===id);if(card){reveal(card,false);}}
  category.addEventListener('change',render);reset.addEventListener('click',()=>{category.value='all';render();category.focus();});go.addEventListener('click',()=>reveal(cards.find(c=>c.id===jump.value),true));window.addEventListener('hashchange',onHash);
  if(layout&&rail){const setLayout=()=>{rail.dataset.layout=layout.value==='grid'?'grid':'rail';rail.scrollLeft=0;};layout.addEventListener('change',setLayout);setLayout();}
  render();gallery.hidden=false;onHash();
 }
}
const faq=document.querySelector('[data-faq-controls]');
if(faq){
 const query=faq.querySelector('[data-faq-query]'),reset=faq.querySelector('[data-faq-reset]'),status=faq.querySelector('[data-faq-status]'),cards=[...document.querySelectorAll('.native-faq-grid details')];
 if(query&&reset&&status&&cards.length){
  const render=()=>{let count=0;for(const card of cards){const show=matches({text:card.textContent},query.value);card.hidden=!show;if(show)count++;}setText(status,count+' of '+cards.length+' questions shown.'+(count?' Open a question to read its answer.':' Try another keyword or reset.'));};
  query.addEventListener('input',render);reset.addEventListener('click',()=>{query.value='';render();query.focus();});render();faq.hidden=false;
 }
}
