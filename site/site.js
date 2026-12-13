const menu=document.querySelector('#access details')
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}
})
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
menu.addEventListener('focusout',e=>{requestAnimationFrame(()=>{if(!menu.contains(document.activeElement))menu.open=false})})
function enhance(){
 if(location.pathname==="/contact")matchProfileIcons()
 const main=document.querySelector('#main')
 if(main.querySelector('.first'))return
 const tunnel=main.querySelector('[data-framer-name="Mission Tunnel"]')
 if(tunnel)for(const a of tunnel.querySelectorAll('a'))a.tabIndex=-1
 const frame=main.querySelector('iframe')
 if(frame&&!frame.title){
  const title=document.title.split('|').pop().trim()
  frame.title=location.pathname==='/'?'AI News':title+' project gallery'
  if(location.pathname!=='/'&&!main.querySelector('h1')){
   const h=document.createElement('h1')
   h.className='sr-title'; h.textContent=title
   main.prepend(h)
  }
 }
}
new MutationObserver(enhance).observe(document.querySelector('#main'),{childList:true,subtree:true})
enhance()


function matchProfileIcons(){
 for(const label of ['GitHub','YouTube']){
  const source=document.querySelector('footer a[data-profile="'+label+'"] svg')
  if(!source)continue
  for(const a of document.querySelectorAll('a.framer-jzh26a')){
   if(a.href!==source.closest('a').href)continue
   const target=a.querySelector('svg')
   if(!target||target.hasAttribute('data-matched'))continue
   const icon=source.cloneNode(true)
   icon.setAttribute('class',target.getAttribute('class')||'')
   icon.setAttribute('width','22')
   icon.setAttribute('height','22')
   icon.setAttribute('data-matched','')
   target.replaceWith(icon)
  }
 }
}

