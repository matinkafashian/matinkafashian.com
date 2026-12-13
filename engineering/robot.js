const viewer=document.querySelector('spline-viewer');
const observer=new parent.IntersectionObserver(entries=>{
 if(!entries.some(entry=>entry.isIntersecting))return;
 observer.disconnect();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 viewer.setAttribute('loading','eager');
 const module=document.createElement('script');
 module.type='module';
 module.src='https://cdn.spline.design/@splinetool/viewer@2.0.225/build/spline-viewer.js';
 module.onload=()=>{
  const timer=setInterval(()=>{
   const app=viewer._spline,bot=app?.findObjectByName('Bot');
   if(!bot)return;
   clearInterval(timer);
   bot.scale.x=bot.scale.y=bot.scale.z=.52;
   bot.position.y=167;
   const top=app.findObjectByName('Top part');
   if(top)addEventListener('pointermove',e=>top.rotation.y=(2*e.clientX/innerWidth-1)*.18);
   requestAnimationFrame(()=>requestAnimationFrame(()=>viewer.parentElement.classList.add('ready')));
  },200);
  setTimeout(()=>clearInterval(timer),30000);
 };
 document.head.append(module);
},{rootMargin:matchMedia('(max-width: 767px)').matches
  ? Math.round(parent.innerHeight*3.8)+'px 0px' : '1800px 0px'});
observer.observe(window.frameElement || viewer);
