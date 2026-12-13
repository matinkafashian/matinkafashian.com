async function update(){
 if(Date.now()-(edition.checked||0)<21600000)return;
 const feeds=await Promise.allSettled([1,2,3,0].map(async n=>{
  if(n===0){
   const since=Math.floor(Date.now()/3600000)*3600-172800;
   const res=await fetch('https://hn.algolia.com/api/v1/search?tags=story&query=AI&hitsPerPage=100&numericFilters=created_at_i%3E'+since,{signal:AbortSignal.timeout(6000)});
   if(!res.ok)throw Error('Search unavailable');
   return (await res.json()).hits.filter(x=>x.title&&URL.canParse(x.url)).map(x=>({
    id:Number(x.objectID),time:x.created_at_i,title:x.title,url:x.url,domain:new URL(x.url).hostname.replace(/^www[.]/,''),points:x.points
   }));
  }
  const response=await fetch('https://api.hnpwa.com/v0/news/'+n+'.json',{signal:AbortSignal.timeout(9000)});
  if(!response.ok)throw Error('Feed unavailable');
  return response.json();
 }));
 const stories=feeds.flatMap(f=>f.status==='fulfilled'&&Array.isArray(f.value)?f.value:[]);
 const hosts=new Set(),items=[];
 let at=0;
 for(const story of stories.sort((a,b)=>b.points-a.points)){
  const ts=story.time*1000;
  if(!Number.isFinite(ts)||ts>Date.now()||Date.now()-ts>2*86400000)continue;
  if(!/\\b(ai|llms?|openai|anthropic|claude|gemini|gpt|agentic|machine learning|deep learning|computer vision|artificial intelligence)\\b/i.test(story.title))continue;
  if(!Number.isSafeInteger(story.id)||!story.domain||hosts.has(story.domain))continue;
  const trusted=['reuters.com','anthropic.com','openai.com','blog.google','deepmind.google','stanford.edu','mit.edu','noemamag.com','theverge.com','techcrunch.com','arstechnica.com','apnews.com','wired.com','ft.com','technologyreview.com','bloomberg.com','bbc.com','cnbc.com','engadget.com','404media.co','theguardian.com','nvidia.com','mistral.ai','huggingface.co','github.blog','journals.sagepub.com'];
  let link;
  try{link=new URL(story.url)}catch{continue}
  if(link.protocol!=='https:'||!trusted.some(host=>link.hostname===host||link.hostname.endsWith('.'+host)))continue;
  hosts.add(story.domain);
  items.push([story.title,link.href]);
  at=Math.max(at,ts);
  if(items.length===3)break;
 }
 if(items.length===3&&at>=edition.at){
  edition={at,items,checked:Date.now()};
  draw();
  try{localStorage.haloEdition=JSON.stringify(edition)}catch{}
 }
}
update();setInterval(update,3600000)
