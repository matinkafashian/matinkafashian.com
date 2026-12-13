const parentWindow=window.parent;
const allowed=new Set(visibleProjects.flatMap(([id])=>['#project-'+id,'#card-'+id]));
function syncGallery(){
 const hash=parentWindow.location.hash;
 navigateGallery(allowed.has(hash)?hash:'');
}
function followGalleryLink(event){
 const link=event.target.closest('a');
 if(!link||!allowed.has(link.hash)||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 const hash=link.hash;
 const history=parentWindow.history;
 if(parentWindow.location.hash!==hash){
  if(!parentWindow.location.hash&&hash.startsWith('#project-'))
   history.replaceState(history.state,'',hash.replace('#project-','#card-'));
  history.pushState(history.state,'',hash);
 }
 showProject(hash);renderedHash=hash;
}
list.addEventListener('click',followGalleryLink);
walk.addEventListener('click',followGalleryLink);
parentWindow.addEventListener('hashchange',syncGallery);
parentWindow.addEventListener('popstate',syncGallery);
window.addEventListener('pagehide',()=>{
 parentWindow.removeEventListener('hashchange',syncGallery);
 parentWindow.removeEventListener('popstate',syncGallery);
});
requestAnimationFrame(syncGallery);
