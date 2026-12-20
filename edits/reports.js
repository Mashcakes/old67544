// A report is an event, not a global wanted-level increment. The dispatch
// queue and individual observations survive time skips and saved games.
const vehicleTag=c=>c?CAR[c.type].n+' · PC '+String((G.seed*71+c.id*19)%100000).padStart(5,'0'):'';
const shortName=a=>a?.f?.name?.split(' ')[0]||'Someone';
const dayStamp=at=>'Day '+(Math.floor(at/24)+1)+' · '+clock(mod(at,24));
function cleanStatements(list){return arr(list).filter(Boolean).slice(0,16).map(s=>({name:text(s.name,'Resident',36),id:text(s.id,'',27),person:!!s.person,vehicle:!!s.vehicle,call:!!s.call,unit:!!s.unit}))}
function localState(v={},g=null){
 if(!v||typeof v!=='object')v={};
 let state={seq:int(v.seq,0),log:[],bolos:[],lastPoint:int(v.lastPoint),trail:null,streetDue:num(v.streetDue,0),custody:{},reported:int(v.reported)};
 if(!g)return state;
 const safeId=id=>own(g.people,id)?id:'',safePlace=id=>own(L,id)?id:'',pos=a=>({x:num(a.x,SPAWN.x,WORLD_MIN,445),z:num(a.z,SPAWN.z,WORLD_MIN,445)});
 for(let [id,until] of Object.entries(v.custody||{}))if(/^\d{1,3}$/.test(id))state.custody[id]=num(until);
 for(let e of arr(v.log).filter(Boolean).slice(-84)){
  let q=pos(e);state.log.push({...q,id:int(e.id),at:num(e.at),area:district(q.x,q.z),place:safePlace(e.place),kind:text(e.kind,'Incident',66),status:text(e.status,'Under review',130),player:safeId(e.player),level:int(e.level,0,0,5),charge:int(e.charge,0,0,10000),citation:!!e.citation,carId:int(e.carId),vehicle:text(e.vehicle,'',50),pending:!!e.pending,due:num(e.due),reported:!!e.reported,statements:cleanStatements(e.statements),local:e.local===true,outcome:num(e.outcome),suspect:int(e.suspect,-1,-1,999),witnessed:!!e.witnessed,known:!!e.known})
 }
 for(let b of arr(v.bolos).filter(Boolean).slice(-20))state.bolos.push({...pos(b),id:int(b.id),kind:text(b.kind,'Reported offense',58),person:safeId(b.person),level:int(b.level,1,1,5),carId:int(b.carId),vehicle:text(b.vehicle,'',50),until:num(b.until),at:num(b.at),area:text(b.area,'Palmera',40)});
 let time=(g.day-1)*24+g.h;
 if(!v.bolos&&g.warrant.level){let w=g.warrant,m=w.carDesc?.match(/#(\d+)/);state.bolos.push({...pos(g.people[g.active]),id:++state.seq,at:time,kind:w.kinds[0]||'Open case',level:w.level,area:'Palmera',person:w.identified?g.active:'',carId:int(m?.[1]),vehicle:w.carDesc,until:time+w.level*24})}
 if(g.heat){let t=v.trail||{},a=g.people[g.active];state.trail={...pos(v.trail?t:L[a.lot]||a),lot:safePlace(t.lot),when:time-num(t.lost),id:int(t.id),person:safeId(t.person)||(!v.trail?g.active:''),carId:int(t.carId),lost:num(t.lost)}}
 return state
}
function findLocation(q){let best=null,d=Infinity;for(let l of places){let t=dist(q,l);if(t<d){d=t;best=l}}return best?.id||'office'}
function logDispatch(kind,q,extra={}){
 const l=G.local;let e={id:++l.seq,kind,x:q.x,z:q.z,at:now(),place:findLocation(q),area:district(q.x,q.z),status:'Not reported',reported:false,...extra};
 l.log.push(e);if(l.log.length>84)l.log.shift();return e
}
function sceneLot(a){return a.lot||''}
function aware(a,q,lot,range){
 if(!a||a.down||a.dead||a.ward||a.gone||a.ride||sceneLot(a)!==lot||abs(a.x-q.x)>range||abs(a.z-q.z)>range||dist(a,q)>range)return false;
 if(!lot)return clearLine(a,q,.12);
 // Tall dividers obstruct indoor visibility. Desks and low seating do not.
 for(let f of roomFurniture(lot))if(['wall','divider','shelf','fridge','shower'].includes(f.k)){
  let o=furnPos(f),[w,h]=furnSize(f),vx=q.x-a.x,vz=q.z-a.z,t=cl(((o.x-a.x)*vx+(o.z-a.z)*vz)/(vx*vx+vz*vz||1),0,1);
  if(abs(o.x-a.x-t*vx)<w*TILE*.45&&abs(o.z-a.z-t*vz)<h*TILE*.45)return false
 }return true
}
function combineWitnesses(...groups){let out=[];for(let a of groups.flat())if(a&&!out.some(q=>q.id===a.id&&q.name===a.name))out.push(a);return out.slice(0,16)}
function reactWitness(a,call,level,mine,q){
 if(!a||a.down||a.dead)return;
 let fear=level>=2||a.f.personality[2]<4;
 a.reactUntil=worldTime+(call?4.4:3.2);a.react=call?'call':fear?'hands':'talk';a.shout=call?'Calling it in':fear?'Is everyone OK?':'What happened?';
 if(!a.seated){a.a=angle(a,q);a.pause=a.reactUntil;a.motion=0}
 if(fear&&!a.lot)a.flee=worldTime+(call?8:7);
 if(a.id&&G.people[a.id]===a){let r=relation(a.id);stress(level*4,a);moodlet('worried',mine?'I saw '+p.f.name+' get into trouble.':'I witnessed an incident in '+district((L[a.lot]||a).x,(L[a.lot]||a).z)+'.',3+level,34+level*8,a,true);
  if(mine){r.trust=cl(r.trust-2*level,-100,100);r.respect=cl(r.respect-level*3,0,100);r.tension=cl(r.tension+4*level,0,100);r.saw=now();r.reported=call}
 }
}
function observeCrime(q,level,opt={}){
 const lot=opt.lot??sceneLot(q),mine=!opt.npc,carRef=opt.vehicle||null,notes=[];
 function add(a,role='',vehicle=null,direct=false){
  if(!a||a===p||a===opt.npc||a.dead||a.down||a.gone||a.ward||a.ride||carRef&&vehicle===carRef&&!direct)return;
  const off=role==='officer'||!!a.unit||vehicle?.type===8,near=dist(a,q),driver=!!vehicle,known=a.id&&G.people[a.id]===a;
  if(!direct&&!aware(a,q,lot,off?30:lot?13:17+level*2))return;
  let id=driver?'driver'+vehicle.id:a.unit?'unit'+a.unit:known?a.id:'ped'+(a.wid??a.f.name),f=driver?driverOf(vehicle):a.f;
  if(!f||notes.some(w=>w.id===id))return;
  const r=known?relation(a.id):null,staff=a.role==='Staff'||known&&a.where===DEF[a.id]?.work&&!DEF[a.id]?.student;
  let ident=!!(direct||r?.met&&near<13||near<(carRef?4.4:9.6)||(off&&near<15)||lot&&near<11);
  let call=!!(off||direct||staff||Math.random()<cl(.31+level*.126+(f.personality[4]-5)*.048+(f.personality[1]-5)*.025-(mine&&r?.trust>54?.25:0),.14,.95));
  notes.push({id,name:f.name,unit:off,call,person:ident,vehicle:!!carRef});
  if(!driver&&!off)reactWitness(a,call,level,mine,q);else if(vehicle&&call&&vehicle.ai&&!off)vehicle.stopFor=worldTime+2;
 }
 if(opt.driver)add(opt.driver,'',opt.driver,true);
 if(opt.victim&&!opt.victim.down&&sceneLot(opt.victim)===lot)add(opt.victim,'',null,true);
 for(let a of G.officers)add(a,'officer');
 if(!lot){for(let fleet of [police,G.cars])for(let c of fleet)if(!c.removed&&occupiedCar(c)&&c!==carRef&&c!==opt.driver&&c!==car())add(c,'',c)}
 for(let a of people())add(a);
 for(let a of lot?guests:walkers)add(a);
 return notes.slice(0,16)
}
function queueReport(e){
 let witness=e.statements.find(s=>s.unit)||e.statements.find(s=>s.call);if(!witness)return false;
 e.due=now()+(witness.unit?0:rnd(.046,.083));e.pending=true;e.status='Report pending';
 if(e.player&&!witness.unit)toast(witness.name+' is reporting the incident.','var(--gold)');
 if(witness.unit)dispatchReport(e);return true
}
function changeHeat(n,reason='Public disturbance',opt={}){
 if(!n)return;
 const c=opt.vehicle||car(),at=opt.at||outside(),q=p.lot?p:at;
 let statements=opt.statements??observeCrime(q,n,{...opt,vehicle:c});
 if(opt.self)statements=[{id:'self',name:p.f.name,call:true,person:true,unit:false,vehicle:!!c}];
 let e=logDispatch(reason,at,{player:p.id,level:cl(n,1,5),statements,charge:opt.charge||0,citation:!!opt.citation,vehicle:vehicleTag(c),carId:c?.id||0,place:opt.place||p.lot||findLocation(at)});
 stress(n*3);if(!queueReport(e))recordCase('Incident',reason,statements.length?'Witnesses did not report it':'No eyewitness report');return e
}
function dispatchReport(e){
 if(e.reported||!e.pending)return;e.pending=false;
 const calls=e.statements.filter(s=>s.call);if(!calls.length)return;
 e.reported=true;e.known=calls.some(s=>s.person);
 if(!e.player){respondLocal(e);return}
 let carId=calls.some(s=>s.vehicle)?e.carId:0,person=e.known?e.player:'',linked=!!person||!!carId;
 e.status=linked?person?carId?'Person and vehicle identified':'Person identified':'Vehicle only':'No confirmed identity';
 recordCase('Report',e.kind,e.status+' · '+calls.length+' statement'+(calls.length>1?'s':''));
 if(!linked){toast('A report was filed. Identity unconfirmed.');return}
 if(e.charge)trafficFine(e.charge,e.kind+' · '+(L[e.place]?.n||e.area));
 if(e.citation){e.status+=' · citation';return}
 const b={id:e.id,kind:e.kind,level:e.level,person,carId,vehicle:carId?e.vehicle:'',until:now()+24*(e.level+(person?1:0)),area:e.area,at:now(),x:e.x,z:e.z};
 G.local.bolos.push(b);if(G.local.bolos.length>20)G.local.bolos.shift();refreshBulletins();
 G.dayCrime=true;G.stat.crimes=(G.stat.crimes||0)+1;compliance(-e.level*3);G.rep=cl(G.rep-e.level*4,-100,100);
 msg('Palmera dispatch',e.kind+' · '+e.area+'. '+e.status+'. Bulletin until '+dayStamp(b.until)+'.');
 if(e.player===p.id)openSearch(b,e,false);
}
function processReports(){for(let e of G.local.log)if(e.pending&&now()>=e.due)dispatchReport(e)}
function refreshBulletins(){
 let l=G.local;let before=l.bolos.length;l.bolos=l.bolos.filter(b=>b.until>now()||G.heat&&b.id===l.trail?.id);
 if(before>0&&!l.bolos.length)msg('Palmera City','Your last outstanding bulletin has expired.');
 G.warrant={level:l.bolos.reduce((n,b)=>Math.max(n,b.level),0),kinds:[...new Set(l.bolos.map(b=>b.kind))],identified:l.bolos.some(b=>b.person===p.id),carDesc:l.bolos.filter(b=>b.vehicle).map(b=>b.vehicle).join(', '),since:G.day}
}
function resolveCustody(c){let l=G.local;l.bolos=l.bolos.filter(b=>b.person!==p.id&&(!c||b.carId!==c.id));for(let e of l.log)if(e.player===p.id&&e.pending)e.pending=false;refreshBulletins()}
function openSearch(b,point,repeat){
 if(G.rideJob){if(G.rideJob.state==='riding'){let c=tripCar();closeTrip();if(c)Object.assign(p,freeFoot(sideSpot(c,1)))}else cancelRide()}
 const l=G.local;G.heat=cl(repeat?Math.max(b.level,G.heat):G.heat+b.level,1,5);G.search=17+G.heat*7;
 let lot=p.lot&&dist(outside(),point)<12?p.lot:'';
 l.trail={...coords(point),lot,person:b.person,carId:b.carId,id:b.id,lost:0,when:now()};
 Sound.play('alert');toast((repeat?'Patrol match · ': 'Reported · ')+b.kind+' · '+G.heat+'★','var(--red)');hudTimer=0
}
function lastReported(){let t=G.local.trail;return t?.lot&&L[t.lot]?.entry||t||outside()}
function freshContact(){return !!G.surrender||!!G.local.trail&&G.local.trail.lost<.035}
function linkIdentity(c){let t=G.local.trail;if(!t||!c||t.person||t.carId!==c.id)return;let b=G.local.bolos.find(a=>a.id===t.id);if(!b)return;t.person=b.person=p.id;b.until=Math.max(b.until,now()+24);refreshBulletins();recordCase('Driver identified',p.f.name,vehicleTag(c))}
function updateSearch(){
 let l=G.local,t=l.trail;if(!t){let q=outside();t=l.trail={...coords(q),person:p.id,lot:p.lot,when:now(),lost:0}}
 let related=t.person===p.id||t.carId&&car()?.id===t.carId;
 let seen=G.surrender||related&&(p.lot?(p.lot===t.lot||G.officers.some(o=>aware(o,p,p.lot,14))):police.some(b=>!b.vacant&&aware(b,p,'',42))||G.officers.some(o=>aware(o,p,'',28)));
 if(seen){Object.assign(t,coords(outside()),{lot:p.lot,when:now(),lost:0})}else t.lost=Math.max(0,now()-t.when)
}