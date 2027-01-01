// Small per-resident additions to the civic record. Ages are years plus a
// fraction, so switching between the long and short calendars keeps progress.
const history743=['Raised by relatives','Grew up on this block','Moved for a new job','Starting over after a rough patch','First in the family to graduate','Grew up around a garage','Returned to support family','Longtime volunteer'];
const stages743=['Single','Dating','Committed','Married'];
const family743=()=>G.flags.family&&G.flags.autonomy&&G.flags.socialEvents;
const clock743=()=>G.diary227?.annual?365:28;
function read743(x){
 return {age:int(x.age,25,18,99),year:num(x.year,0,0,.99999),day:int(x.day),home:own(L,x.home)?x.home:'',work:own(L,x.work)?x.work:'',hang:own(L,x.hang)?x.hang:'cafe',slot:int(x.slot,0,0,5),bond:int(x.bond,0,0,100),stage:int(x.stage,0,0,3),partner:civicKeyText(x.partner),visits:int(x.visits,0,0,1e5),child:text(x.child,'',20),days:int(x.days),care:int(x.care,70,0,100),due:int(x.due),paid:int(x.paid),news:text(x.news,'',92),past:int(x.past,0,0,7),crew:valid(x.crew,syndicates.map(s=>s.key),''),moved:int(x.moved),held:!!x.held}
}
function life743(a,work='',slot=0){
 const k=personKey(a),r=citizen(a);if(!r||!a.f||a.f.age<18)return;
 if(!r.life743){
  const h=hash652('life '+k),b=book626()[a.wid],home=b?.[0]||a.local250?.home||workerHome743(h);
  const crew=h%17===4&&r.restraint<.59&&r.sense<.74?syndicates[(h>>>6)%syndicates.length].key:'';
  r.life743=read743({age:a.f.age,year:mod(h,360)/360,day:G.day,home,work,slot,hang:a.local250?.hang||['cafe','diner','arcade','library','market'][(h>>>4)%5],past:(h>>>11)%8,crew});
 }
 const t=r.life743;a.f.age=t.age;
 if(a.local250){t.home=a.local250.home;t.hang=a.local250.hang}
 return t
}
let apartments743={};
function workerHome743(seed){
 if(apartments743.city!==G)apartments743={city:G,homes:Object.values(L).filter(l=>!l.parent67&&l.entry&&l.template==='loft').map(l=>l.id)};
 const list=apartments743.homes;return list[mod(seed,list.length)]||'home'
}
function pair743(k,r,h,b,stage){
 const a=r.life743,c=b.life743;if(!a||!c||a.partner||c.partner||k===h)return;
 const bond=stage>1?68:33;
 Object.assign(a,{partner:h,stage,bond,visits:1});Object.assign(c,{partner:k,stage,bond,visits:1,hang:a.hang});
 if(stage===3&&a.work&&c.work)c.home=a.home
}
function bind743(){
 const by=new Map(),book=book626();
 for(const a of walkers){
  const entry=book[a.wid];if(!a.local250||!entry||a.dead||!life743(a))continue;
  if(entry[2]!=='p')continue;
  const key=entry[0]+':'+entry[1],b=by.get(key);if(!b)by.set(key,a);else pair743(personKey(b),recordOf(b),personKey(a),recordOf(a),3)
 }
}
// An understaffed store calls in a real relief worker with a repeat shift.
// Work and off-duty visits share an ID, purse, face, health and pocket items.
function roster743(l,slot){
 const source=l.id+':staff:'+slot,k='g'+source;if(G.intros.some(a=>a.source===source))return null;
 const rr=rng(hash652('relief '+source)),g=rr()<.5?'woman':'man';
 const f=profile({name:pickSeed(rr,firstNames[g])+' '+pickSeed(rr,familyNames),age:Math.floor(rr(21,62)),gender:g,body:g==='woman'?1:0,hair:g==='woman'?pickSeed(rr,[2,3,6,7]):pickSeed(rr,[0,1,4,9]),shades:false,height:rr(.91,1.05),personality:Array.from({length:5},()=>Math.floor(rr(1,10))),look:pickSeed(rr,outfitsFor(g)),pal:{skin:pickSeed(rr,swatches.skin),shirt:pickSeed(rr,swatches.shirt),pants:'#373a49'}});
 const a={f,source,a:PI,ph:rr(0,5),rest:rr(4,9),moving:0};
 const t=life743(a,l.id,slot),r=recordOf(k);if(!t||r.rescue201||r.care?.stay||r.well<=0||detained(k))return null;
 r.shift=(slot%3)*8;r.name=f.name;a.hp=r.well;return a
}
function desk743(l){
 const slot=Math.floor(G.h/8)%3,staff=roster743(l,slot)||roster743(l,slot+3);if(!staff)return;
 staff.f.look=16;staff.f.pal.shirt=l.col||'#36637a';
 const q=guestPosition('Staff',0,-4,l.id);Object.assign(staff,q,{role:'Staff',lot:l.id});
 if(registerVisitor(staff))guests.unshift(staff)
}
function resting743(t){return (t.slot%3)!==Math.floor(G.h/8)%3&&mod(G.h-t.slot%3*8,24)<14.5}
function neighbor743(l,home){
 if(!schedules250()||justiceSites.includes(l.id)||l.id==='clinic'||shops646.includes(l.id)||guests.length>=6)return;
 const rows=[];
 for(const k in G.civic.people){const t=G.civic.people[k].life743;if(k[0]!=='g'||!t?.work||t.work===l.id||guests.some(a=>personKey(a)===k))continue;
  if(home?t.home===l.id&&Math.floor(G.h/8)!==t.slot%3:t.hang===l.id&&resting743(t))rows.push(t)
 }
 if(!rows.length)return;
 const t=rows[mod(G.day+l.seq,rows.length)]||rows[0],a=roster743(L[t.work],t.slot);if(!a)return;
 return Object.assign(a,guestPosition('Visitor',1.72,1,l.id),{role:home?'Resident':'Visitor',lot:l.id})
}
function homeGuest743(l,q){const a=neighbor743(l,true);if(!a)return false;guests.push(Object.assign(a,q));return true}
function offHours743(l){const a=neighbor743(l,false);if(a&&registerVisitor(a))guests.push(a)}
function plan743(a,v){
 const t=v.r.life743;if(!t||!t.partner)return;
 if(t.child&&t.days<16&&(mod(G.day,2)===(personKey(a)<t.partner?1:0)||t.care<48))return v.home;
 if(mod(G.day,3)===1){const peer=recordOf(t.partner)?.life743;if(peer)return personKey(a)<t.partner?t.hang:peer.hang}
}
function tickHome743(k,r,t){
 const b=recordOf(t.partner),u=b?.life743;if(!u||u.partner!==k||t.partner<k)return;
 const a=actorFor(k),v=actorFor(t.partner),together=!!(a&&v&&((a.lot&&v.lot===a.lot)||(!a.lot&&!v.lot&&!a.gone&&!v.gone&&dist(a,v)<7)||a.local250?.at&&v.local250?.at===a.local250.at));
 const visiting=together||t.home===u.home||mod(G.day,3)===2&&t.hang===u.hang;
 const held=t.held||u.held||a?.dead||v?.dead;if(held)return;
 if(t.child){
  if(G.flags.aging)t.days++;
  t.care=cl(t.care-12+(r.fatigue<79?8:2)+(b.fatigue<79?8:2),0,100);
  if(t.care<55){r.stress=cl(r.stress+3,0,100);b.stress=cl(b.stress+3,0,100);t.news='We’re trading shifts to get more time at home.'}
  if([3,8,16,28].includes(t.days))t.news=t.child+' just reached the '+childStage({age:t.days}).toLowerCase()+' stage.'
 }
 if(t.due&&G.day>=t.due){t.child=pickSeed(rng(hash652(k+' baby')),[...firstNames.woman,...firstNames.man]);t.due=0;t.days=0;t.care=86;t.news='We welcomed '+t.child+' into our family.'}
 if(visiting){
  t.visits++;t.bond=cl(t.bond+(Math.max(b.stress,r.stress)>78?-3:together?7:4),0,100);
  if(t.stage<3&&t.bond>=(t.stage===1?49:67)&&t.visits>=4){t.stage++;t.news=t.stage===2?'We decided to make it official.':'We got married in a small ceremony.';if(t.stage===3&&t.work&&u.work)u.home=t.home}
  else if(t.stage===3&&!t.child&&!t.due&&t.bond>=74&&r.cash+b.cash>180&&t.age<55&&u.age<55&&a?.f?.family!=='no'&&v?.f?.family!=='no'&&hash652(k+' parent')%3===0){t.due=G.day+21;t.news='We’re getting ready to welcome a child.'}
 }
 for(const field of ['bond','visits','stage','child','due','days','care','news'])u[field]=t[field]
}
function next743(){
 const all=G.civic.people,singles=new Map();
 for(const [k,r] of Object.entries(all)){
  const t=r.life743;if(!t||k[0]==='r'||t.day===G.day)continue;
  const a=actorFor(k),b=a?.local250;t.day=G.day;t.held=!!(detained(k)||r.care?.stay||a?.dead);
  if(G.flags.aging){t.year+=1/clock743();if(t.year>=1-1e-7){t.year=0;t.age=Math.min(t.age+1,99);if(a?.f)a.f.age=t.age}}
  if(b)t.home=b.home;
  if(t.work&&G.flags.lifeSimSchedules&&t.paid<G.day){
   t.paid=G.day;r.lastWork=G.day-1;const work=!t.held&&mod(G.day+hash652(k),7)<5;
   r.cash=cl(r.cash+(work?69:0)-35,0,5000);r.fatigue=cl(r.fatigue+(work?3:-11),6,94);r.stress=cl(r.stress+(work?2:-8),6,96);settleNPC(k)
  }
  if(!family743()||t.partner||t.held||hash652(k+' social')%4>=2)continue;
  const q=b?.work||t.hang,other=singles.get(q);
  if(!other){singles.set(q,k);continue}
  const w=actorFor(other),u=all[other].life743;if(t.home===u.home||abs(t.age-u.age)>13||r.name.split(' ').at(-1)===all[other].name.split(' ').at(-1)||a?.f&&w?.f&&!fits626(a,w))continue;
  if(a?.f?.pace==='platonic'||w?.f?.pace==='platonic'||hash652(k+G.day)%5>0)continue;
  pair743(other,all[other],k,r,1);singles.delete(q)
 }
 if(family743())for(const [k,r] of Object.entries(all))if(r.life743?.partner&&k[0]!=='r')tickHome743(k,r,r.life743)
}
function news743(a,short=false){
 const r=recordOf(a),t=r?.life743;if(!t)return '';
 if(t.news)return t.news;
 const b=recordOf(t.partner);if(b)return (t.stage===3?'My spouse ':t.stage===2?'My partner ':'I’m seeing ')+b.name.split(' ')[0]+(t.stage===1?'. We met around here.':' and I are trying to take the same day off.');
 if(r.stress>63||r.fatigue>72)return 'It’s been a long week. I could really use a day off.';
 return short?['My relatives still come over for dinner.','I grew up on this block.','I moved here for work.','It feels good to be back on my feet.','I’m the first graduate in my family.','I grew up helping out at the garage.','I moved back to help my folks.','Weekends I volunteer nearby.'][t.past]:'I work at '+(L[t.work]?.n||a.local250?.job||'a place nearby')+'. After my shift I like to stop by '+L[t.hang].n+'.'
}
function debug743(o,{quick}){
 const rows=Object.entries(G.civic.people).filter(([k,r])=>r.life743&&k[0]!=='r'),key=o.local743||personKey(guests.find(a=>recordOf(a)?.life743));
 const pair=rows.find(([k])=>k===key)||rows[0];if(!pair)return group371('Town lives','No current shift.','');
 const [k,r]=pair,t=r.life743,a=actorFor(k),b=recordOf(t.partner),partner=b?b.name+' · '+stages743[t.stage]:'Single';
 const picker=select('Resident',k,Object.fromEntries(rows.map(([v,q])=>[v,q.name+' · '+(L[q.life743.work]?.n||actorFor(v)?.local250?.job||v)])),v=>{o.local743=v;redraw(true)});
 return group371('Around town',rows.length+' residents · '+rows.filter(([,q])=>q.life743.work).length+' relief staff',picker+timeFact('Age',t.age)+timeFact('History',history743[t.past])+timeFact('Crew',syndicates.find(c=>c.key===t.crew)?.name||'Independent')+timeFact('Home',L[t.home]?.n||'Moving')+timeFact('Household',partner)+timeFact('Children',t.child?t.child+' · '+childStage({age:t.days}):t.due?'Arrival · '+short227(t.due):'None')+timeFact('Layers',a?Object.values(layers743(a)).map(v=>cuts727[v.k].name).join(' / ')||'Everyday outfit':'Off duty')+action371(quick('Next birthday',()=>{t.year=1-1/clock743()},'calendar'),quick('Rest today',()=>{r.fatigue=14;r.stress=11},'heart')))
}
