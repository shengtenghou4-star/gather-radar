const blank=()=>({events:[],favorites:new Set(),prefs:{topic:'',format:''},tab:'open'});
let personal=blank(),demo={...blank(),events:demoList(Date.now())},current=demo,epoch=0;
const modal=$('#modal');
function options(values,value,any=false){
 return (any?['',...values]:values).map(k=>`<option value="${k}" ${k===value?'selected':''}>${L(k||'any')}</option>`).join('')
}
function badge(k){
 const path={
  book:'M3 5Q8 3 12 6Q16 3 21 5V20Q16 18 12 21Q8 18 3 20ZM12 6V21',
  craft:'M12 2 3 9 12 22 21 9ZM3 9H21M12 2 8 9 12 22 16 9Z',
  sport:'M2 19 10 5 14 12 17 8 23 19ZM7 11 10 13 12 10',
  tech:'M8 6 2 12 8 18M16 6 22 12 16 18M14 3 10 21'
 }[k];
 return `<svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true"><path d="${path}" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.65"/></svg>`
}
function hero(){
 return `<svg viewBox="0 0 290 150" class="mark" aria-hidden="true"><g fill="none" stroke="#eeab68" stroke-width="1.6">${[30,55,80,105].map(x=>`<circle cx="150" cy="80" r="${x}"/>`).join('')}</g><path d="m150 80 93-49a105 105 0 0 1 8 77Z" fill="#f79953" opacity=".45"/><g fill="#303c71"><circle cx="150" cy="80" r="8"/><circle cx="65" cy="30" r="5"/><circle cx="205" cy="133" r="6"/></g><g transform="translate(187 35) rotate(11)"><rect width="52" height="54" rx="11" fill="#263c35"/><path fill="#fef3ce" d="m26 8 5 14 14 4-14 5-5 14-5-14-14-5 14-4Z"/></g><g transform="translate(58 69) rotate(-12)"><rect width="54" height="55" rx="16" fill="#f06949"/><path d="M16 16v25l24-13Z" fill="#fff6e4"/></g></svg>`
}
function render(){
 const {events,prefs,tab,favorites}=current;
 const ranked=rank(events,prefs,Date.now()),nums=counts(ranked);
 const view=ranked.filter(x=>tab==='saved'?favorites.has(x.id):x.group===tab);
 const date=new Intl.DateTimeFormat(lang,{month:'short',day:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit'});
 $main.innerHTML=`<section class="hero"><div><b>${L(current===demo?'demo':'localList')}　/　${events.length}</b><h1>${L('headline')}</h1><p>${L('intro')}</p></div>${hero()}</section>
 <div class="layout"><aside class="card"><div class="switch">${['demo','localList'].map((k,i)=>`<button id="${k}" aria-pressed="${current===(i?personal:demo)}">${L(k)}</button>`).join('')}</div>
 <label>${L('topic')}<select id="topic">${options(categories,prefs.topic,true)}</select></label>
 <label>${L('format')}<select id="format">${options(formats,prefs.format,true)}</select></label>
 <div class="rule"><b>${L('rank')} / 100</b>${['topic','format','soon'].map((k,i)=>`<div class="row"><span>${L(k)}</span><b>${[45,30,25][i]}</b></div>`).join('')}</div>
 ${btn('add','＋ '+L('add'),'primary')}
 <div class="row">${btn('load','↑ '+L('load'))+btn('template',L('template'),'text')}</div><input id="upload" type="file" accept=".json" hidden>
 <p class="muted">${L('safe')}</p><div class="row">${btn('export','↓ '+L('export')+' JSON')+btn('clear',L('clear'),'text')}</div></aside>
 <section class="list"><div class="tabs">${[...groups,'saved'].map((k,i)=>`<button data-tab="${k}" aria-pressed="${tab===k}">${k==='saved'?'★ ':''}${L(k)}　${nums[i]??favorites.size}</button>`).join('')}</div>
 ${view.map(e=>`<article class="card"><div class="emblem ${e.category}">${badge(e.category)}</div>
 <div class="body"><small>${L(e.category)} · ${L(e.format)}</small><h2 dir="auto">${e.key?L(e.key):E(e.title)}</h2>
 <span>${e.start===null?L('unknown'):date.format(e.start)}</span>
 ${e.score===null?`<small>${L(e.group)}</small>`:`<details><summary>${L('rank')}　<b>${e.score}</b> / 100</summary>${e.parts.map((v,i)=>`<div>${L(['topic','format','soon'][i])} +${v}</div>`).join('')}</details>`}</div>
 <div class="icons"><button data-fav="${e.id}" aria-label="${L('saved')}" aria-pressed="${favorites.has(e.id)}">${favorites.has(e.id)?'★':'☆'}</button>
 ${current===personal?`<button data-del="${e.id}" aria-label="${L('del')}">×</button>`:''}</div></article>`).join('')||`<div class="card empty">${L('empty')}</div>`}</section></div>
 <footer>Gather Radar　·　0.9 RC　 /　JSON · 256 KiB</footer>`;
 for(const k of ['topic','format'])$('#'+k).onchange=e=>{prefs[k]=e.target.value;count();render()};
 $('#demo').onclick=()=>{epoch++;current=demo;render()};
 $('#localList').onclick=()=>{epoch++;current=personal;render()};
 all('[data-tab]').forEach(b=>b.onclick=()=>{current.tab=b.dataset.tab;render()});
 all('[data-fav]').forEach(b=>b.onclick=()=>{const id=+b.dataset.fav;if(favorites.has(id))favorites.delete(id);else favorites.add(id);count();render()});
 all('[data-del]').forEach(b=>b.onclick=()=>{const id=+b.dataset.del;current.events=events.filter(x=>x.id!==id);favorites.delete(id);render()});
 $('#template').onclick=()=>download('template.json',JSON.stringify(template(Date.now()),null,2),'application/json');
 $('#export').onclick=()=>download('counts.json',JSON.stringify(snapshot(rank(events,prefs,Date.now())),null,2),'application/json');
 $('#load').onclick=()=>$('#upload').click();$('#upload').onchange=loadFile;
 $('#clear').disabled=current===demo;
 $('#clear').onclick=()=>{if(confirm(L('clear')+'?')){epoch++;current=personal=blank();render()}};
 $('#add').disabled=personal.events.length>=300;
 $('#add').onclick=addEvent
}
async function loadFile(e){
 const file=e.target.files[0],id=++epoch;e.target.value='';if(!file)return;
 try{
  if(file.size>262144)throw Error();
  const rows=parseList(await file.text());if(id!==epoch||modal.open)return;
  if(personal.events.length&&!confirm(L('replace')))return;
  current=personal={...blank(),events:rows,tab:rank(rows,{},Date.now())[0].group};count();render()
 }catch{if(id===epoch)toast(L('error')+' · JSON ≤ 256 KiB')}
}
function addEvent(){
 modal.innerHTML=`<form autocomplete="off"><h2>${L('localList')} · ${L('add')}</h2>
 <label>${L('name')}<input id="name" spellcheck="false" autocomplete="off" maxlength="96" required></label>
 <label>${L('when')}<input type="datetime-local" id="when" min="1000-01-01T00:00" max="9999-12-31T23:59"></label>
 <label>${L('topic')}<select id="kind">${options(categories)}</select></label>
 <label>${L('format')}<select id="how">${options(formats)}</select></label>
 <label><input id="open" type="checkbox" checked> ${L('open')}</label>
 <div class="row"><button type="button" id="cancel">×</button><button id="confirm" class="primary">${L('save')}</button></div></form>`;
 $('#cancel').onclick=()=>modal.close();
 modal.onclose=()=>modal.replaceChildren();
 $('#name').oninput=e=>e.target.setCustomValidity('');
 $('form').onsubmit=e=>{
  e.preventDefault();
  try{
   const when=$('#when').value;
   const [row]=parseList(JSON.stringify([{title:$('#name').value,category:$('#kind').value,format:$('#how').value,open:$('#open').checked,start:when?new Date(when).toISOString():null}]));
   row.id=Math.max(-1,...personal.events.map(x=>x.id))+1;
   personal.events.push(row);current=personal;current.tab=rank([row],{},Date.now())[0].group;
   modal.close();count();render()
  }catch{$('#name').setCustomValidity(L('error'));$('#name').reportValidity()}
 };
 modal.showModal()
}
window.addEventListener('pagehide',()=>{
 epoch++;personal=blank();current=demo={...blank(),events:demoList(Date.now())};
 modal.close();modal.replaceChildren();$main.replaceChildren()
});
window.addEventListener('pageshow',e=>{if(e.persisted)render()});
// Keep date groups current without collapsing open score explanations.
let lastMinute=Date.now();
function refreshClock(){
 const now=Date.now();
 if(modal.open||document.hidden)return;
 const state=time=>rank(current.events,current.prefs,time).map(r=>[r.id,r.group,r.score]);
 const changed=JSON.stringify(state(now))!==JSON.stringify(state(lastMinute));
 lastMinute=now;
 if(changed){
  const expanded=all('article').filter(el=>el.querySelector('details[open]')).map(el=>el.querySelector('[data-fav]').dataset.fav);
  render();
  for(const el of all('article'))if(expanded.includes(el.querySelector('[data-fav]').dataset.fav)&&el.querySelector('details'))el.querySelector('details').open=true
 }
}
setInterval(refreshClock,30000);
document.addEventListener('visibilitychange',refreshClock);
