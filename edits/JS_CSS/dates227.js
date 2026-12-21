// City dates are an interpretation of the existing integer day, not a
// second clock. June 1 is a Monday; the solstice is three weeks later.
const zero227=Date.UTC(2026,5,1),months227=['January','February','March','April','May','June','July','August','September','October','November','December'];
function date227(n){return new Date(zero227+(Math.max(1,Math.floor(+n||1))-1)*86400000)}
const ordinal227=(y,m,d)=>1+(Date.UTC(y,m,d)-zero227)/86400000;
const iso227=n=>date227(n).toISOString().slice(0,10);
function parse227(value){
 if(!/^\d{4}-\d\d-\d\d$/.test(value))return 0;
 const [y,m,d]=value.split('-').map(Number),n=ordinal227(y,m-1,d);
 return n>0&&n<=100000&&iso227(n)===value?n:0
}
function short227(n,year=false){
 const d=date227(n);return months227[d.getUTCMonth()].slice(0,3)+' '+d.getUTCDate()+(year?', '+d.getUTCFullYear():'')
}
function long227(n){const d=date227(n);return days[mod(n-1,7)]+', '+months227[d.getUTCMonth()]+' '+d.getUTCDate()+', '+d.getUTCFullYear()}
function shift227(n,add){
 const d=date227(n),y=d.getUTCFullYear(),m=d.getUTCMonth()+add;
 return Math.min(ordinal227(y,m,d.getUTCDate()),ordinal227(y,m+1,0))
}
function nextBirthday227(a=p,day=G.day){
 const last=day-int(a.bio.ageDays,0,0,365);
 if(!G.diary227?.annual)return last+28;
 return shift227(Math.max(1,last),12)+Math.min(0,last-1)
}
const repeat227=['Never','Daily','Weekdays','Weekly','Monthly','Yearly'],leads227=[-1,0,10,30,60,1440];
function readDiary227(x){
 const events=[],ids=new Set();let serial=int(x?.serial,0,0,1e7);
 for(const t of arr(x?.events).slice(-96)){
  const id=int(t?.id,0,0,1e7),name=text(t?.name,'',54);if(!name||!id||ids.has(id))continue;
  const day=int(t.day,1,1,100000);ids.add(id);serial=Math.max(serial,id);
  events.push({id,name,day,minute:int(t.minute,540,0,1439),span:int(t.span,30,1,240),repeat:int(t.repeat,0,0,5),lead:leads227.includes(t.lead)?t.lead:0,
   place232:typeof t.place232==='string'&&own(L,t.place232)?t.place232:'',memo:text(t.memo,'',240),owner:text(t.owner,'me',32),sent:int(t.sent,0,0,100000),end:int(t.end,0,0,100000),omit:arr(t.omit).slice(-96).map(d=>int(d)),clip:int(t.clip)})
 }
 return {events,serial,sunday:!!x?.sunday,week:!!x?.week,annual:!!x?.annual}
}
function occurs227(t,n){
 if(n<t.day||t.end&&n>t.end||t.omit.includes(n))return false;
 if(!t.repeat)return t.day===n;
 if(t.repeat===1)return true;
 if(t.repeat===2)return mod(n-1,7)<5;
 if(t.repeat===3)return mod(n-t.day,7)===0;
 const a=date227(t.day),b=date227(n),diff=(b.getUTCFullYear()-a.getUTCFullYear())*12+b.getUTCMonth()-a.getUTCMonth();
 return (t.repeat===4||diff%12===0)&&shift227(t.day,diff)===n
}
// Remember the occurrence, not just the series. A lead of one day can
// deliver a December notification for a January appointment.
function notice227(t,n,at){
 const phone=handUnit().data,stamp=phone.clock170?clock:usClock44;
 const label=t.name+' · '+short227(n)+', '+stamp(t.minute/60);
 t.sent=n;msg('Calendar',label+(t.memo?' — '+t.memo.slice(0,90):''));saveTimer=37;
 const meta232={name:t.name,memo:t.memo.slice(0,90),minute:t.minute,span:t.span,place:place232(t.place232)?.n||''};
 Object.assign(G.messages.at(-1),{day:forDay(at),hour:mod(at,24),date227:n,entry227:t.id,meta232});
 if(phone.charge>=1&&!phone.focus&&!p.ward&&!isBroadcast43()&&!liveMatch())toast(label,'#84dabe')
}
function noticeLink227(v){
 if(!v.entry227||v.from!=='Calendar')return '';
 const {day,t}=currentNotice232(v);
 return btn((t?'View event':'Calendar')+' · '+short227(day),()=>t?show('entry227',{id:t.id,day}):show('calendar',{day}),'small notice227',false,'calendar')
}
function alerts227(dt){
 const rows=G.diary227?.events;if(!rows?.length||dt<=0)return;
 const to=now()+1e-8,from=to-dt,pending=[];
 for(const t of rows){
  if(t.lead<0)continue;
  const off=(t.minute-t.lead)/60;
  for(let n=Math.floor((from-off)/24)+2;n<=Math.floor((to-off)/24)+1;n++){
   if(t.sent>=n||!occurs227(t,n))continue;
   pending.push({t,n,at:(n-1)*24+off})
  }
 }
 for(const v of pending.sort((a,b)=>a.at-b.at||a.t.id-b.t.id))notice227(v.t,v.n,v.at)
}
