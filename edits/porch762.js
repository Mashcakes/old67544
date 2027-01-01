const private762=l=>!!l?.lane748&&l.private&&l.template==='residence'&&!mine606(l)&&schedules250();
const localSlot762=a=>mod(a.wid-750,5);
function localHours762(a,v,aim,off){
 const home=L[v.home],i=localSlot762(a),h=G.h;
 if(!home?.lane748||mine606(home)||aim==='home')return false;
 // The neighbors working right on the block take the short walk back for
 // breakfast or after work, instead of making the same cross-valley trip.
 if(i===1&&h>=7&&h<v.start-.49&&L[v.work]?.lane748===home.lane748)return true;
 if(aim==='study'||aim==='work')return false;
 if(i===0&&h>=v.end&&h<19.6)return true;
 if(off&&i<2&&h>=10&&h<15.5)return true;
 return aim==='leisure'&&!v.r.life743?.child&&mod(v.roll+G.day,3)===1
}
function tenants762(l){
 if(!private762(l))return [];
 const here=walkers.filter(a=>a.local250?.home===l.id&&!a.dead);
 for(const d of G.intros)if(d.home===l.id&&!G.house.includes(d.id)&&G.people[d.id]&&!G.people[d.id].dead)here.push(G.people[d.id]);
 return here
}
function present762(a,l){
 if(!a||a.dead||a.down||a.inCare||a.inCustody||a.ride||a.ward||detained(a)||isSceneActor(a)||a.release>now())return false;
 if(a.lot)return a.lot===l.id;
 return a.local250?a.atRest&&a.local250.at===l.id:!a.gone&&a.where===l.id&&!journeys65.has(a)
}
function plate762(l){
 if(!private762(l))return '';
 const people=tenants762(l);if(!people.length)return '';
 const near=p.lot===l.id||!p.lot&&dist(l.entry,p)<9;
 const name=people.map(a=>near?a.f.name:a.f.name.split(' ').at(-1)).join(' & ');
 return `<div class="box"><div class="between"><strong>${esc(name)}</strong>${tag('No. '+l.unit748)}</div><small>${near&&people.some(a=>a.local250?.yard762)?'Outside by the front walk':near&&p.lot!==l.id?'Visitors · knock between 8 AM and 8 PM':'Resident'+(people.length===1?'':'s')}</small></div>`
}
function indoors762(l){
 for(const a of tenants762(l)){
  if(!a.local250||!present762(a,l)||guests.includes(a))continue;
  const v=a.local250;
  if(v.yard762&&G.access?.forced)continue;
  if(!a.lot)v.threshold=footState(a);
  delete v.yard762;delete v.greeting762;v.aim='home';v.visits=0;v.focus=null;v.atObject323=null;
  const t=a.lot?coords(a):guestPosition('Resident',(a.wid%3-1)*1.35,-.82,l.id);
  Object.assign(a,t,{a:angle(t,p),role:'Resident',lot:l.id,gone:false,path:null,target:null,rest:5,moving:0,motion:0,react:G.access?.invited?'wave':'',reactUntil:worldTime+1.61});
  guests.push(a);markArrival(a)
 }
}
function knock762(l){
 if(p.lot||p.ride||G.heat||distanceToLot(p,l)>9)return toast('Walk up to the door first.');
 const key='knock'+l.id;if(G.cool[key]>now())return toast('Give them a little time.');
 const residents=tenants762(l),host=residents.find(a=>present762(a,l)&&!callerBusy(a));
 const hello=a=>show('ambient',{i:walkers.indexOf(a)});
 if(host?.local250?.yard762){if(dist(host,p)<7)return hello(host);return toast(shortName(host)+' is out by the walk.')}
 G.cool[key]=now()+4;advance(.045);
 if(!host||!present762(host,l)||G.h<8||G.h>=20){toast('No answer.');redraw(true);return}
 const known=knownActor(host),familiar=known?relation(host.id).trust>13:!!echo250(host)?.count;
 const chance=cl(.17+(G.rep||0)*.004+p.skills.social*.02+(familiar?.33:0),.04,.81);
 if(!host.noContact&&Math.random()<chance){
  enterLot(l.id,false,true);if(p.lot===l.id)toast(shortName(host)+' invited you inside.','var(--green)');return
 }
 if(!known&&!host.noContact&&G.weather!=='Rain'&&host.local250.r.fatigue<73){
  host.local250.greeting762=worldTime+8;patio762(host,host.local250,0);
  if(!host.gone&&dist(p,host)<7)return hello(host)
 }
 toast('“Sorry, now isn’t a good time.”');redraw(true)
}
function outdoors762(a,v,l){
 if(!l?.lane748||mine606(l)||G.weather==='Rain'||v.r.well<45||v.r.fatigue>78||a.release>now()||v.r.life743?.held)return false;
 if(v.greeting762>worldTime)return true;
 const i=localSlot762(a),h=G.h;
 if(!l.private){
  if(v.at===v.work&&v.aim==='work')return i<2&&(i===0?h>11.37&&h<13.24:h>=13.24&&h<14.67);
  return ['leisure','lunch','errand','breakfast'].includes(v.aim)&&mod(h+.23*(v.roll%11),2.8)<1.31
 }
 if(v.at!==v.home||h<7.4||h>20.65)return false;
 if(i===1&&h<v.start||i===0&&h>=v.end&&h<19.9)return true;
 if(i<2&&h>=11.2&&h<14.84&&!workday250(v,G.day))return true;
 return mod(h+v.roll%19*.12+G.day*.43,2.95)<1.16
}
function places762(a,l){
 const v=l.v,x=l.entry.x,z=l.entry.z,S=v*(l.unit748%2?1:-1),side=lanes748[l.lane748-1].gate.z-v*5.33;
 const spot=(dx,dz,pose,goal)=>({x:x+dx,z:z+v*dz,pose,goal});
 const street={x,z:side+v*2},box=spot(4.14*S,1.88);
 if(!l.private){
  const sign=a.local250?.at===a.local250?.work?1:-1;
  return [spot(1.98*sign,0,'wave',street),spot(3.78*sign,.4,'notes',l.entry),spot(5.61*sign,.36,'reach',spot(5.61*sign,-2)),spot(6.21*sign,.89,'call',street)]
 }
 return [spot(-.54,.41,'sip',street),spot(3.55*S,1.82,'reach',box),{x:x+1.04*S,z:side,pose:'texting',goal:street},{x:x-6.32*S,z:side,pose:'stretch',goal:street},spot(-3.29*S,.58,'reach',spot(-3.28*S,-1))]
}
function patio762(a,v,dt){
 if(a.lot||a.down||a.inCare||a.inCustody||a.ride||a.flee>worldTime||a.pause>worldTime||callerBusy(a)||speakingWith(a)||isSceneActor(a)||a===incoming?.a)return;
 const l=L[v.at];if(!l?.lane748)return;
 let m=v.yard762;
 const near=!p.lot&&dist(p,l)<132;
 // At home is still at home for bills, rest, shifts and conversations.
 // Only run the outdoor animation when that street is in view.
 if(!near){if(m){delete v.yard762;Object.assign(a,coords(l.entry),{gone:true,motion:0,path:null});paths147.delete(a)}return}
 const open=outdoors762(a,v,l)&&(l.private||m||!walkers.some(w=>w!==a&&w.lane748&&w.local250?.yard762&&w.local250.at===v.at&&(w.local250.at===w.local250.work)===(v.at===v.work)));
 if(!open&&!m)return;
 if(!m){
  m=v.yard762={places:places762(a,l),n:(v.roll+G.day)%3,until:0,check:worldTime+10};
  Object.assign(a,freeFoot(l.entry),{gone:false,path:null,reactUntil:0,a:l.v>0?PI:0});markArrival(a)
 }
 const dest=open?m.places[m.n]:l.entry;
 if(dist(a,dest)>.28){
  if(m.until){a.reactUntil=0;m.until=0;m.check=worldTime+12}
  if(dist(p,a)<1.6&&dist(p,dest)<.91&&open){a.motion=0;return}
  walkToward(a,dest,dt,1.03,.17);
  if(open&&worldTime>m.check){m.n=(m.n+1)%m.places.length;m.check=worldTime+12}
  return
 }
 a.motion=0;
 if(!open){delete v.yard762;Object.assign(a,coords(l.entry),{gone:true,path:null,reactUntil:0});paths147.delete(a);return}
 const focus=dist(p,a)<3?p:dest.goal;
 a.a+=ad(a.a,angle(a,focus))*Math.min(1,dt*5);
 if(!m.until){
  m.until=worldTime+3.5+mod(v.roll+m.n*9,7)*.55;
  a.react=dest.pose;a.reactUntil=worldTime+(dest.pose==='reach'?1.8:2.38)
 }
 if(worldTime>=m.until){m.n=(m.n+1)%m.places.length;m.check=worldTime+12;m.until=0}
}
function windows762(){
 if(!p||p.lot||p.x>WORLD_MIN||G.h>=6.5&&G.h<18.5||!schedules250())return;
 for(const b of lanes748){
  if(dist(b.stop,p)>154)continue;
  for(const l of b.sites){
   if(!l.private||!visible(l,13)||!tenants762(l).some(a=>present762(a,l)))continue;
   const {x,z,d}=l.bounds,u=l.unit748%2?-1:1;
   if((G.h>22.7||G.h<5.7)&&l.unit748%4)continue;
   tr(x,z,l.v<0?PI:0);
   const w=b.i===1?.643:.965;
   for(const i of [-1,1]){
    const a=u*2.89+i*.056,c=u*2.89+i*w,z=d/2+.233;
    quad(pt(a,1.308,z),pt(c,1.308,z),pt(c,2.49,z),pt(a,2.49,z),i<0?'#efa762':'#ffc682',.97,.75)
   }
   tr()
  }
 }
}
// Follow the outside of the white edge line on the shop side. Where the
// road flares at a city crossing, ease onto the sidewalk before the grid.
function shoulder762(i,j){
 const out=[],step=i<=j?1:-1;
 for(let n=i;;n+=step){
  const q=spine553[n],t=easeBody((road(EDGE)-q.x-7)/13);
  out.push(off553(q,-mix(8.93,4.94,t)));
  if(n===j)return out
 }
}
function walkPark762(a,b){
 const from=at748(a),to=at748(b);
 const curb=(q,l)=>{const z=l.gate.z+(q.z<l.gate.z?-5.31:5.31);return [{x:q.x,z},{x:l.gate.x+8.94,z}]};
 if(from&&from===to){
  const A=curb(a,from)[0],B=curb(b,to)[0],out=[];
  if(dist(a,A)>.3)out.push(A);
  if(abs(A.x-B.x)>.5)out.push({x:B.x,z:A.z});
  if(abs(A.z-B.z)>.5)out.push(B);
  return [...out,coords(b)]
 }
 const last=spine553.length-1;
 const index=(q,l,o)=>l?spine553.indexOf(l.gate):valley553(q)?closest553(q):o.i===2?last:0;
 const i=index(a,from,to),j=index(b,to,from);
 const join=k=>({x:road(EDGE)+9.6,z:spine553[k].z+(k===0?9.6:-9.6)});
 const start=from?curb(a,from):valley553(a)?[]:[...sidewalkRoute65(a,join(i)),join(i)];
 const end=to?[...curb(b,to).reverse(),coords(b)]:valley553(b)?[coords(b)]:[join(j),...sidewalkRoute65(join(j),b)];
 return [...start,...shoulder762(i,j),...end]
}
function neighborhood762(o,a,t){
 const l=L[a?.local250?.home||t.home];if(!l?.lane748)return '';
 const v=a?.local250,at=L[v?.at||a?.where];
 const where=v?.yard762?at===l?'On the front walk':'Outside '+at.n:at===l?'Home':at?.n||'In transit';
 return timeFact('Neighborhood',esc(lanes748[l.lane748-1].n))+timeFact('Now',esc(where))+
  action371(jump685(o,'teleport753','Locate home',()=>{o.atlas753={to:point753(l),off:{x:l.x-MAP_CENTER,z:l.z-MAP_CENTER},zoom:9,bring:false}}))
}
