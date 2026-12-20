// Bottle contents travel with the actual item, including in storage and on import.
const refillable=()=>bottleStages.slice(0,3).find(k=>G.inv[k]>0),drinkable=()=>bottleStages.slice(1).find(k=>G.inv[k]>0);
function refillLink(f){
 const key=refillable(),have=key||G.inv.sportFull;
 return have?btn(key?'Refill sports bottle · 750 mL':'Sports bottle full',()=>refillSports(f,key),'fill',!key||f.condition<=0,'water'):btn('Find a sports bottle',()=>openMap('market'),'fill',false,'bag')
}
function tapLinks(f){return btn('Drink tap water',()=>drinkHere(f),'small',false,'water')+(refillable()?btn('Refill bottle',()=>refillSports(f),'small',false,'water'):'')}
function bottleButtons(k){
 const sink=closestFixture(['sink']),has=k!=='sportBottle';
 return `<div class="flask-btns">${has?btn('Drink',()=>useItem(k),'small primary',false,'water'):''}${k==='sportFull'?'':btn(sink?'Refill':'Find sink',()=>sink?refillSports(sink,k):openMap(homeId()),'small',false,sink?'water':'pin')}</div>`
}
function flaskMesh(x,y,z,u){
 cylinder(x,y-.135,z,.077,.226,'#1d536e',10,.077);cylinder(x,y-.111,z,.078,.031+.129*cl((u-.22)*1.68,0,1),'#6be2d7',10,.078);
 cylinder(x,y+.091,z,.076,.034,'#53bdb7',10,.044);if(u>.78||u<.17)cylinder(x,y+.125,z,.055,.027,'#262f51',10)
}
function refillSports(f,k=refillable()){
 if(!k||!G.inv[k]||k==='sportFull'||!p.lot||!roomFurniture().includes(f)||f.k!=='sink'||f.condition<=0)return;
 perform('refill','Refill sports bottle',1/30,0,()=>{
  if(!stationAvailable(f)||!G.inv[k])return toast('Bring the bottle with you.');
  G.inv[k]--;G.inv.sportFull=(G.inv.sportFull||0)+1;
  advance(1/30);Sound.play('action');toast('Bottle refilled · 750 mL · 3 drinks','var(--green)')
 },f)
}
function sipBottle(k,bag=G.inv,c=null){
 const i=bottleStages.indexOf(k);if(!i||i<0||!bag[k]||c&&!canReachCar(c))return;
 const after=bottleStages[i-1];bag[k]--;bag[after]=(bag[after]||0)+1;
 changeNeed({water:32,bladder:-4});itemHands('water');Sound.play('action');saveTimer=38;
 if(current())redraw(true);toast('250 mL · '+(i===1?'Empty · refill at a sink':(i-1)*250+' mL left'))
}
const fitnessPlans={
 squat:['Bodyweight circuit','Squats, active rests and stretches','body','',25],
 yoga:['Mobility flow','Side stretches and breathing','heart','',20],
 weights:['Strength sets','Controlled curls and recovery','body','weights',45],
 bike:['Indoor intervals','Steady riding with a faster middle block','cycle','bike',30],
 dance:['Dance cardio','Footwork and rhythm with a cooldown','music','',35]
};
const effortNames=['','Easy','Steady','Hard'];
const trainingLog=()=>G.modern.activities.filter(v=>v.who===p.id);
function recordExercise(name,h,effort){G.modern.activities.push({name,day:G.day,who:p.id,effort,minutes:Math.round(h*60)});G.modern.activities=G.modern.activities.slice(-24)}
function trainingLink(k='squat'){return tile('body','Guided training','Plan a session · '+trainingLog().reduce((n,v)=>n+(v.day===G.day?v.minutes:0),0)+' min today',()=>show('fitness',{kind:k}))}
function trainingState(k,level){
 const b=p.bio,def=fitnessPlans[k],l=L[p.lot],gym=l?.template==='gym',cost=gym?18:0,minutes=def[4]+(level-2)*5,spot=closestFixture([def[3]||'yoga']);
 const reason=car()||p.q.length||inFacility()||G.heat||G.rideJob||inSurf()||G.surrender||exchange||deciding()?'Finish your current activity':needsCrutches(p)||p.ward||careOf(p)||b.injury>=3?'Rest until you recover':def[3]&&!spot?'Equipment needed':!p.lot&&!nearbyTrainingSpot()?'Visit a park or train indoors':l&&!holdsKey(l.id)&&l.id!==homeId()&&!gym&&l.id!=='recreation'&&!spot?'Train at home, in a park or at a gym':G.flags.biology&&(b.load>87||b.sore>6||b.stamina<9)?'Rest and recover first':G.flags.biology&&level===3&&(b.load>52||b.sore>2.2||b.nutrition<27||b.injury>0)?'Ease up or recover first':G.flags.motives&&(p.need.water<14||p.need.energy<14)?'Drink water and rest first':l&&gym&&(!serviceOpen(l)||G.h+minutes/60>l.hours[1])?'Not enough time before closing':G.cash<cost?'Not enough cash':'';
 return {reason,def,cost,minutes,spot:k==='squat'||k==='dance'?null:spot,location:l?.n||district(p.x,p.z)}
}
function nearbyTrainingSpot(){return places.find(l=>['park','southpark','north','courtyard','flagField','diamonds','lotusWalk','ridge','kitePark'].includes(l.id)&&dist(p,l)<29)}
V.fitness=o=>{
 const log=trainingLog(),last=log.at(-1),total=log.filter(v=>v.day>=G.day-6).reduce((n,v)=>n+v.minutes,0),b=p.bio;
 const k=o.kind||'squat',level=o.level||2,st=trainingState(k,level),a=st.def,tab=o.tab||'plan';
 const meterBar=`<div class="fit-strip"><div><small>LAST 7 DAYS</small><strong>${total} <span>min</span></strong><small>${last?'Last · '+esc(last.name):'No activity recorded'}</small></div><div class="fit-circle" style="--fit:${Math.round(b.fitness)*3.6}deg"><b>${Math.round(b.fitness)}</b><small>FITNESS</small></div></div>`;
 const tabsRow=tabs({plan:'Train',diary:'Training log'},tab,n=>{o.tab=n;redraw()});
 const history=log.slice().reverse().map(v=>`<div class="listrow"><div><b>${esc(v.name)}</b><small>Day ${v.day} · ${effortNames[v.effort]}</small></div>${tag(v.minutes+' min','green')}</div>`).join('');
 const fields=tab==='diary'?history||'<div class="note">Complete a guided workout or field session to start your log.</div>':`<div class="training-plan">${select('Session',k,Object.fromEntries(Object.entries(fitnessPlans).map(([key,v])=>[key,v[0]])),v=>{o.kind=v;redraw(true)})}<p>${a[1]} · ${st.minutes} min</p><div class="actions">${[1,2,3].map(i=>btn(effortNames[i],()=>{o.level=i;redraw(true)},'grow '+(level===i?'selected':''))).join('')}</div><div class="box">${bar('Stamina',b.stamina)}${bar('Hydration',p.need.water)}${bar('Exertion',b.load,colorNeeds(100-b.load))}<div class="between"><small>${b.sore>0?'Muscle soreness · '+durationText(b.sore/1.44)+' of rest':'No muscle soreness'}</small>${drinkable()?btn('Drink',()=>sipBottle(drinkable()),'small',false,'water'):closestFixture(['sink'])?btn('Drink tap water',()=>drinkHere(closestFixture(['sink'])),'small',false,'water'):''}</div></div><p>${esc(st.location)} · ${st.cost?money(st.cost):'Free'}${st.reason?'<br><b class="gold">'+st.reason+'</b>':''}</p><div class="actions">${btn('Find gym',()=>openMap('gym'),'small',false,'pin')}${btn('Recreation center',()=>openMap('recreation'),'small')}${btn('Ballpark',()=>openMap('diamonds'),'small')}${btn('Football',()=>openMap('flagField'),'small')}</div></div>`;
 return panel('Fitness',esc(p.f.name)+' · Day '+G.day,meterBar+tabsRow+fields,tab==='diary'?btn('Back',back,'fill'):btn('Simulate',()=>beginExercise(k,level,true),'grow',!!st.reason,'clock')+btn('Start session',()=>beginExercise(k,level,false),'primary grow',!!st.reason,a[2]),'narrow','body')
};
function beginExercise(k,level,quick){
 const x=trainingState(k,level),h=x.minutes/60;if(x.reason)return toast(x.reason);
 guardTime(h,()=>{
  const st=trainingState(k,level);if(st.reason)return toast(st.reason);
  const name=x.def[0],v={category:'fitness',training:k,outdoors:!p.lot,level,effort:level,title:name,seconds:13+level*3,speaker:'Training · set 2 of 3',choice:['Keep pace',level===1?'Build pace':'Take it easier'],replies:['Pace held. One set left.',level===1?'A little faster for the last set.':'A longer recovery before the last set.'],detail:'How does that feel? Stamina '+Math.round(p.bio.stamina)+'% · hydration '+Math.round(p.need.water)+'%.'};
  const finish=()=>{
   if(st.cost&&!spend(st.cost,name))return;
   const b=p.bio,effort=(level+v.effort)/2,load=(k==='yoga'?5:13)*h*effort,quality=cl(.8+(b.nutrition-b.load)/200,.54,1.19);
   if(G.flags.biology){b.fitness=cl(b.fitness+h*effort*1.59*quality,0,100);b.load=cl(b.load+load,0,100);b.sore=cl(b.sore+(k==='yoga'?-.8:load*.108),0,12);b.stamina=cl(b.stamina-load*.88,0,100)}
   if(G.flags.motives)changeNeed({energy:-load*.67,water:-load*.69,hygiene:-load*.76,fun:18,comfort:k==='yoga'?18:-6});
   skill('body',.42*h*effort*quality);if(k==='dance')skill('art',.14);stress(k==='yoga'?-18:-9);wish('exercise');recordExercise(name,h,Math.round(effort));
   moodlet('energized',name+' · '+x.minutes+' minutes.',3,34);banner('Session complete',x.minutes+' min · '+effortNames[Math.round(effort)]+' · '+Math.round(b.fitness)+' fitness');saveTimer=39
  };
  if(quick){closeAll();advance(h);if(!G.over&&p.hp>0)finish();return}
  livedStep(k,name,h,st.cost,st.spot,v,finish)
 })
}
function adjustTraining(v){if(v.answer===1)v.effort=v.level===1?2:v.level-1}
function sessionPhase(q){const u=q.elapsed/q.total;return u<.12?0:u<.32?1:u<.36?2:u<.58?3:u<.65?4:u<.88?5:6}
function exercisePose(q){const v=q.live,s=sessionPhase(q);if(v.training==='bike')return 'bike';return s%2?v.training:s===0||s===6?'breathe':'pauseRest'}
function trainingLabel(q){const v=q.live,s=sessionPhase(q);return (s===0?'Warm up':s===6?'Cool down':s%2?'Set '+(s+1)/2+' of 3':'Recover')+' · '+effortNames[v.effort]}
function coachCue(q){
 const v=q.live,s=sessionPhase(q),move={bike:'Steady cadence',weights:'Lift and lower',yoga:'Move with your breath',squat:'Squat and rise',dance:'Follow the beat'}[v.training];
 return [v.title,s===0?'Warm up · get ready':s===6?'Cool down and breathe':s%2?move+' · '+spanLabel(q.duration*(1-q.elapsed/q.total))+' left':'Rest between sets',[]]
}