function read306(t){
 const d=t.bell306;
 if(!d||!own(handsetModels,d.device)||!leads227.includes(t.lead)||t.lead<0)return {};
 return {bell306:{device:d.device,owner:text(d.owner,t.owner||'me',32),enabled:d.enabled!==false,tone:int(d.tone,0,0,2),wait:[0,5,9,10,15].includes(d.wait)?d.wait:9,occurrence:int(d.occurrence,0,0,100000),snooze:num(d.snooze,0,0,2400000),ring:num(d.ring,0,0,2400000),name:text(t.name,'Alarm',54)}}
}
const here306=b=>!!b&&b.device===G.modern.phone&&b.owner===p.id;
function clear306(b){b.snooze=b.ring=b.occurrence=0}
function fire306(e,n,at){
 const b=e.bell306;if(!b?.enabled)return '';
 clear306(b);b.name=e.name;b.occurrence=n;
 if(!here306(b)||!ready292())return 'Missed alarm · Phone unavailable';
 b.ring=at;hudTimer=0;return 'Alarm'
}
function valid306(t){
 const b=t.bell306;
 return b?.enabled&&here306(b)&&b.occurrence&&occurs227(t,b.occurrence)&&liveAlert272(t,now(),b.occurrence)
}
function tickLinked306(t,from,to){
 const b=t.bell306;
 if(b.ring&&b.ring+.25<=to)b.ring=0;
 if(b.snooze&&b.snooze<=to){
  const at=b.snooze;b.snooze=0;
  if(at>from&&ready292()&&valid306(t)){b.ring=at;saveTimer=38;hudTimer=0}
 }
}
function ringLinked306(){
 const events=G.diary227?.events;if(!events)return;
 for(const t of events){const a=t.bell306?.ring;if(a&&a<=now()+1e-7&&a+.25>now()&&valid306(t))return t.bell306}
}
function linkedRows306(){
 const list=[];if(!G.diary227?.events.some(t=>here306(t.bell306)))return list;
 const upcoming=new Map(upcoming272().map(v=>[v.t,v]));
 for(const t of G.diary227.events){
  const b=t.bell306;if(!here306(b))continue;
  const live=(b.ring>0&&b.ring+.25>now()||b.snooze>now())&&valid306(t);
  const v=upcoming.get(t);if(!live&&!v)continue;
  const at=live?b.snooze||b.ring:v.at;
  list.push({t,at,date:live?b.occurrence:v.date,row:b,active:!!live});
 }
 return list.sort((a,b)=>a.at-b.at)
}
function nextLinked306(){return linkedRows306().find(v=>v.row.enabled&&v.at>now()+1e-8)||null}
