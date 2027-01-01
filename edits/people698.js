// Parents have the same route planner, shifts, needs, social plans and phone
// as any other resident. No teleport to the player and no copy on each load.
function restoreParents698(g,raw){
 const seen=new Set();g.parents698=[];
 for(const r of arr(raw.parents698).slice(0,20)){
  if(!r||!/^kin698_\d{1,2}$/.test(r.id)||seen.has(r.id)||!own(g.people,r.child)||!['ma','pa'].includes(r.side)||!raw.people?.[r.id]?.f)continue;
  if(g.parents698.some(x=>x.child===r.child&&x.side===r.side))continue;
  seen.add(r.id);g.people[r.id]=actor(r.id,profile(raw.people[r.id].f),g.day,true);
  g.parents698.push({id:r.id,side:r.side,child:r.child,work:valid(r.work,work698,'diner'),hang:valid(r.hang,stops698,'cafe'),home:valid(r.home,homes698,'tidal')})
 }
}
const homes698=['tidal','north','juniper'],work698=['diner','depot','clinic','studio','paint','post','wellness','growers'],stops698=['cafe','market','library','park'];
const raised698=(k,side)=>k.raised==='both'||k.raised===(side==='ma'?'mother':'father');
const number698=name=>'555-01'+String(hash652(name)%100).padStart(2,'0');
const parent698=a=>{const d=a&&G?.parents698?.find(v=>v.id===a.id&&v.child===p?.id);return d?(d.side==='ma'?'Mother':'Father'):''};
function related698(a,b){
 if(!a?.id||!b?.id||!G)return false;
 return G.parents698?.some(v=>v.id===a.id&&v.child===b.id||v.id===b.id&&v.child===a.id)||G.kin661?.tie?.as==='cousin'&&[a.id,b.id].includes('me')&&[a.id,b.id].includes(G.kin661.tie.id)
}
function familyStart698(){
 const k=G.kin661,list=G.parents698??=[],fresh=new Set();
 if(k)for(const side of ['ma','pa']){
  const b=k[side];if(b.s!=='near'||list.some(v=>v.side===side&&v.child==='me')||list.length>=20)continue;
  let n=0;while(G.people['kin698_'+n])n++;
  const id='kin698_'+n,seed=hash652(b.n+'|'+b.age+'|'+G.seed),r=rng(seed),pick=a=>pickSeed(r,a),female=side==='ma';r();
  const work=pick(work698.filter(x=>L[x]&&careers[x])),hang=pick(stops698.filter(x=>L[x])),home=pick(homes698.filter(x=>L[x]&&G.property.home!==x));
  const data={id,side,child:'me',work,hang,home};list.push(data);fresh.add(id);
  const f=profile({name:b.n,gender:b.g,age:b.age,pronoun:female?'she':'he',cycle:false,trait:pick(Object.keys(traits)),dialect167:main().f.dialect167,likes:[pick(['Books','Gardening','Cooking']),pick(['Art','Sports','Music']),pick(['Travel','Cars','Photography'])],personality:Array.from({length:5},()=>int(r(2,10))),pal:{skin:r()<.63?main().f.pal.skin:pick(swatches.skin),hair:b.age>58&&r()<.6?'#999592':pick(swatches.hair)}});
  varyAppearance(f,r,true);finishLook697(f,r);f.background='new';
  const a=G.people[id]=actor(id,f,G.day,true);a.closet=readCloset(a);a.skills[careers[work][1]]=int(r(3,9));a.skills.social=int(r(2,8));a.need.social=int(r(37,91));
  a.job={id:work,level:int(r(1,4)),perf:66,last:0,days:29,vac:4,miss:0}
 }
 list.forEach((v,i)=>{
  const a=G.people[v.id];if(!a)return;
  const c=careers[v.work],d=introData({...v,from250:true,start:cl(c?.[2]??9,6,13),end:cl(c?.[3]??17,14,21),wid:-1},i+20,G,true);
  d.role=c?.[5]?.[a.job?.level]||L[v.work].n;d.home=v.home;d.hang=v.hang;d.work=v.work;d.trust=6;attachIntro(d);
  if(!fresh.has(a.id))return;
  a.where=schedule(d);Object.assign(a,freeSpot(...[residentSpot(d,a.where)].flatMap(pt=>[pt.x,pt.z]),.35));a.a=PI*(i+1)/3;
  const r=relation(v.id,'me'),known=raised698(k,v.side);Object.assign(r,{met:known,trust:known?67:6,daily:known?45:10,respect:known?72:20,memories:known?9:0,love:0,justFriends:true});
  if(known){r.known=a.f.likes.slice(0,2);r.talks=6;r.last=now()-11;
   direct421('me',a,(v.side==='ma'?'Mom':'Dad')+' here. '+(v.side==='ma'?'I still have the spare mugs from your move.':'Found a box of your old photos.')+' I’m usually at '+L[d.hang].n+' after '+clock(d.end)+'. Want to meet there one day?')}
 })
}
function parentRow698(k,b,as){
 const side=b===k.ma?'ma':b===k.pa?'pa':'';if(!side||b.s==='dead')return '';
 const v=G.parents698?.find(t=>t.child==='me'&&t.side===side),a=v&&G.people[v.id],r=a&&relation(a.id,'me'),known=a?r.met:raised698(k,side);
 const status=a?.dead?'Passed away':a?locationOf(a):'Out of town';
 const detail=a?btn(known?'Contact':'Find in town',()=>show('contact',{id:a.id}),'small',false,'people'):
  known?btn(b.call>0&&b.call>now()-20?'Called today':'Call · 12 min',()=>call666(b,as),'small',b.call>0&&b.call>now()-20||p.id!=='me'||!!p.q.length||!!G.heat,'phone'):'';
 return `<div class="box"><div class="between"><div><strong>${esc(a?.f.name||b.n)}</strong><br><small>${as} · ${a?.f.age||b.age} · ${esc(status)}</small>${known&&!a?.dead?`<br><small>${number698(b.n)}</small>`:''}</div>${detail}</div></div>`
}
function farContacts698(o){
 const k=G.kin661;if(!k||p.id!=='me'||o.tab&&o.tab!=='all')return '';
 return ['ma','pa'].map(side=>{const b=k[side],who=side==='ma'?'Mother':'Father';if(b.s!=='far'||!raised698(k,side))return '';
  return `<button class="tile" data-find="${esc(foldText(b.n+' '+who))}" ${action(()=>show('family666'))}>${ic('phone',20)}<div><strong>${esc(b.n)}</strong><small>${who} · ${number698(b.n)} · Out of town</small></div>${ic('right',16)}</button>`}).join('')
}
const lines698={kins698:'What’s been happening since we last talked?',hours698:'Where will you be later?',later698:'Would you check in when you’re free?',quiet698:'Actually, I could use a little time to myself.'};
const readCare698=v=>v&&typeof v==='object'?{due:num(v.due,0,0,1e8),sent:num(v.sent,0,0,1e8),reason:valid(v.reason,['sleep','meal','work','worry','meet'],'meet')}:undefined;
function planLine698(a){
 const d=DEF[a.id],after=a.afters;
 if(a.bio.battery<22)return 'I’m worn out. I’ll be heading home as soon as I can.';
 if(after?.day===G.day&&L[after.place]&&after.from>G.h)return 'I’ve got plans at '+L[after.place].n+' around '+clock(after.from)+'. Can we talk after that?';
 if(!d)return 'I haven’t decided yet. What do you have in mind?';
 if(G.h<d.start)return 'I start at '+L[d.work].n+' at '+clock(d.start)+'. I’ve got a little time before then.';
 if(G.h<d.end)return 'I finish at '+clock(d.end)+'. I usually stop by '+L[d.hang].n+' on the way home.';
 return G.h<d.end+3.5?'I usually spend this part of the day at '+L[d.hang].n+'. What are you up to?':'I’m winding down for the night. Let’s talk tomorrow.'
}
const thought698=(a=p)=>a.bio.stress>42?'worry':a.need.food<40?'meal':a.need.energy<35?'sleep':a.job?'work':'meet';
function greet698(a,r){
 const note=r.care698;if(note?.sent&&now()-note.sent<28)return 'Hey, did you get my message? I was wondering how you were doing.';
 if(!parent698(a))return '';
 if(p.bio.stress>52)return 'You sound a little tired. Is everything okay?';
 if(a.need.food<32)return 'I’m about to find something to eat. How’s your day going?';
 if(r.last>0&&now()-r.last<3)return 'Oh, one more thing! Did you find what you needed?';
 return G.h<11?'Morning, '+shortName(p)+'. How did you sleep?':'Hey, '+shortName(p)+'. I’m glad you got in touch.'
}
function answer698(d,key,repeat){
 const {a,r}=d,family=parent698(a),from=family666().from,again=['More','more'];
 let line='',memory='',gain=repeat?0:2,answers=[['Tell me more','day'],['Check in later','later698'],again];
 if(key==='later698'){
  const was=r.care698;if(was?.due>now()){line='I haven’t forgotten. Give me a little time.';gain=0}
  else if(a.bio.battery<12||r.tension>=19||r.trust<9||r.muted||a.noContact||r.giveSpace>now()){line='Not right now. Can we leave it for another day?';gain=0}
  else {const end=DEF[a.id]?.end,wait=isOnDuty(a)&&end>G.h?end-G.h+.15:.36+((a.f.patience||5)*.085);r.care698={reason:thought698(),due:now()+wait,sent:0};line=G.h+wait>=22?'Of course. I’ll text you in the morning.':'I’ll text you when I get a break.';memory='Agreed to check in later'}
  answers=[['Thanks','kind'],['Take care','bye']]
 }else if(key==='quiet698'){r.care698=undefined;line='Of course. I’m here when you need me.';answers=[['Take care','bye']]}
 else if(key==='hours698'){line=planLine698(a);answers=[canSuggest(a)?['Make plans','invite']:['Good luck','kind'],['Maybe later','later698'],again]}
 else if(r.care698?.sent){r.care698=undefined;line='Thanks for getting back to me. Did things get any better?';memory='Followed up on a message';answers=[['I’m doing better','news'],['Open up','share'],['I need space','quiet698']]}
 else if(family){const k=family666(),side=family==='Mother'?'ma':'pa',d=DEF[a.id];
  line=!raised698(k,side)?'We missed so much time. I’d like to hear about your life, if you’re ready.':(G.day+r.talks)%3===0?'Remember our walks around '+from+'? I found a picture of us the other day.':a.bio.stress>40?'It’s been hard at '+L[d.work].n+' lately. I could use a quiet evening.':G.debt666?'How are you managing those payments? We could sit down and go over the numbers.':'I saw your old favorite at the market. Do you still like it?';memory='Caught up with my '+family.toLowerCase()}
 else {line=a.bio.stress>38?'Honestly, it’s been a rough week. I could use someone to listen.':G.weather==='Rain'?'I’m waiting for this rain to let up. '+planLine698(a):'I’ve been making more time for '+(a.f.likes[0]||'friends').toLowerCase()+'. '+planLine698(a);memory='Shared news about daily life'}
 saveTimer=39;return {line,answers,gain,tagline:family||'Checking in',tone:'listen',memory}
}
function callbacks698(){
 if(G.h<8||G.h>=22||dialogue||G.over)return;
 for(const a of Object.values(G.people)){
  if(a===p||a.dead||a.down||a.ward)continue;const r=crossedPaths65(p,a),v=r?.care698;
  if(!v?.due||v.due>now())continue;
  if(now()-v.due>48||!r.met||r.muted||a.noContact||r.giveSpace>now()){delete r.care698;continue}
  if(isOnDuty(a)||a.seated||a.bio.battery<18||unavailable(a))continue;
  const note={meal:'Did you get something to eat?',sleep:'Hope you got some rest. How are you feeling?',worry:'Thinking of you. Do you want to talk about what happened?',work:'How did things go at work?',meet:'Still up for getting together?'}[v.reason];
  direct421(p.id,a,(parent698(a)?'Hey, '+shortName(p)+'. ':'Just checking in. ')+note);v.due=0;v.sent=now();saveTimer=39;break
 }
}
function message698(a,s,busy){
 if(/\b(where are you|what time|when are you|your shift|where will you)\b/.test(s))return planLine698(a);
 if(!parent698(a))return '';
 if(/\b(home safe|made it home|got home)\b/.test(s))return 'Good to hear. Sleep well, '+shortName(p)+'.';
 if(/\b(hey|hi|hello|mom|dad|miss you)\b/.test(s))return busy?'Hey! I’m at work. Everything okay?':greet698(a,relation(a.id));return ''
}
function debug698(quick){
 return (G.parents698||[]).filter(v=>v.child===p.id).map(v=>{const a=G.people[v.id],r=relation(a.id);return group371(parent698(a)+' · '+esc(a.f.name),esc(locationOf(a))+' · '+(r.care698?.due?'Check-in pending':r.met?'In contacts':'No number exchanged'),pack371(r,[['trust','Family trust']])+action371(quick('Add to contacts',()=>r.met=true,'phone',r.met||!!a.dead),quick('Request check-in',()=>{r.care698={due:now(),sent:0,reason:thought698()};callbacks698()},'mail',!r.met||!!a.dead||!!r.muted)))}).join('')
}
