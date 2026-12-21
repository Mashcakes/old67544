// Strength comes from a history of activity and ongoing conditioning. Neither
// identity nor clothing type assigns a victim role. Risk never guarantees an event.
function armStrength(a=p){
 const b=a.bio,base=trainingLevels[a.f.training]?.[2]??18;
 return cl(Math.round(base+b.fitness*.5+a.skills.body*2.8+(trait('athlete',a)?6:0)),5,100)
}
function streetCondition(a=p){
 const b=a.bio,condition=G.flags.biology?cl(readiness(a)*.42+b.stamina*.26+a.hp*.18+(100-b.stress)*.14-b.sore*1.2-b.injury*1.7,0,100):a.hp;
 const awareness=cl(condition*.76+a.skills.logic*2.4,0,100);
 const presence=cl(armStrength(a)*.56+condition*.32+9+(a.f.height-1)*126,0,100);
 return {presence,awareness,condition}
}
function streetRisk(area=district(outside().x,outside().z)){
 const nearby=people().filter(a=>a!==p&&!unavailable(a)&&aware(a,p,p.lot,8));
 const friend=nearby.find(a=>G.house.includes(a.id)||relation(a.id).trust>=32);
 const crowd=nearby.length+(p.lot?guests:walkers).filter(w=>!w.gone&&!w.dead&&!w.down&&dist(w,p)<9).length;
 const {presence,awareness}=streetCondition(),home=crewOf(),zone=crewTerritory(area);
 const rival=!!(home&&zone&&home!==zone),late=G.h>=21||G.h<5;
 const publicPlace=p.lot?canHaveTheft(L[p.lot])&&!G.access?.forced:!inSurf()&&!surf.rescue;
 const exposure=(late?1.14:.91)*(friend?.62:1)*cl(1.08-crowd*.052,.71,1.08)*(p.lot?.58:1)*(rival?1.25:home&&home===zone?.8:1);
 const personal=cl(exposure*(1.6-presence*.011-awareness*.003)+Math.min(.2,stockTotal(memberFile())*.033),.18,2);
 const index=publicPlace&&!car()&&G.flags.streetLife?areaWeight(area)*personal:0;
 return {index,personal,friend,presence,awareness,late,rival,crowd,label:!G.flags.streetLife?'Disabled':!index?'Sheltered':index<.25?'Very low':index<.52?'Low':index<1.18?'Moderate':index<1.8?'Elevated':'High'}
}
function safetyBrief(){
 const r=streetRisk(),area=district(outside().x,outside().z);
 let detail=r.friend?'With '+esc(shortName(r.friend)):r.crowd>3?'Busy surroundings':r.crowd?'People nearby':'Quiet surroundings';
 return `<div class="box safety-brief"><div class="between"><b>${ic('eye',16)} Personal risk</b>${tag(r.label,r.index>=1.18?'bad':r.index>.52?'gold':'good')}</div><p>${esc(area)} · ${r.late?'Late hours':'Day & evening'} · ${detail}${r.rival?' · Rival territory':''}</p><small>Location, company, health and the situation all matter. Strength and stature affect confrontations more than scams.</small></div>`
}
const personalTypes={
 grab:['Bag snatch','Someone reaches for your bag.','Keep hold of it','Pulling away takes stamina.'],
 bill:['Cash demand','A stranger blocks your path. “Empty your pockets.”','Talk them down','Charisma and composure matter.'],
 scam:['Ticket scam','“Two tickets for tonight, cash only.” The print looks wrong.','Question the offer','Check their story before paying.'],
 hustle:['Bogus fee','A stranger claims you owe a fee for walking through.','Challenge the charge','Stay calm and ask for proof.'],
 short:['Short-change scam','“You dropped this bill. Could you break it for me?” Something feels off.','Look at the bill','Check the amount and ask the staff.'],
 rival:['Rival intimidation','“You’re with the other crew. You owe us for being here.”','Defuse the situation','Standing and charisma matter.'],
 cargo:['Supply theft','Someone tugs at the package under your arm.','Keep hold of the package','Your balance and strength matter.']
};
function ambientKind(l,vehicle=false){
 if(vehicle)return pick(['Vehicle vandalism','Vehicle break-in','Paint damage']);
 if(l){if(l.template==='warehouse')return pick(['Cargo theft','Freight fraud','Stolen stock']);
  if(l.template==='club')return pick(['Ticket fraud','Property damage','Cash theft']);
  if(['cafe','diner'].includes(l.template))return pick(['Unpaid bill','Till theft','Bag theft']);
  return pick(['Shoplifting','Shoplifting','Till theft','Retail fraud','Stolen stock'])}
 return pick(['Bag theft','Pickpocketing','Wallet theft','Distraction theft'])
}
function startStreetContact(area,visitor=null){
 if(!!p.lot!==!!visitor||car()||p.q.length||inSurf()||surf.rescue||presentPlan()||G.local.log.some(e=>e.player&&e.pending))return false;
 const risk=streetRisk(area),m=memberFile(),key='street_'+p.id;
 const eligible=!(G.cool[key]>now())&&worldTime>20&&risk.index>0;
 const mark=eligible&&Math.random()<cl(.13+.15*risk.index+.135*risk.personal,.14,.73);
 const vehicle=mark&&!visitor&&G.cars.find(c=>c.own&&!c.ai&&!c.removed&&!c.stored&&!c.flooded&&abs(c.s)<.4&&dist(c,p)<16&&dist(c,p)>3&&clearLine(p,c,.12));
 if(mark&&vehicle&&Math.random()<.25){
  const goal=freeFoot(sideSpot(vehicle,1));if(dist(goal,p)>19)return false;
  scene={actor:sceneWalker(goal,2.2),property:vehicle,stage:'approach',owner:p.id,age:0,goal,kind:'Vehicle vandalism',area,event:null};G.cool[key]=now()+4;return true
 }
 if(mark){
  const options=visitor?['short','grab',L[p.lot].template==='club'?'scam':'short']:['grab','bill','scam','hustle'];
  if(!visitor&&risk.late)options.push('bill','grab');
  if(risk.presence<46)options.push(visitor?'grab':pick(['bill','grab']));
  if(risk.awareness<45||risk.presence>73)options.push(visitor?'short':pick(['hustle','scam']));
  if(!visitor&&risk.rival)options.push('rival','rival');if(stockTotal(m))options.push('cargo');
  const last=G.cool['last_'+p.id],style=pick(options.filter(k=>Object.keys(personalTypes).indexOf(k)!==last));
  const passer=visitor||walkers.find(w=>availableCivilian(w)&&!w.guestWalker&&!w.memory&&dist(p,w)>2.3&&dist(p,w)<7.5&&clearLine(w,p,.23));
  const actor=passer||sceneWalker(p,pick([-2.8,2.8]));if(!passer&&(!clearLine(actor,p,.23)||dist(actor,p)>10)){walkers.pop();return false}
  actor.path=null;actor.target=null;
  if(incoming)forgetHello();
  scene={actor,indoor:p.lot,stage:'approach',age:0,goal:coords(p),area,kind:personalTypes[style][0],target:p.id,style,loss:int(rnd(11,44)),event:null};return true
 }
 if(visitor)return false;
 if(Math.random()<cl(.13+areaWeight(area)*.075,.12,.35)){
  const goal=[0,.8,-.8,1.6].map(v=>localPoint({...p,a:camYaw+v},1,6.1)).find(q=>canStand(q,.51)&&clearLine(p,q,.3));if(!goal)return false;
  const buyer=sceneWalker(goal,-1.2);Object.assign(buyer,goal);buyer.motion=0;
  const actor=sceneWalker(buyer,2);buyer.a=angle(buyer,actor);
  scene={actor,partner:buyer,stage:'approach',age:0,goal:coords(buyer),kind:pick(['Illicit exchange','Stolen goods sale','Counterfeit sale']),area,event:null};return true
 }
 return false
}
function approachTarget(s,dt){
 const a=s.actor,d=dist(a,p);
 if(p.id!==s.target||p.ride||p.lot!==s.indoor||G.heat||G.rideJob||exchange||G.accident||inSurf()||surf.rescue||!G.flags.streetLife||now()-(s.at??now())>1.5){finishScene();return}
 if(s.stage==='approach'){
  if(d>13||s.age>6){finishScene();return}
  if(d>1.74||!aware(a,p,p.lot,2)){walkToward(a,p,dt,p.lot?1.8:3.25,1.2);a.moving=a.motion;return}
  s.stage='decision';s.age=0;s.at=now();s.goal=coords(p);walkTarget=null;
  a.moving=a.motion=0;a.a=angle(a,p);a.react='talk';a.reactUntil=worldTime+13;
  if(rate>1)rate=1;
  G.cool['street_'+p.id]=now()+rnd(3.5,5);G.cool['last_'+p.id]=Object.keys(personalTypes).indexOf(s.style);
  if(incoming)forgetHello();hudTimer=0;Sound.play('alert');return
 }
 if(s.stage==='decision'){
  if(d>3.9||s.age>=13){respondTarget('leave');return}
  a.a=angle(a,p);if(d>2.2)walkToward(a,p,dt,.8,1.8);else a.motion=0;a.moving=a.motion
 }
}
function deciding(){return !!(scene?.target===p?.id&&scene?.stage==='decision')}
function renderDecision(){
 const s=scene,box=$('incoming');if(!deciding())return;
 if(box.hidden||lastHello!==s){
  lastHello=s;
  box.hidden=false;box.className='glass in-danger';box.innerHTML=`${portrait(s.actor)}<div class="grow"><header><b>${s.kind}</b><small>${esc(s.area)}</small></header><p>${personalTypes[s.style][1]}</p><div class="flex"><button class="reply" data-key="v">${touchMode()?'Respond':'V · Respond'}</button><button data-key="9">Call for help</button></div></div><i></i>`
 }
 box.lastElementChild.style.width=cl((13-s.age)/13*100,0,100)+'%'
}
V.streetDecision=()=>{
 if(!deciding())return V.reports({tab:'local'});
 let s=scene,a=personalTypes[s.style],r=streetRisk(),give=s.style==='cargo'?'Give up one lot':s.style==='grab'?'Let the bag go':'Hand over '+money(Math.min(s.loss,G.cash));
 return panel(a[0],esc(s.area)+' · '+clock(G.h),`<div class="incident-lead">${portrait(s.actor)}<div><b>${esc(shortName(s.actor))}</b><span>Stranger</span></div></div><div class="speech">${a[1]}</div><div class="stack">${choice('Call for help','Give a statement',()=>respondTarget('report'))}${choice(a[2],a[3],()=>respondTarget('talk'))}${choice('Move away',s.style==='grab'||s.style==='cargo'?'Risk losing something':'End the encounter',()=>respondTarget('leave'))}${choice(give,s.style==='short'?'Make change':s.style==='scam'?'Buy tickets':'Avoid a confrontation',()=>respondTarget('give'),s.style!=='cargo'&&!G.cash)}</div><p>${r.friend?esc(shortName(r.friend))+' is close by. ':''}Only cash and belongings you carry are at risk.</p>`,btn('Back',back,'fill'),'narrow','shield')
};
function respondTarget(reply){
 if(!deciding())return;
 if(current()?.id==='streetDecision')closeAll();
 const s=scene,r=streetRisk(s.area),m=memberFile(),grab=s.style==='grab'||s.style==='cargo',fraud=['scam','short','hustle'].includes(s.style);
 const social=cl(.32+p.skills.social*.04+r.awareness*.0031+(r.friend?.12:0)+(s.style==='rival'?(m?.rep||0)*.0025:0),.25,.95);
 const odds=grab?cl(.23+r.presence*.0064+(r.friend?.12:0),.24,.95):fraud?cl(.5+r.awareness*.004,.5,.96):social;
 const loss=reply==='give'||reply==='talk'&&Math.random()>odds||grab&&reply!=='talk'&&Math.random()>(reply==='report'?.61:.4)+r.presence*.003;
 let v=0,item=-1,hurt=false;
 if(loss&&s.style==='cargo'&&stockTotal(m)>0){item=m.goods.findIndex(q=>q>0);m.goods[item]--;crewHistory(m,'Lost one '+syndicates[item].special+' in '+s.area+'.')}
 else if(loss){v=Math.min(s.loss,G.cash);if(v)spend(v,'Street incident · '+s.area)}
 if(grab&&reply!=='give'){
  p.bio.stamina=Math.max(0,p.bio.stamina-(reply==='talk'?10:5));
  if(loss&&G.flags.biology&&Math.random()<.29){p.bio.injury=Math.max(p.bio.injury,2.8);p.hp=Math.max(1,p.hp-3);hurt=true}
 }else if(reply==='talk')skill(fraud?'logic':'social',.14);
 const status=item>=0?'Lost one lot':v?'Lost '+money(v):'Nothing taken';
 const a=s.actor,level=fraud?1:2,statements=observeCrime(a,level,{npc:a});
 if(s.indoor)G.cool['storeEvent'+s.indoor]=G.day;
 s.event=logDispatch(s.kind,L[s.indoor]||a,{level,statements,local:true,witnessed:true,target:p.id,loss:v,lostItem:item,affiliation:m?.key||'',suspect:a.wid??-1});
 s.age=0;s.stage='take';a.motion=a.moving=0;a.a=angle(a,p);a.react=loss?'reach':'talk';a.reactUntil=worldTime+1;
 stress(v||item>=0?16:7);changeNeed({comfort:hurt?-16:-5});moodlet('worried',s.kind+' in '+s.area+'. '+status+'.',loss?7:3,loss?60:42,p,true);
 recordCase('Personal incident',s.kind,status+' · '+s.area);
 queueReport(s.event);if(reply==='report')reportScene();
 if(r.friend&&statements.some(x=>x.id===r.friend.id)){stress(-5);changeRel(r.friend,4);relation(r.friend.id).memories++;msg(r.friend.f.name,'I saw what happened. I’m here if you want to talk.')}
 $('incoming').hidden=true;lastHello='';
 banner(s.kind,status+(hurt?' · Minor bruise':reply==='report'?' · Reported':' · See Fines & reports'),2400);hudTimer=0;saveGame(AUTO,true)
}
function recoveredProperty(e,caught){
 if(!caught||!e.target||e.returned)return;
 const m=G.network.members[e.target];e.returned=true;
 if(e.loss>0){transact(e.loss,'Recovered cash');e.status+=' · '+money(e.loss)+' returned'}
 if(e.lostItem>=0&&m&&e.affiliation===m.key&&stockTotal(m)<12){m.goods[e.lostItem]++;e.status+=' · lot returned'}
}
function priorIncident(e){
 if(!e||e.target!==p.id||e.playerReport||now()>e.at+24||e.player)return;
 if(scene?.event===e&&witnessPrompt()){reportScene();redraw();return}
 e.playerReport=true;e.known=true;G.local.reported++;
 e.statements.push({id:p.id,name:p.f.name,call:true,person:true,filed:true,unit:false,vehicle:false});
 if(!e.reported){for(let s of e.statements)if(s.id!==p.id)callingPose(s,false);queueReport(e)}else if(!e.outcome&&!e.returned){e.status='New victim statement · case under review';e.outcome=now()+.75}
 recordCase('Statement',e.kind,'Reported to the city');toast('Your statement was received.');redraw(true)
}
function personalReports(){
 const cases=G.local.log.filter(e=>e.target===p.id).slice(-4).reverse();
 if(!cases.length)return '';
 return `<h3>Your incidents</h3><div class="stack">${cases.map(e=>{
  const loss=e.loss?money(e.loss)+' taken':e.lostItem>=0?'One lot taken':'';
  return `<div class="box"><div class="between"><b>${esc(e.kind)}</b>${tag(dayStamp(e.at))}</div><p>${esc(e.area)}${loss?' · '+loss:''}<br>${esc(e.status)}</p>${!e.playerReport&&!e.returned&&now()<=e.at+24?btn(e.reported?'Add statement':'Report incident',()=>priorIncident(e),'small',false,'phone'):''}</div>`
 }).join('')}</div>`
}
function recentShock(a){
 if(!knownActor(a)||!relation(a.id).met||relation(a.id).trust<18)return null;
 const e=G.local.log.findLast(x=>x.target===p.id&&now()-x.at<24);
 return e&&G.cool['care_'+p.id]!==e.id?e:null
}
function comfortAction(a){
 const e=recentShock(a);if(!e)return '';
 return choice('Talk about what happened','Ask for support',()=>{G.cool['care_'+p.id]=e.id;stress(-14);changeNeed({social:16,comfort:10});changeRel(a,4);relation(a.id).memories++;closeAll();advance(.33);moodlet('calm','Talked to '+shortName(a)+' about '+e.area+'.',5,62,p,true);msg(a.f.name,'Thanks for telling me. I’ll check in on you later.')})
}
function streetDetails3(){
 if(!scene?.partner||scene.stage!=='take'||p.lot)return;
 const a=scene.actor,b=scene.partner,t=cl(scene.age/1.18,.1,.9);tr(mix(a.x,b.x,t),mix(a.z,b.z,t),angle(a,b));box(0,1.06,0,.37,.17,.25,'#bf8051');box(0,1.074,0,.068,.17,.26,'#f0d89e');tr()
}
