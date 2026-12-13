const category=e.querySelector('select[name="Project type"]');
const budget=e.querySelector('select[name="Budget"]');
const setOptions=(select,labels)=>select.replaceChildren(...labels.map((v,i)=>new Option(v,i?v:'')));
setOptions(category,['Choose a topic','Hiring / Interview','Applied AI, Agents & RAG','Computer Vision','Machine Learning & Deep Learning','General inquiry']);
setOptions(budget,['Not decided','Under €10k','€10–25k','€25–50k','€50k and up']);
category.required=true;budget.required=false;
const updateBudget=()=>{
 const hidden=['','Hiring / Interview','General inquiry'].includes(category.value);
 budget.disabled=hidden;
 budget.closest('label').style.setProperty('display',hidden?'none':'','important');
 if(hidden)budget.selectedIndex=0;
};
category.addEventListener('change',updateBudget);
updateBudget();
const draft=()=>{
 const data=new FormData(e);
 return ['Name','Email','Company','Project type','Budget','Message'].filter(k=>String(data.get(k)||'').trim()).map(k=>(k==='Project type'?'Topic':k)+': '+data.get(k)).join('\n');
};
const tools=document.createElement('div');
tools.className='draft-tools';
tools.innerHTML='<p>Continue opens WhatsApp with your details in the link. Review your message there before sending.</p><button type="button">Copy message</button><span role="status"></span>';
const send=e.querySelector('button[type="submit"]');
let row=send;
while(row.parentElement!==e)row=row.parentElement;
row.before(tools);
tools.querySelector('button').onclick=async()=>{
 if(!e.reportValidity())return;
 const status=tools.querySelector('span');
 const text=draft();
 tools.querySelector('textarea')?.remove();
 try{
  await navigator.clipboard.writeText(text);
  status.textContent='Copied';
 }catch{
  const area=document.createElement('textarea');
  area.readOnly=true;
  area.setAttribute('aria-label','Message to copy');
  area.value=text;
  tools.append(area);
  area.focus();
  area.select();
  status.textContent='Select and copy the text below.';
 }
};
const submit=event=>{
 event.preventDefault();event.stopImmediatePropagation();
 if(!e.reportValidity())return;
 const text=draft();
 window.location.assign('WHATSAPP_URL?text='+encodeURIComponent(text));
};
e.addEventListener('submit',submit,true);
return ()=>{tools.remove();category.removeEventListener('change',updateBudget);e.removeEventListener('submit',submit,true)};
