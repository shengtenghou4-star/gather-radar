export const categories=['book','craft','sport','tech'];
export const formats=['online','venue'];
export const groups=['open','unknown','closed','past'];
const hour=3600000;
export function parseDate(value){
 if(value===null)return null;
 const m=typeof value==='string'&&/^(\d{4})-(\d\d)-(\d\d)T([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d)(?:\.\d{1,3})?)?(Z|[+-](?:0\d|1[0-3]):[0-5]\d|[+-]14:00)$/.exec(value);
 if(!m)throw Error('start');
 const day=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]));
 if(day.toISOString().slice(0,10)!==value.slice(0,10)||!Number.isFinite(Date.parse(value)))throw Error('start');
 return Date.parse(value)
}
export function parseList(text){
 if(typeof text!=='string'||new TextEncoder().encode(text).length>262144)throw Error('size');
 const list=JSON.parse(text);
 if(!Array.isArray(list)||!list.length||list.length>300)throw Error('size');
 return list.map((r,i)=>{
  if(!r||typeof r!=='object'||Object.keys(r).sort().join()!=='category,format,open,start,title'||
    typeof r.title!=='string'||!r.title.trim()||r.title.length>96||/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(r.title)||
    !categories.includes(r.category)||!formats.includes(r.format)||typeof r.open!=='boolean')throw Error('row '+(i+1));
  return {id:i,title:r.title.trim(),category:r.category,format:r.format,open:r.open,start:parseDate(r.start)}
 })
}
export function rank(events,prefs,now){
 return events.map(e=>{
  const delta=e.start===null?null:e.start-now;
  const group=delta!==null&&delta<=0?'past':!e.open?'closed':delta===null?'unknown':'open';
  const topic=!prefs.topic||prefs.topic===e.category?45:0;
  const format=!prefs.format||prefs.format===e.format?30:0;
  const soon=delta>0?(delta<=24*hour?25:delta<=72*hour?18:delta<=168*hour?10:5):0;
  return {...e,group,parts:[topic,format,soon],score:group==='open'?topic+format+soon:null}
 }).sort((a,b)=>groups.indexOf(a.group)-groups.indexOf(b.group)||b.score-a.score||(a.start??Infinity)-(b.start??Infinity)||a.id-b.id)
}
export function counts(rows){
 return groups.map(k=>rows.filter(r=>r.group===k).length)
}
export function snapshot(rows){
 return {format:'gather-radar/1',counts:Object.fromEntries(groups.map((g,i)=>[g,counts(rows)[i]]))}
}
export function demoList(now){
 const titles=['story','paper','trail','code','poem','paint','yoga','labs'];
 return titles.map((key,i)=>{
  const gap=[6,32,90,14,null,50,-12,200][i];
  return {key,id:i,title:'',category:categories[i%4],format:formats[[0,1,1,0,1,0,0,1][i]],open:i!==5,start:gap===null?null:now+gap*hour}
 })
}
export function template(now){
 return [{title:'Paper garden',category:'craft',format:'venue',open:true,start:new Date(now+hour*72).toISOString()},
 {title:'Reading circle',category:'book',format:'online',open:true,start:null}]
}
