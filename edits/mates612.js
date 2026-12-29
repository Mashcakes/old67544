// 612 · Teammates are residents. Outside school teams, the people beside you
// used to be faces made up for one game. They are now adults who live and
// work in town. Who turns up depends on their shift and health, friendships
// grow from games and what you do afterwards, and they befriend each other.
const book612=()=>G.mates612??={teams:{},you:{},ties:{},days:{},chat:0};
const FRIENDS612=8;
function read612(v){
 const out={teams:{},you:{},ties:{},days:{},chat:int(v?.chat)};if(!v||typeof v!=='object')return out;
 const wid=n=>Number.isInteger(n)&&n>=0&&n<500;
 for(const [k,l] of Object.entries(v.teams||{}).slice(0,24))if(/^[\w:]{3,40}$/.test(k))out.teams[k]=arr(l).filter(wid).slice(0,24);
 for(const k in out.teams)if(v.days?.[k])out.days[k]=int(v.days[k]);
 for(const [k,b] of Object.entries(v.you||{}).slice(0,400))if(/^\w+:\d{1,3}$/.test(k)&&b)out.you[k]={g:int(b.g,0,0,1e5),b:num(b.b,0,-30,100),last:int(b.last)};
 for(const [k,n] of Object.entries(v.ties||{}).slice(0,900))if(/^\d{1,3}:\d{1,3}$/.test(k))out.ties[k]=num(n,0,0,60);
 return out
}
function who612(wid){
 const d=G.intros.find(d=>d.wid===wid);return d?G.people[d.id]:walkers.find(a=>a.wid===wid)
}
const pair612=(a,b)=>a<b?a+':'+b:b+':'+a;
// Two weeks apart costs nothing. After that people drift.
function bond612(wid){
 const v=book612().you[p.id+':'+wid];if(!v)return {g:0,b:0};
 return {g:v.g,b:Math.max(Math.min(v.b,0),v.b-Math.max(0,G.day-v.last-14)*.35)}
}
function match612(a,b){
 const x=a.f,y=b.f,gap=x.personality.reduce((n,v,i)=>n+abs(v-y.personality[i]),0);
 return cl(68-gap*1.5+x.likes.filter(k=>y.likes.includes(k)).length*11-abs((x.age||30)-(y.age||30))*.5,5,100)
}
function away612(a,mode){
 if(!a||a.dead)return 'gone';
 if(a.down||a.inCare||a.ward||careOf(a)?.stay)return 'hurt';
 if(a.inCustody||detained(a))return 'in custody';
 if(mode!=='pickup')return '';
 return (a.local250?agenda250(a).aim==='work':knownActor(a)&&isOnDuty(a))?'at work':''
}
const key612=f=>f.mode==='pro'?'pro:'+f.id+':'+(f.roster141||0):f.mode==='trial'?'trial:'+f.id+':'+f.day:'local:'+f.id;
function roster612(f){
 const b=book612(),k=key612(f),saved=b.teams[k];if(saved?.length)return saved;
 const branch=branch386(f.squad386),need=leagueDefs[f.id].count*2+2,seed=mix69(G.seed,leagueIds.indexOf(f.id),k.length*31+(f.roster141||0)%9973+(f.mode==='trial'?f.day:0),612);
 return walkers.filter(a=>a.local250&&a.f.age>=18&&a.f.age<43&&a.local250.job!=='Student'&&(branch==='open'||a.f.gender===branch))
  .map(a=>[(a.f.likes.some(t=>['Sports','Fitness','Games'].includes(t))?0:1.1)+(a.f.age>35?.35:0)+mod(mix69(seed,a.wid,1),1000)/1000,a.wid])
  .sort((x,y)=>x[0]-y[0]).slice(0,need).map(x=>x[1])
}
function lineup612(f){
 if(!G?.intros||watching)return;
 const list=roster612(f),b=book612(),seats=leagueDefs[f.id].count-1,out=[],missing=[];
 for(const wid of list){const a=who612(wid),why=away612(a,f.mode);if(why)missing.push([wid,why]);else out.push([bond612(wid).b*.02+mod(mix69(f.seed>>>0,wid,3),1000)/1000,wid])}
 f.mates612=out.sort((a,b)=>b[0]-a[0]).slice(0,seats).map(v=>v[1]);
 f.away612=missing.filter(([w])=>bond612(w).g).slice(0,4)
}
const face612=(f,i)=>who612(f.mates612?.[i-1])?.f;
const word612=n=>n<-4?'Doesn’t click':n<6?'Teammate':n<18?'Friendly':n<34?'Friend':'Close friend';
function add612(wid,n,played=false){
 const b=book612(),k=p.id+':'+wid,was=bond612(wid),a=who612(wid);
 b.you[k]={g:was.g+Number(played),b:cl(was.b+n,-30,100),last:G.day};
 if(knownActor(a)){changeRel(a,n*.6);if(played)recallMoment(a,'Played on the same team')}
}
// Sociable, compatible people who share a court often enough end up spending
// time together off it: after work one of them goes where the other goes.
function hang612(){
 const b=G.mates612;if(!b)return;
 for(const [k,n] of Object.entries(b.ties)){
  if(n<FRIENDS612)continue;const [x,y]=k.split(':').map(v=>who612(+v)?.local250);
  if(x&&y&&y.hang!==x.hang)y.hang=x.hang
 }
}
function settle612(m,box){
 const f=m.f;if(!m.playing)return;
 const school=(f.mates386||[]).map(id=>G.people[id]).filter(a=>a&&!a.dead&&!a.ward);
 for(let i=0;i<school.length;i++)for(let j=0;j<i;j++){
  const r=relation(school[i].id,school[j].id),c=match612(school[i],school[j]);r.met=true;r.trust=cl(r.trust+(c-38)*.03,-100,100);r.last=now()
 }
 if(!f.mates612?.length)return;
 const b=book612(),[us,them]=box.score,win=us>them,close=abs(us-them)<=(f.id==='court'?6:2),here=f.mates612.filter(w=>who612(w));
 b.teams[key612(f)]??=roster612(f);
 for(const wid of here){
  const a=who612(wid),c=affinity(a);
  add612(wid,1.1+(c-45)*.032+(win?.8:close?.5:c<42?-1.5:0)+(p.hp<45?-.4:0),true)
 }
 let news='';
 for(let i=0;i<here.length;i++)for(let j=0;j<i;j++){
  const x=who612(here[i]),y=who612(here[j]),k=pair612(here[i],here[j]),was=b.ties[k]||0,c=match612(x,y);
  const n=cl(was+.6+Math.max(-.5,(c-42)*.045)+(win?.4:0),0,60);if(n>0)b.ties[k]=n;
  if(was<FRIENDS612&&n>=FRIENDS612&&!news)news=x.f.name.split(' ')[0]+' and '+y.f.name.split(' ')[0]
 }
 // The regulars also meet on days you stay home.
 const all=b.teams[key612(f)].filter(w=>who612(w)),days=cl(G.day-(b.days[key612(f)]??G.day-1),0,5);b.days[key612(f)]=G.day;
 for(let i=0;i<all.length;i++)for(let j=0;j<i;j++){const k=pair612(all[i],all[j]),c=match612(who612(all[i]),who612(all[j]));if(c>48&&days)b.ties[k]=cl((b.ties[k]||0)+days*(c-48)*.012,0,60)}
 hang612();leave612(here.slice(0,5));
 const games=Math.max(...here.map(w=>bond612(w).g));
 if(games>=3&&b.chat!==G.day){
  b.chat=G.day;const from=who612(here[mod(G.day,here.length)]).f.name.split(' ')[0];
  const talk=win?['whoever said “we got this” at the start: you were right, stop bringing it up','win = nobody has to talk about the second half','screenshotting the score before the app updates']:['refs were volunteers and it showed','we don’t lose. we collect data','my smartwatch says I “may have been in an accident”'];
  line421(p.id,f.names[0]+' group chat',news?from+': since when do '+news+' hang out without us':from+': '+talk[mod(G.day+here[0],talk.length)])
 }
}
// They walk off the same field you do.
function leave612(list){
 list.forEach((wid,i)=>{
  const a=walkers.find(a=>a.wid===wid);if(!a||!a.local250||a.ride||p.lot)return;
  interrupt250(a);const q=freeFoot(localPoint({...coords(p),a:p.a},(i%2?1:-1)*(1.6+i*.55),1.9+i*.8));
  Object.assign(a,q,{gone:false,atRest:false,lot:'',motion:0,a:angle(q,p),pause:worldTime+5+i});a.local250.next=0;markArrival(a)
 })
}
function number612(wid){
 const a=who612(wid);if(knownActor(a)||G.intros.length>=16||bond612(wid).b<9||a.noContact)return false;
 if(!walkers.includes(a))return false;
 Object.assign(a,freeFoot(localPoint({...coords(p),a:p.a},1.4,1.2)),{gone:false,lot:''});
 const c=addNeighbor(a);if(!c)return false;
 const r=relation(c.id);r.trust=cl(r.trust+bond612(wid).b*.9,-100,60);r.daily=cl(r.daily+12,0,100);recallMoment(c,'Became friends through the team');
 toast(c.f.name.split(' ')[0]+' gave you their number.','var(--green)');return true
}
const eats612=()=>{const id=near250(p,['diner','cafe'],G.day,'diner');return serviceOpen(L[id])?L[id]:null};
const ride612=()=>G.cars.find(c=>c.own&&!c.stored&&!c.removed&&c.hp>25&&c.fuel>4&&!lightRide(c)&&dist(c,p)<95);
function after612(f,kind){
 const list=(f.mates612||[]).filter(w=>who612(w)&&!away612(who612(w)));if(f.after612||!list.length||p.lot||p.ride||inFacility())return;
 const best=list.slice().sort((a,b)=>bond612(b).b+affinity(who612(b))*.09-bond612(a).b-affinity(who612(a))*.09),one=best[0],name=who612(one).f.name.split(' ')[0];
 const run=(h,cost,label,fn)=>guardTime(h,()=>{if(f.after612||cost&&!spend(cost,label))return;f.after612=kind;closeAll();advance(h);if(G.over||p.ward)return;fn();hang612();saveTimer=39});
 if(kind==='talk')return run(.2,0,'',()=>{
  const c=affinity(who612(one));add612(one,c>40?2.4:.4);stress(-5);if(!number612(one))toast(name+(c>40?': “Same time next week?”':' had to get going.'))
 });
 if(kind==='eat'){
  const l=eats612();if(!l)return;
  return run(1,16,'Food after the game',()=>{
   const crew=best.slice(0,3);visitAt(l);leave612(crew);changeNeed({food:44,social:22,fun:12,water:18});
   for(const w of crew)add612(w,3+(affinity(who612(w))-45)*.03);
   const b=book612();for(let i=0;i<crew.length;i++)for(let j=0;j<i;j++){const k=pair612(crew[i],crew[j]);b.ties[k]=cl((b.ties[k]||0)+2,0,60)}
   if(!number612(one))toast('Split the check '+(crew.length+1)+' ways. It asked for a tip on the refill.')
  })
 }
 const c=ride612();if(!c)return;const home=who612(one).local250?.home;
 run(.45,0,'',()=>{
  c.fuel=Math.max(1,c.fuel-3);c.km+=7;add612(one,4.2);stress(-3);const e=L[home]?.entry;
  if(!number612(one))toast('You dropped '+name+' off'+(e?' in '+district(e.x,e.z):'')+'. They offered gas money.')
 })
}
function afterView612(f){
 if(!f.mates612?.length||!f.done612)return '';
 const list=f.mates612.filter(w=>who612(w)),names=list.map(w=>who612(w).f.name.split(' ')[0]);
 let b=`<h3>Your team</h3>`+rows612(list);
 if(!f.after612&&!p.lot&&!p.ride){
  const l=eats612(),c=ride612();
  b+=`<div class="stack">${tile('people','Hang back and talk','10 min',()=>after612(f,'talk'))}${l?tile('food','Get food together',esc(l.n)+' · $16 · 1 h',()=>after612(f,'eat'),'',G.cash<16):''}${c?tile('car','Offer someone a ride',esc(CAR[c.type].n)+' · 25 min',()=>after612(f,'ride')):''}</div>`
 }
 return b
}
function rows612(list){
 const b=book612();
 return `<div class="mates612">${list.map(wid=>{
  const a=who612(wid),v=bond612(wid),pals=list.filter(o=>o!==wid&&(b.ties[pair612(o,wid)]||0)>=FRIENDS612).map(o=>who612(o)?.f.name.split(' ')[0]).filter(Boolean);
  const job=a.local250?.job||DEF[a.id]?.role||'';
  const more=[job,pals.length?'friends with '+pals.join(' & '):''].filter(Boolean).join(' · ');
  return `<div class="mate612"><b>${esc(a.f.name)} <i>${a.f.age}</i></b><strong>${esc(word612(v.b))}</strong><small>${esc(more)}</small><small>${v.g+(v.g===1?' game':' games')}</small></div>`
 }).join('')}</div>`
}
V.team612=o=>{
 const id=validSport141(o.id)?o.id:'court',t=athlete141().tour,pro=t&&!t.done&&athlete141().id===id;
 const f={id,mode:pro?'pro':'pickup',day:G.day,seed:G.seed,squad386:own486(id,'open'),roster141:pro?t.seed:undefined};
 const all=roster612(f).filter(w=>who612(w)),known=all.filter(w=>bond612(w).g).sort((a,b)=>bond612(b).b-bond612(a).b);
 return panel('Teammates',leagueDefs[id].name+' · '+(pro?'Club':'Local regulars'),known.length?rows612(known):`<p>${pro?'You haven’t played with this club yet.':'About '+all.length+' residents play here. Join a pickup game to meet them.'}</p>`,btn('Back',back),'narrow','people')
};
