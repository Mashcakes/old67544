function campusSchedule(d){
 let w=schedule(d);
 if(d.student||d.id==='sam'){
  if(!schoolDay()&&G.flags.lifeSimSchedules)w=G.h>10&&G.h<20?d.hang:d.home;
  if(G.flags.lifeSimSchedules&&G.h>=11.32&&G.h<12.64&&schoolDay()&&d.student)w=d.i%2?'cafe':'library';
 }
 if(G.flags.socialEvents&&G.event&&!G.event.done&&G.h>17&&G.h<21&&d.i%6===G.day%6&&w!==d.work)w=G.event.id;
 return w
}
function placeResident(a,d,w,inside){
 a.motion=0;a.ph=d.i*.83;a.where=w;a.lot=inside?w:'';a.visit=0;a.a=d.i*.9;a.nextMove=worldTime+1.1+d.i%5;a.target=null;a.path=null;a.seated=false;
 if(inside){
  let q=freeIndoor((d.i%3-1)*3.17,-2+d.i%4,w);
  if(w==='college'){
   let index=d.i-16;
   if(d.student){let desk=roomFurniture(w).filter(f=>f.prop==='lesson')[index];if(desk){let seat=furnPos(desk);q={x:seat.x+(index%2?.428:-.428),z:seat.z+.685};a.seated=true;a.a=0}}
   else if(d.id==='sam'){q=freeIndoor(1.104,-3.112,w);a.a=PI}
  }
  Object.assign(a,q)
 }else Object.assign(a,freeFoot(residentSpot(d,w)));
 a.anchor=coords(a)
}
function syncNPCs(force=false){
 if(!G||!p)return;
 for(let d of residentDefs){
  let a=G.people[d.id];if(!a||a.dead||a.ward||a.down||a.ride||G.house.includes(a.id)||a.visit>now())continue;
  let w=campusSchedule(d),here=w===p.lot&&w!=='home'&&serviceOpen(L[w]);
  if(force||a.where!==w||!!a.lot!==here||a.lot&&a.lot!==w){
   if(!force&&!a.lot&&!p.lot&&dist(a,p)<7&&a.where!==w)continue;
   placeResident(a,d,w,here)
  }
  a.flavor=w===d.work?(d.student?'In class':'Working'):w===d.hang?'Out in town':'Off duty'
 }
}
function residentMotion(dt){
 for(let a of people()){
  if(a===p||a.ride||a.down||a.ward||a.lot!==p.lot||a.seated||dist(a,p)>54)continue;
  let d=dist(a,p);
  if(a.flee>worldTime&&!p.lot){a.target=freeFoot(localPoint({...a,a:angle(p,a)},0,3.65));a.nextMove=worldTime+3}
  if(d<2.45&&!a.flee){a.motion=0;a.a+=ad(a.a,angle(a,p))*dt*6;continue}
  if(!a.nextMove)a.nextMove=worldTime+2;
  if(a.nextMove<worldTime){
   a.nextMove=worldTime+rnd(3,8);let q=a.anchor||a,r=a.lot?1.6:3.65;
   if(a.lot==='home'||a.visit>now())q=a;
   let X=q.x+rnd(-r,r),Z=q.z+rnd(-r,r);
   let target=a.lot?freeIndoor(X,Z,a.lot):freeFoot({x:X,z:Z});
   if(dist(a,target)<12&&footSegment(a,target,a.lot))a.target=target;
   else a.target=null
  }
  if(a.target){if(!walkToward(a,a.target,dt,a.flee>worldTime?4.85:a.lot?1.05:1.36))a.target=null}
  else a.motion=0
 }
}
function residentNeeds(a,dt){
 if(!G.flags.motives)return;
 let b=a.bio,d=DEF[a.id],studying=d?.student&&a.where==='college',atWork=d?.work===a.where&&!studying;
 const asleep=a.where===d?.home&&(G.h>22.5||G.h<6.2),k=asleep?'energy':atWork?'social':'fun';
 for(let [n,def] of Object.entries(NEEDS)){
  let v=def[1]*.62;if(asleep&&n==='energy')v=-12;if(n==='social'&&a.where===d?.hang)v=-5;
  a.need[n]=cl(a.need[n]-v*dt,0,100);
  if(a.need[n]<36&&G.flags.autonomy){a.need[n]=rnd(63,95);if(n==='food'&&a.purse>=8){a.purse-=8;b.nutrition=cl(b.nutrition+6,0,100)}}
 }
 if(G.flags.biology){b.stress=cl(b.stress+dt*(asleep?-4:atWork?1.1:studying?.65:-1.34),4,95);b.alert=readiness(a);if(asleep)b.todaySleep+=dt}
 if(G.flags.autonomy&&d&&a.routine!==G.day&&G.h>=d.end-.55){
  a.routine=G.day;
  if(!d.student)a.purse+=int(rnd(88,184));else if(schoolDay())skill(programs[d.major][0],.24,a);
  if(a.purse>65)a.purse-=52;
  if(G.flags.socialEvents){
   let other=people().find(x=>x!==a&&x!==p&&x.where===a.where&&!x.ward&&!x.down&&!x.ride);
   if(other){let pair=relation(a.id,other.id),good=a.f.likes.some(i=>other.f.likes.includes(i))||a.f.personality[4]+other.f.personality[4]>12;
    let v=good?3:pair.tension>20?-3:Math.random()<.75?1:-1;
    pair.trust=cl(pair.trust+v,-100,100);pair.daily=cl(pair.daily+v,-100,100);pair.met=true;
    moodlet(v>0?'happy':'tense',v>0?'Spent time with '+other.f.name+'.':'Disagreed with '+other.f.name+'.',5,28,a,true)
   }
  }
 }
 if(a.need[k]<23)stress(dt,a);
}
function closePeers(a){return people().filter(b=>b!==a&&b!==p&&G.rels[[a.id,b.id].sort().join(':')]?.met).sort((x,y)=>relation(y.id,a.id).trust-relation(x.id,a.id).trust)}
function localChat(a){
 if(a.bio.stress>64)return 'It’s been a long week. It helps to have someone listen.';
 let d=DEF[a.id],top=closePeers(a)[0],r=relation(a.id);
 if(d?.student&&p.lot==='college'){if(G.uni?.partner===a.id)return 'How’s your part of the project coming along? I can work on it with you at the hall.';return pick([d.line,d.tip,'I’ve got a '+d.major+' deadline. How are you handling your classes?'])}
 if(r.trust>=21&&top&&relation(a.id,top.id).trust>32)return top.f.name.split(' ')[0]+' and I usually catch up at '+L[d.hang].n+'. You should join us sometime.';
 if(d&&a.where===d.work)return pick([d.line,d.tip,'I finish at '+clock(d.end)+'. Let’s talk again later.']);
 return ''
}
function socialRipple(a,k,v){
 if(!G.flags.trustDialogue)return;
 let r=relation(a.id);if(['listen','comfort','gift','hang','date'].includes(k)&&v>0){r.memories++;r.tension=cl(r.tension-5,0,100);stress(-2,a)}
 if(!['gossip','argue','comfort','forgive','teach'].includes(k))return;
 for(let b of closePeers(a).slice(0,2)){
  if(relation(a.id,b.id).trust<25)continue;
  let rr=relation(b.id),amend=k==='argue'?-5:k==='gossip'?-3:2;
  if(rr.trust<=-45&&amend>0)continue;
  rr.trust=cl(rr.trust+amend,-100,100);rr.tension=cl(rr.tension-amend,0,100);
  if(amend<0&&rr.met&&G.cool['social'+b.id]!==G.day){msg(b.f.name,'I heard about your conversation with '+a.f.name+'. That wasn’t fair to them.');G.cool['social'+b.id]=G.day}
 }
}
function networkView(a){
 let peers=closePeers(a),d=DEF[a.id];if(!d||!peers.length)return '';
 return `<div class="box" style="margin-bottom:12px"><h3>Social circle</h3><div class="flex">${peers.slice(0,4).map(b=>{let z=relation(a.id,b.id);return btn(esc(b.f.name.split(' ')[0])+' · '+(z.trust<0?'Rival':z.trust>=35?'Friend':'Acquaintance'),()=>show('contact',{id:b.id}),'small')}).join('')}</div></div>`
}