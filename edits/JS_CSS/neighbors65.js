// One plan per resident per day. The other end of a plan must match before
// either resident gets credit for the visit. A skip uses the same clock.
function planRead65(o){
 return {day:int(o?.day),peer:text(o?.peer,'',32),place:own(L,o?.place)?o.place:'',from:num(o?.from,0,0,24),to:num(o?.to,0,0,24),spent:num(o?.spent,0,0,2),done:!!o?.done,house:own(L,o?.house)?o.house:'',headline:text(o?.headline,'',148),posted:int(o?.posted),family:text(o?.family,'',50)}
}
function bondRead65(r){return {since65:int(r.since65),home65:own(L,r.home65)?r.home65:'',filed65:int(r.filed65),child65:text(r.child65,'',20),age65:int(r.age65,0,0,9999)}}
const lifeOpen65=a=>a&&DEF[a.id]&&!G.house.includes(a.id)&&!a.dead&&!a.down&&!a.noContact&&!a.ride&&!a.ward&&!detained(a);
const residentLife65=()=>G.flags.autonomy&&G.flags.socialEvents;
const crossedPaths65=(a,b)=>G.rels[[a.id,b.id].sort().join(':')];
const peerTalking65=a=>!!(friendBanner?.end>worldTime&&(friendBanner.a===a||friendBanner.b===a));
function personalNews65(a,t,e='happy',important=false){
 const v=a.afters??=planRead65();v.headline=t;v.posted=G.day;
 moodlet(e,t,important?19:6,important?49:24,a,true);
 const r=crossedPaths65(a,p);if(important&&r?.met&&r.trust>=30&&!r.muted&&!(r.giveSpace>now())&&!a.noContact)msg(a.f.name,t)
}
function households65(a,b,r){
 if(r.child65&&G.flags.aging)r.age65=(r.age65||0)+1;
 if(!couple(r)||r.justFriends||r.muted||r.giveSpace>now()||guarded(a,b)||!compatible(a,b)||[a,b].some(x=>x.f.age<18||['platonic','quiet'].includes(x.f.pace))){r.filed65=0;return}
 if(exclusiveElsewhere(a,b)||exclusiveElsewhere(b,a)||!G.flags.family)return;
 const say=(x,y,e='affectionate')=>{personalNews65(a,x,e,true);personalNews65(b,y,e)};
 if(r.tension>25||r.trust<37)return;
 r.since65||=G.day;
 const years=G.day-r.since65,slow=[a,b].some(x=>x.f.pace==='slow'),days=slow?9:5;
 if(r.status==='Dating'&&years>=days&&r.dates>=3&&r.trust>=55&&r.love>=31){
  r.status='Engaged';r.since65=G.day;say('I asked '+shortName(b)+' to marry me. They said yes!','I said yes! '+shortName(a)+' and I are engaged.');return
 }
 if(r.status==='Engaged'&&years>=days&&r.trust>=60&&r.love>=38&&a.purse>=65&&b.purse>=65){
  r.status='Married';r.since65=G.day;a.purse-=65;b.purse-=65;
  say('We did it! '+shortName(b)+' and I got married at City Hall.','I married '+shortName(a)+' this morning. We kept it small.');return
 }
 if(r.status!=='Married')return;
 if(!r.home65){const ids=[DEF[a.id].home,DEF[b.id].home].filter(k=>k&&k!==homeId()&&!L[k]?.dorm);r.home65=ids[0]||'north'}
 for(const x of [a,b])x.afters.house=r.home65;
 if(r.child65){
  for(const x of [a,b]){x.purse=Math.max(0,x.purse-8);x.afters.family=r.child65+' · '+(r.age65<4?'Baby':r.age65<8?'Toddler':r.age65<14?'School age':'Growing up')}
  if(r.age65===8)say('First day of school for '+r.child65+'. I got teary over a lunchbox.',r.child65+' started school today.');return
 }
 const ready=[a,b].every(x=>x.f.family!=='no'&&x.bio.stress<72&&x.purse>=100)&&r.trust>=63;
 if(!ready)return;
 if(r.filed65){
  if(G.day<r.filed65)return;
  const names=['Rowan','Quinn','Robin','Kai','Sky','Jules','Riley','Avery','Rae','Beau','Alex','Sage','Gabriel','Indie','Amari','Remi','Zoey','Chloe','Leo','Iris','Finn','Kit','Molly','Marin'];
  const fresh=names.filter(n=>!Object.values(G.rels).some(x=>x.child65===n));
  r.child65=pickSeed(rng((G.seed+G.day*16119+DEF[a.id].i*972913)>>>0),fresh.length?fresh:names);r.filed65=0;r.age65=0;
  for(const x of [a,b])x.afters.family=r.child65+' · Baby';
  say('We brought '+r.child65+' home! It’s been a long wait.','The adoption went through. We are parents!');return
 }
 if(years>=days+2&&(a.f.family==='yes'||b.f.family==='yes'||mod(DEF[a.id].i+G.seed+G.day,6)===0)){
  r.filed65=G.day+3;a.purse-=80;b.purse-=80;
  say(shortName(b)+' and I have been approved to adopt.','We’re getting ready for our adoption.','happy')
 }
}
function neighborsMorning65(){
 const rand=rng((G.seed+G.day*61843)>>>0);
 for(const a of people())if(lifeOpen65(a)){
  const v=a.afters??=planRead65();v.house=v.family='';
  if(!residentLife65()||rand()>.105)continue;
  const d=DEF[a.id],art=a.f.likes.includes('Art')||a.f.likes.includes('Music');
  if(a.purse>60&&rand()<.27){a.purse-=32;personalNews65(a,'My phone screen cracked. There goes my dinner budget.','worried')}
  else if(d.student){const sk=programs[d.major]?.[0]||'logic';skill(sk,.24,a);personalNews65(a,'They picked my '+d.major+' project to show the new students.','confident')}
  else if(art&&a.skills.art>2){a.purse+=39;personalNews65(a,'My first little commission this month actually paid. Dinner is on me.','inspired')}
  else if(rand()<.5){a.purse+=24;personalNews65(a,'I covered someone’s shift at '+L[d.work].n+'. Long day, but I can use the money.','tired')}
  else personalNews65(a,pickSeed(rand,['A neighbor left fresh lemons at my door. I’m making pie.','I ran into an old classmate. Somehow we talked for two hours.','I missed the bus twice. I really need a slow morning.','My kitchen flooded. One loose hose and a pile of wet towels.']),'content')
 }
 if(residentLife65())for(const [key,r] of Object.entries(G.rels)){
  if(!couple(r)&&!r.child65&&!r.filed65)continue;
  const [a,b]=key.split(':').map(id=>G.people[id]);if(lifeOpen65(a)&&lifeOpen65(b))households65(a,b,r)
 }
 makePlans65()
}
function makePlans65(){
 const pool=[];
 for(const d of residentDefs){const a=G.people[d.id];if(!a)continue;
  const o=a.afters??=planRead65();if(o.day===G.day)continue;
  Object.assign(o,{day:G.day,peer:'',place:'',from:0,to:0,spent:0,done:false});
  if(lifeOpen65(a)&&!d.guard&&!['vance','sam'].includes(a.id))pool.push(a)
 }
 if(!residentLife65()||!G.flags.lifeSimSchedules||pool.length<2)return;
 const rand=rng((G.seed+G.day*33083)>>>0),options=[];
 for(let i=0;i<pool.length;i++)for(let j=0;j<i;j++){
  const a=pool[i],b=pool[j],da=DEF[a.id],db=DEF[b.id],r=crossedPaths65(a,b),together=couple(r||{});
  if(!peerOpen51(a,b)||r?.trust<0||r?.tension>26||r?.status==='Ex')continue;
  const shared=a.f.likes.filter(t=>b.f.likes.includes(t));
  const chance=together?.9:r?.trust>=23?.62:da.student&&db.student?.15:shared.length?.048:.007;
  if(rand()>chance)continue;
  const from=da.student&&db.student&&!schoolDay()?12.5:Math.max(da.end,db.end)+.5;
  if(from>21.25)continue;
  const priority=(together?100:0)+(r?.trust||0)*.32+shared.length*3+rand(0,20);
  options.push({a,b,shared,from,priority})
 }
 for(const {a,b,shared,from} of options.sort((a,b)=>b.priority-a.priority)){
  if(a.afters.peer||b.afters.peer)continue;
  const spot=({Books:'library',Sports:'gym',Cooking:'diner',Theater:'theater',Games:'arcade',Music:'liveHall',Nature:'park',Art:'studio',Dance:'club'})[shared[0]];
  const settings=[spot,'cafe','diner','arcade','theater',G.weather!=='Rain'?'park':'commons'];
  const place=settings.find(id=>id&&(!L[id]?.hours||serviceOpen(L[id],from)&&serviceOpen(L[id],from+1.1))&&(id===spot||rand()>.45))||'diner';
  for(const [x,y] of [[a,b],[b,a]])Object.assign(x.afters,{peer:y.id,place,from,to:from+1.18})
 }
}
function afterWork65(a,d){
 const v=a.afters;if(!v||v.day!==G.day||!residentLife65()||!G.flags.lifeSimSchedules)return '';
 if(v.place&&G.h>=v.from&&G.h<v.to){const b=G.people[v.peer];
  if(lifeOpen65(b)&&b.afters?.peer===a.id&&peerOpen51(a,b)&&!meetingPlace(b)&&(!L[v.place].hours||serviceOpen(L[v.place])))return v.place
 }
 if(v.house&&G.flags.family&&(G.h<d.start-1.7||G.h>=Math.min(23.7,d.end+(v.family?1.25:3.5))))return v.house;
 return ''
}
function personalActivity65(a){
 const v=a.afters;if(!v||!residentLife65())return '';
 if(v.place&&v.place===a.where&&G.h>=v.from&&G.h<v.to&&G.people[v.peer])return 'Meeting '+shortName(G.people[v.peer]);
 return v.house===a.where&&v.family?'Family time':''
}
function advanceVisit65(a,dt){
 const v=a.afters;if(!v?.peer||v.done||a.where!==v.place||G.h<v.from||G.h>=v.to||!residentLife65()||!G.flags.lifeSimSchedules||!lifeOpen65(a)||speakingWith(a))return;
 const b=G.people[v.peer];if(!lifeOpen65(b)||b.afters?.peer!==a.id||b.where!==a.where||!peerOpen51(a,b)||speakingWith(b)||meetingPlace(a)||meetingPlace(b))return;
 v.spent+=dt;if(v.spent<.31)return;v.done=b.afters.done=true;
 const r=relation(a.id,b.id),shared=a.f.likes.some(k=>b.f.likes.includes(k)),gain=shared?5:3,dating=couple(r);
 r.met=true;r.trust=cl(r.trust+gain,-100,100);r.daily=cl(r.daily+gain,-100,100);r.memories=(r.memories||0)+1;r.last=now();r.tension=Math.max(0,(r.tension||0)-4);rememberVisit51(a,b,gain);
 if(dating){r.dates=(r.dates||0)+1;r.love=Math.min(100,r.love+4)}
 for(const [x,y] of [[a,b],[b,a]]){
  const meal=['diner','cafe'].includes(v.place)&&x.purse>=7;if(meal)x.purse-=7;
  changeNeed({social:19,fun:13,food:meal?20:0},x);practice51(x,2,.53);
  moodlet(dating?'affectionate':'happy',(dating?'A date with ':'Caught up with ')+shortName(y)+' at '+L[v.place].n+'.',7,32,x,true)
 }
 independentBond(a,b,r)
}
function newsCard65(a,r){
 const v=a.afters;if(!v||!r.met||r.giveSpace>now()||r.muted||a.noContact||guarded(a)||!residentLife65())return '';
 const list=[];
 if(r.trust>=19&&v.headline&&G.day-v.posted<=3)list.push('“'+v.headline+'”');
 if(r.trust>=26&&v.family&&G.flags.family)list.push('Family · '+v.family);
 if(v.peer&&G.people[v.peer]&&v.place&&r.trust>=20){const n=shortName(G.people[v.peer]);if(G.h<v.to)list.push('Meeting '+n+' at '+L[v.place].n+' · '+usClock44(v.from));else if(v.done)list.push('Spent time with '+n+' at '+L[v.place].n)}
 return list.length?`<div class="box"><small>From ${esc(shortName(a))}</small>${list.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`:''
}