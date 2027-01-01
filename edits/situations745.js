// Fictional Palmera incident director. The resident decides whether to go
// ahead before contact. No hidden risk scores or police intent on the HUD.
function willing745(a,r,impulse){
 const h=r.life743;
 if(!h)return true;
 if(!h.crew&&r.restraint>.71&&r.temper<.49)return false;
 if(!h.crew&&h.child&&h.care<42&&impulse<.71)return false;
 if(h.stage>=2&&h.bond>77&&r.restraint>.54&&impulse<.65)return false;
 return !h.held
}
function profile745(a,area,near){
 const r=citizen(a),life=r?.life743,crew=life?.crew||memberFile(a)?.key,night=nightLife();
 const history=(life?.past??hash652(personKey(a))%8),neighbors=near.filter(v=>v!==a&&!v.gone&&!v.down&&dist(a,v)<8).length;
 const alerted=G.officers.some(v=>!v.gone&&!v.down&&sceneLot(v)===sceneLot(a)&&dist(v,a)<14&&aware(a,v,sceneLot(a),14));
 const resistance=cl((r?.restraint||0)*.36+Math.min(4,neighbors)*.046+(alerted?.65:0)+(life?.child?.08:0)+(r?.convictions||0)*.08,.05,.92);
 const group=crew&&crewTerritory(area)?.key===crew;
 const style=crew?history===5?'motor':'crew':r?.temper>.74?'volatile':history===5?'motor':history%3===0?'talk':'opportunist';
 return {style,crew,group,night,neighbors,alerted,resistance,impulse:cl(.31+(r?.temper||0)*.31+Math.max(0,(r?.stress||0)-32)*.003+(group?.11:0)+((r?.debt||0)>0?.045:0),0,.94)}
}
function weight745(t,s){
 const talk=/scam|fee|pass|charity|fraud/i.test(s.kind),force=/assault|attack|shove|robbery|demand/i.test(s.kind);
 let w=1;
 if(t.style==='motor')w=s.property||s.driverCar?2:.55;
 else if(t.style==='crew')w=s.partner||s.style==='rival'||s.property?1.92:.68;
 else if(t.style==='talk')w=talk?2.3:force?.36:.85;
 else if(t.style==='volatile')w=force?1.8:.86;
 else w=force?.58:1;
 if(s.victim&&t.crew&&recordOf(s.victim)?.life743?.crew===t.crew)return 0;
 return w*cl(1+t.impulse*.32-t.resistance*(force?1.27:.91),0,1.3)
}
function plan745(s,pool){
 const q=profile745(s.actor,s.area,pool);
 s.plan745={...q,wait:(s.style==='stalking'||s.style==='follow745'?1.9:.44)+q.resistance*.8,resolve:Math.random(),watch:0};
 s.actor.motion=0;s.actor.a=angle(s.actor,s.goal);s.actor.react='listen';s.actor.reactUntil=worldTime+s.plan745.wait
}
function consider745(s,dt){
 const a=s.actor,plan=s.plan745;if(!plan||s.stage!=='approach'||s.event)return false;
 const v=s.victim||(s.target?p:null),q=v||s.goal;
 if(!availableForScene(a)||sceneLot(a)!==p.lot||!G.flags.streetLife||p.down||!q||v&&v!==p&&!availableForScene(v)||p.armed||dist(a,q)>24){finishScene();return true}
 if(plan.wait>0){
  plan.wait-=dt;a.a=angle(a,q);a.motion=0;
  if(plan.wait<=0){
   const risk=profile745(a,s.area,[...people(),...(p.lot?guests:walkers)].filter(b=>sceneLot(b)===p.lot));
   if(plan.resolve<cl(risk.resistance-plan.impulse+.12,.04,.82)){
    citizen(a).next=now()+.75;finishScene();a.react='listen';a.reactUntil=worldTime+.8;return true
   }
  }
  return true
 }
 // Non-player victims get their own reaction time, with the same option
 // to step away. Being approached isn't itself a reportable offense.
 if(s.target||s.partner||s.driverCar||dist(a,q)>1.63)return false;
 if(!v&&!s.store)return false;
 const staff=s.store&&s.indoor?guests.find(b=>b!==a&&b.role==='Staff'&&!b.down&&!b.gone):null,b=v||staff;
 if(!b||!aware(a,q,p.lot,2.3))return false;
 if(!plan.watch){
  const r=citizen(b),force=/robbery|demand|Attack|Assault/i.test(s.kind),warn=force||biasIncident(s);
  plan.delay=warn?1.72:.68;plan.noticed=warn||Math.random()<.15+(r?.sense||0)*.39;
  s.resisted745=plan.noticed&&Math.random()<cl(.17+nerve662(b)*.4+(plan.neighbors>1?.13:0),0,.8);
  if(plan.noticed){
   b.pause=b.reactUntil=worldTime+plan.delay;b.a=angle(b,a);b.motion=0;b.react=s.resisted745?'boundary':'hands';b.shout=biasIncident(s)?'I asked you to stop.':s.resisted745?'Back up. I need help!':'Stay away from me.';
   a.shout=biasIncident(s)?'':force?'Give it to me!':'';a.react=warn?'talk':'reach';a.reactUntil=b.pause
  }
 }
 plan.watch+=dt;a.motion=0;a.a=angle(a,q);
 return plan.watch<plan.delay
}
function remember745(a,source,label){
 const r=citizen(a);if(!r)return;
 r.stress=cl(r.stress+12,0,100);r.grace=Math.max(r.grace||0,now()+9);
 a.memory='I’m still shaken by what happened.';
 if(knownActor(a)){moodlet('worried',label+' · I needed help.',8,58,a,true);if(source===p)cancelDates(a)}
}
function loss745(s,e,b,k){
 const r=citizen(b);if(s.resisted745||r.bare662>now()){e.loss=0;return}
 const bag=/bag theft|distraction/i.test(s.kind),m=bag&&b.f&&pockets550(b),to=bag&&pockets550(s.actor),item=m&&keys550(m)[0];
 if(item&&to&&!to.home&&usedSpace(to.bin)+liters(item)<=to.cap){
  m.bin[item]--;to.bin[item]=(to.bin[item]||0)+1;e.loss=0;b.memory='I lost my '+ITEMS[item][0].toLowerCase()+'.';return
 }
 const amount=/wallet/i.test(s.kind)?Math.min(95,cashOn(k)):int(rnd(8,32));
 e.loss=civilSpend(k,amount);civilEarn(e.actorKey,e.loss);
 if(/wallet/i.test(s.kind))r.bare662=now()+48
}
function till745(staff,who,l){
 const r=citizen(staff);if(!r||G.cool['close745_'+l.id]>now())return false;
 return Math.random()<cl(.33+(r.stress-25)*.004+(who.armed?.11:0)+(.5-nerve662(staff))*.47,.12,.74)
}
function draw745(l,cap){
 const paid=Math.max(1,Math.round(cap*rnd(.24,.76)));G.cool['close745_'+l.id]=now()+12;
 const business=G.town.business?.[l.id];if(business&&typeof business.till==='number'){
  const loss=Math.min(paid,business.till);business.till-=loss;return loss
 }
 return paid
}
function counter745(s,e){
 const desk=s.store,staff=s.indoor&&guests.find(a=>a!==s.actor&&a.role==='Staff'&&!a.down&&!a.gone);
 if(staff){remember745(staff,s.actor,s.kind);e.victimKey=personKey(staff);staff.shout='Call for help!';staff.react='hands';staff.reactUntil=worldTime+3}
 const agrees=staff?till745(staff,s.actor,desk):s.remote&&Math.random()<.3;
 e.loss=!s.resisted745&&agrees?draw745(desk,125):0;
 if(e.loss)civilEarn(e.actorKey,e.loss);else s.actor.react='boundary'
}
function ally745(s){
 if(!biasIncident(s))return null;
 return (p.lot?guests:walkers).find(b=>b!==s.actor&&!b.gone&&!b.down&&!b.ride&&!b.dead&&!minor662(b)&&!unavailable(b)&&sceneLot(b)===p.lot&&dist(b,p)<7&&aware(b,p,p.lot,7)&&recordOf(b)?.restraint>.58&&(b.f?.gender===p.f.gender||recordOf(b).life743?.past===7))
}
function opening745(s){
 if(!physical530(s)||s.stage!=='decision'||s.speaking112)return false;
 const gap=mod(s.age,3.8),span=calm95.matches?2.1:cl(.62+readiness()*.006+p.skills.body*.018,.64,1.48);
 return gap>.63&&gap<.63+span
}
function distance745(from){
 if(p.ride||p.down||exchange||!from||sceneLot(from)!==p.lot)return;
 const direct=angle(from,p);
 for(const offset of [0,.73,-.73]){
  const dest=localPoint({...p,a:direct+offset},0,1.91);
  if(canStand(dest,.32,p.lot)&&footSegment(p,dest,p.lot)){walkTarget=dest;break}
 }
}
// Fictional eligibility rules, not a statement of any jurisdiction's laws.
function review745(t){
 if(t!==2)return '';
 if(p.f.age<21)return 'Palmera city licenses require age 21.';
 if(!has652('id'))return 'Bring your physical resident ID to the counter.';
 if(inFacility()||G.surrender||p.ward||p.down)return 'Unavailable in custody or care.';
 if(!steady745())return 'Come back when rested and unimpaired.';
 if(G.civic.cases.some(c=>c.key===personalId()&&c.stage!=='closed'&&c.time>0))return 'Resolve your open court case first.';
 return ''
}
function steady745(){return bac341(p)<.08&&p.bio.stamina>3&&(!G.flags.biology||p.need.energy>4)}
function shake745(k){
 const wear=parts548[k]?item548(k).wear:100;
 return cl((100-readiness())*.0015+Math.max(0,40-wear)*.003+(p.bio.stress>68?.053:0),0,.31)
}
function condition745(){
 const ready=steady745(),calm=readiness()>=52&&p.bio.stress<69;
 return `<section class="box"><div class="between"><b>Composure</b>${tag(!ready?'Impaired':calm?'Steady':'Shaken',!ready?'bad':calm?'good':'gold')}</div><p>${!ready?'Rest before using equipment.':calm?'You feel in control.':'Fatigue, stress and injury can affect your reactions.'} A permit doesn’t excuse threats or force. When someone grabs you, a brief opening can help you break away.</p></section>`
}
function debug745(quick){
 const s=scene,t=s?.plan745;
 return group371('Encounter decisions',s?esc(s.kind)+' · '+esc(s.stage):'No active encounter',timeFact('Readiness',steady745()?'Steady':'Impaired')+timeFact('Permit review',review745(2)||'No extra restrictions')+(t?timeFact('Disposition',t.style)+timeFact('Phase',t.wait>0?'Considering':opening745(s)?'Opening':s.stage):'')+action371(quick('Regain composure',()=>{p.bio.stamina=92;p.bio.stress=10},'heart')))
}
