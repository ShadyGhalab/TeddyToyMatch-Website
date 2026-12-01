// Progressive disclosure for the seven English guide pages. Original links work without JavaScript.
const header=document.querySelector('.explore-header'),menu=document.getElementById('guide-primary-links'),toggle=document.getElementById('guide-menu-toggle');
if(header&&menu&&toggle){
 const media=window.matchMedia('(max-width: 900px)');let open=false;
 function render(){const narrow=media.matches,expanded=narrow&&open;toggle.hidden=!narrow;menu.hidden=narrow&&!expanded;toggle.setAttribute('aria-expanded',String(expanded));toggle.textContent=expanded?'Close guide menu':'Explore guides';}
 function close(restore=false){open=false;render();if(restore&&media.matches)toggle.focus({preventScroll:true});}
 toggle.addEventListener('click',()=>{if(media.matches){open=!open;render();}});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&open&&header.contains(document.activeElement)){event.preventDefault();close(true);}});
 document.addEventListener('click',event=>{if(open&&!header.contains(event.target))close(menu.contains(document.activeElement));});
 const changed=()=>{const focused=document.activeElement,inMenu=menu.contains(focused),onToggle=focused===toggle;close(media.matches&&inMenu);if(!media.matches&&onToggle)menu.querySelector('a[href]')?.focus({preventScroll:true});};
 if(media.addEventListener)media.addEventListener('change',changed);else media.addListener(changed);
 header.classList.add('guide-menu-ready');render();
}
