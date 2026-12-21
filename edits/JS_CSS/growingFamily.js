// A Palmera year is 28 city days. Conception rolls and timing are game rules,
// not medical predictions. Private-time interactions never opt a character in.
const cyclePaused=a=>!!(G?.preg&&!G.preg.adopt&&G.preg.parent===a.id||G?.postnatal?.carrier===a.id);
const familyProgress=v=>cl((G.day-v.start+G.h/24)/Math.max(1,v.due-v.start),0,1);
const trimester=v=>Math.min(3,1+Math.floor(familyProgress(v)*3));
const checkupOpen=v=>!v.adopt&&!v.visits.includes(trimester(v));
const familyLeave=(a,day)=>G.postnatal?.leave?.[a.id]===day;
function restoreFamily(g,v){
 const q=g.preg,b=v.preg;
 if(q){q.start=int(b.start,Math.max(1,q.due-(q.adopt?3:21)),1,Math.max(1,q.due-1));q.arrival=int(b.arrival,q.due,q.due-1,q.due+1);q.visits=[1,2,3].filter(t=>arr(b.visits).includes(t));q.partner=own(g.people,b.partner)?b.partner:'';q.ready=!!b.ready;q.comfort=int(b.comfort);q.plan=valid(b.plan,['quiet','support'],'quiet');q.help=int(b.help)}
 const z=v.postnatal;if(z?.until>=g.day){g.postnatal={until:int(z.until,g.day,g.day,g.day+6),carrier:own(g.people,z.carrier)?z.carrier:'',name:text(z.name,'Sky',18),help:int(z.help),leave:{}};for(const id of g.house)if(z.leave?.[id])g.postnatal.leave[id]=int(z.leave[id])}
}
function expectingLink(){
 const v=G.preg,post=G.postnatal;if(!v&&!post)return '';
 const n=v?v.adopt?'Adoption · '+v.name:'Pregnancy · trimester '+trimester(v):'New arrival · '+post.name;
 const label=v?v.adopt?'Welcome day '+v.due:'Around day '+v.due+(checkupOpen(v)?' · Prenatal visit available':' · Visit complete'):'Support & leave through day '+post.until;
 return `<div class="stack minor-stack">${tile('baby',esc(n),label,()=>show('expecting'))}</div>`
}
function planReadiness(a,r){
 if(!G.flags.family)return 'Family simulation is off.';
 if(G.preg||G.postnatal)return 'Finish your current family care plan first.';
 if(G.children.length>=5)return 'Your household is at capacity.';
 if(p.f.family==='no'||a?.f.family==='no')return 'Respecting a childfree preference.';
 if(a&&(a===p||!couple(r)||!compatible(p,a)||guarded(a)||r.muted||r.justFriends||r.trust<60||r.love<55))return 'Both partners must be adults in a relationship, with 60 trust and 55 romance.';
 if(a&&(unavailable(a)||a.noContact||r.giveSpace>now()||r.tension>18||a.bio.stress>70||!nearby(a,9)||a.seated||isOnDuty(a)))return 'Meet in person when you’re both free, comfortable and ready to talk.';
 if(p.ride||!canTravel()||p.q.length)return 'Finish your current activity first.';
 return ''
}
function familyPlanPanel(o,a,r,capable){
 const reason=planReadiness(a,r),carrier=capable?(p.f.capacity==='carry'?p:a):null;
 const more=carrier?.f.age>=50,wait=G.cool['plan_'+p.id]>G.day;
 const canTry=capable&&!more&&!wait&&!reason;
 const plan=adopt=>{
  if(planReadiness(a,r)||!adopt&&!canTry)return;
  const name=text(o.name,'Sky',18),cost=adopt?300:180;
  const run=()=>perform(a?'duet':'notes',adopt?'Adoption paperwork':'Discuss a family plan',.5,cost,()=>{
   if(planReadiness(a,r))return;
   if(!adopt){
    const chance=carrier.f.age<34?.81:carrier.f.age<40?.62:.34;
    if(rng(G.seed+G.day*371+p.f.age*12)(0,1)>chance){
     G.cool['plan_'+p.id]=G.day+2;advance(.5);msg('Family care','This try didn’t result in a pregnancy. Take time together before deciding whether to try again. No care fee was charged.');moodlet('sad','A little disappointed. We can give ourselves time.',5,34);toast('Not this time · check Messages.');return
    }
   }
   if(!spend(cost,adopt?'Adoption paperwork':'Family care'))return;
   const due=G.day+(adopt?3:21),arrival=due+(adopt?0:pick([-1,0,0,1])),parent=adopt?p.id:carrier.id;
   G.preg={name,start:G.day,due,arrival,parent,partner:parent===p.id?a?.id||'':p.id,adopt,visits:[],plan:'quiet',ready:false,comfort:0,help:0};
   if(a){changeRel(a,4,3);logMemory('Agreed to grow our family.','affectionate',a)}
   moodlet('affectionate','Our family is growing.',20,72,p,true);advance(.5);
   msg('Family care',(adopt?'Adoption approved · day ':'Your estimated due date is day ')+due+'. See Household → Family for next steps.');saveTimer=40;banner(adopt?'Adoption approved':'Expecting a baby','Family journal · '+name)
  },null,a);
  confirmBox(adopt?'Begin adoption?':'Try for a pregnancy?',adopt?'Spend $300 on the application. Arrival is in three city days.':'Both partners agree. This may take more than one try. $180 covers care on confirmation. Birth and postnatal services are billed separately.',run,adopt?'Apply':'Both agree')
 };
 const note=reason||(!a?'You can adopt as a single parent, or make a plan with your partner.':'“I’m ready to talk about a family. We should both be sure.”');
 return panel('Family planning',a?esc(p.f.name)+' & '+esc(a.f.name):'Household adoption',`${expectingLink()}<div class="note">${esc(note)}</div><hr>${input('Child’s name',o.name,v=>o.name=v,18)}<div class="stack">${choice('Apply for adoption','$300 · 3 city days',()=>plan(true),!!reason||G.cash<300)}${a?choice('Plan a pregnancy',!capable?'Different family capacities needed':more?'Pregnancy unavailable at this life stage':wait?'Revisit on day '+G.cool['plan_'+p.id]:'$180 on confirmation · about 21 days',()=>plan(false),!canTry||G.cash<180):''}</div><p>Family plans are opt-in. A city year is 28 days. Pregnancy unfolds over three trimesters and timing can vary. This is a game simulation, not a fertility prediction.</p>`,btn('Back',back,'fill'),'narrow','baby')
}
function familyMorning(){
 const v=G.preg,post=G.postnatal;
 if(post&&G.day>post.until){msg('Family care','Your new arrival has settled in. Daily care is in Household → Family.');G.postnatal=null}
 if(!v)return;
 const a=G.people[v.parent];if(!a||a.dead){G.preg=null;msg('Family care','The family plan is closed. Support is available through Health.');return}
 if(v.adopt)return;
 if([1,7,14].includes(G.day-v.start))msg('Mercy General','Prenatal care · '+a.f.name+'. A trimester visit is included. Come in during clinic hours.');
 if(G.day===v.due-2)msg('Family care','Your due date is approaching. Review your birth preferences and prepare your home.');
 if(G.flags.biology&&a.bio.stress>66&&v.comfort!==G.day-1)moodlet('worried','There’s a lot to prepare before the baby arrives.',6,39,a)
}
function parentalNeeds(a,h,sleep,home){
 const v=G.preg,post=G.postnatal,b=a.bio;if(sleep)return;
 if(v&&!v.adopt&&v.parent===a.id){
  const tri=trimester(v),rested=v.comfort===G.day;
  if(!home){b.pregTri=tri;changeNeed({energy:-h*.4,comfort:-h*.5,bladder:-h*.6},a)}
  if(!rested&&G.h<11&&tri===1&&mod(G.day+G.seed,3)!==0)changeNeed({comfort:-.92*h,water:-.41*h},a);
  if(!rested&&tri===3)b.load=cl(b.load+.46*h,0,100)
 }else if(post&&home&&post.help!==G.day&&G.h<6)changeNeed({energy:-h*(post.carrier===a.id?1.3:.62)},a)
}
function recordArrival(v){
 G.postnatal={name:v.name,carrier:v.adopt?'':v.parent,until:G.day+(v.adopt?2:4),help:0,leave:{}};
 if(v.ready)G.children.at(-1).care=100;
 const carrier=G.people[v.parent];if(!v.adopt&&carrier){carrier.bio.cycleOffset=mod(24-G.day,28);stress((v.plan==='support'?-8:-3)-v.visits.length*2,carrier);moodlet('tired','Recovering after birth. Time to ask for help.',22,52,carrier)}
 msg('Family care','Welcome, '+v.name+'. Open Household → Family for support and family leave.')
}
function pregnancyVisit(v){
 if(v!==G.preg||!checkupOpen(v)||!counterOpen(L[p.lot])||L[p.lot].template!=='clinic')return;
 const a=G.people[v.parent],tri=trimester(v);if(a.ward||a.down||a.dead)return toast('Wait for recovery before booking.');
 perform('notes',a===p?'Prenatal visit':'Care team consultation',.75,0,()=>{
  if(v!==G.preg||v.visits.includes(tri))return;v.visits.push(tri);stress(-12,a);if(a!==p)stress(-6);advance(.75);
  const t=['','Discussed fatigue, nutrition and home support.','Reviewed growth and made time for questions.','Talked through preferences for birth and recovery.'][tri];
  msg('Mercy General','Trimester '+tri+' · '+t);logMemory(t,'calm',a);toast('Visit complete · see Messages.','var(--green)');saveTimer=39
 })
}
function supportAtHome(mode){
 if(!atShelf())return openMap(homeId());const v=G.preg,post=G.postnatal;
 const prepare=mode==='ready',quiet=mode==='comfort',name=prepare?'Prepare a sleep space':quiet?'Supported rest':'Share family care';
 if(prepare&&(!v||v.ready)||quiet&&(!v||v.comfort===G.day)||!prepare&&!quiet&&(!post||post.help===G.day))return;
 const seat=quiet?closestFixture(['sofa','bed','bed2']):null;
 perform(quiet?(seat?'pauseRest':'breathe'):'babyPrep',name,quiet?.5:1,0,()=>{
  if(v!==G.preg||post!==G.postnatal)return;
  if(prepare){v.ready=true;skill('parenting',.43);stress(-10)}else if(quiet){v.comfort=G.day;const a=G.people[v.parent];changeNeed({comfort:23,energy:12},a);stress(-9,a);if(a!==p)changeNeed({social:10})}
  else{post.help=G.day;const c=G.children.at(-1);if(c)c.care=Math.min(100,c.care+24);skill('parenting',.32);for(const id of G.house){stress(-7,G.people[id]);changeNeed({energy:9},G.people[id])}}
  advance(quiet?.5:1);toast(name+' · done','var(--green)');saveTimer=38
 },seat)
}
V.expecting=()=>{
 const v=G.preg,post=G.postnatal,home=atShelf(),here=counterOpen(L[p.lot])&&L[p.lot].template==='clinic';
 let html='<p>No current family plan.</p>';
 if(v){
  const a=G.people[v.parent],tri=trimester(v),progress=familyProgress(v);
  html=`<div class="circle-card family-journal"><div class="between">${ic('baby',25)}${tag(v.adopt?'Adoption':'Trimester '+tri)}</div><strong>${esc(v.name)}</strong>${bar(v.adopt?'Placement':'Week '+Math.min(40,1+Math.floor(progress*40))+' / 40',progress*100,'#f3b483')}<p>${v.adopt?'Welcome day '+v.due:esc(a.f.name)+' · expected around day '+v.due+' (±1 day)'}</p></div>`;
  if(!v.adopt){
   html+=`<p>${['','Energy and appetite can change, particularly in the morning.','Energy may recover. Make space to talk about support.','Rest breaks and bathroom visits may be more frequent.'][tri]}</p><div class="box"><h3>Prenatal care</h3><div class="flex">${[1,2,3].map(i=>tag('T'+i+' · '+(v.visits.includes(i)?'Seen':tri===i?'Open':tri>i?'Past':'Later'),v.visits.includes(i)?'good':tri===i?'gold':'')).join('')}</div><p>One 45-minute visit each trimester is included. Partners can join a care discussion at the clinic.</p>${checkupOpen(v)?btn(here?'Check in · 45 min':'Find clinic',()=>here?pregnancyVisit(v):openMap('clinic'),'fill',false,'care'):''}</div>`;
   html+=select('Birth preferences',v.plan,{quiet:'Quiet room with the care team',support:'Care team & a support person'},x=>{v.plan=x;saveTimer=38})+`<p>Mercy General coordinates delivery and postnatal care automatically. Hospital charges apply.</p>`
  }
  html+=`<div class="stack">${tile('home','Prepare a sleep space',v.ready?'Prepared · better initial care':home?'1 hour · family preparation':'Go home to prepare',()=>supportAtHome('ready'),'',v.ready)}${!v.adopt?tile('moon','Plan a rest break',home?'30 min · comfort & energy':'Find home',()=>supportAtHome('comfort'),'',v.comfort===G.day):''}</div>`
 }else if(post){
  const leave=post.leave[p.id],job=p.job;
  html=`<div class="box"><b>Welcome, ${esc(post.name)}</b><p>Early mornings can be tiring. Share care and make time to recover. Family support runs through day ${post.until}.</p></div><div class="stack">${tile('baby','Share family care',home?'1 hour · recovery & infant care':'Go home to help',()=>supportAtHome('help'),'',post.help===G.day)}${job?tile('job','Family leave',leave?'Taken on day '+leave:'One excused weekday · 60% pay',()=>{if(post.leave[p.id]||job.last===G.day)return;post.leave[p.id]=G.day;job.last=G.day;transact(Math.round(careers[job.id][4]*(1+job.level*.5)*.6),'Family leave',true);redraw(true)},'',!!leave||!schoolDay()||job.last===G.day):''}</div>`
 }
 return panel('Family journal','Day '+G.day,html,btn('Back',back)+btn('Family',()=>show('house',{tab:'family'}),'primary',false,'people'),'narrow','baby')
};
