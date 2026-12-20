function identityNote(f){
 const gender=genderOf(f),hint=f.gender==='woman'?'Being talked over at work or getting unwanted attention can affect trust.':f.gender==='man'?'Pressure to hide pain or ignore boundaries can affect well-being.':'People may make assumptions or disregard your pronouns.';
 return `<b>${esc(gender)} · ${esc(pronOf(f))}</b><br>${hint} Bias is a choice other people make, not a trait of your character. Identity never determines strength or criminality. Set needs and story preferences in Life &amp; family.`
}
const supportKinds={bias:'Sexist remark',control:'Pressure for access',pressure:'Unwanted pressure',belittle:'Dismissive behavior',outing:'Privacy boundary'};
const silenced=a=>!!(a&&a.id&&a!==p&&G?.people?.[a.id]===a&&G.rels[[p.id,a.id].sort().join(':')]?.muted);
const unreadConcerns=()=>G.civic.alerts.filter(t=>t.owner===personalId()&&!t.closed).length;
const hasBuddy=()=>{let r=recordOf(p),a=G.people[r?.trusted];return r?.check>now()&&!!a&&!a.ward&&!a.dead&&!detained(a)&&!silenced(a)};
const concernPeople=()=>people().filter(a=>a!==p&&!unavailable(a)&&!guarded(a)&&relation(a.id).met&&relation(a.id).trust>=18);
function checkInChoice(a){return concernPeople().includes(a)?choice('Ask '+esc(shortName(a))+' to check in',hasBuddy()?'Change trusted contact':'Stay in touch for 4 hours',()=>buddyCall(a)):''}
function buddyCall(a){
 const r=recordOf(p);if(!a||a.dead||silenced(a))return;r.trusted=a.id;r.check=now()+4;r.friend=a.id;changeRel(a,2);stress(-7);if(incoming)forgetHello();msg(a.f.name,'I’ll check in at '+clock(mod(G.h+4,24))+'. You can always change your plans.');closeAll();toast('Check-in set with '+shortName(a),'var(--green)')
}
function consentStop(a){let r=relation(a.id);r.justFriends=true;r.status=couple(r)?'Ex':r.status;r.giveSpace=now()+96;r.limits=(r.limits||0)+1;r.love=r.attraction=0;cancelDates(a);forgetHello();
 for(let m of G.plans)if(m.id===a.id&&m.owner===p.id&&planActive(m))m.state='cancelled';
 if(recordOf(p).trusted===a.id)recordOf(p).check=0
}
function toggleContact(a){let r=relation(a.id);if(r.muted){r.muted=false;r.nextHello=now()+24;redraw(true);return}
 confirmBox('Block '+esc(shortName(a))+'?','Stops calls, visits, invitations and romantic contact. Shared finances and essential services are unaffected.',()=>{consentStop(a);r.muted=true;logMemory('Set a no-contact boundary with '+a.f.name+'.','calm');closeAll();toast('Contact blocked. Manage this in Safety.');saveTimer=38},'Block contact')
}
function socialConcern(a,kind,where,line){
 if(!G.flags.biasStories||!G.flags.socialEvents||!a||silenced(a)||unavailable(a)||inFacility())return false;
 const r=recordOf(p),id=personKey(a);if(!id||r.lastConcern>now()-14)return false;bindCitizen(a);
 const t={by:id,owner:personalId(),at:now(),where,line,kind,closed:false,answer:''};
 G.civic.alerts.push(t);if(G.civic.alerts.length>24)G.civic.alerts.shift();r.lastConcern=now();
 if(knownActor(a)){let b=relation(a.id);b.tension=cl(b.tension+12,0,100);b.trust=Math.max(-100,b.trust-6);b.giveSpace=now()+12}
 stress(hasBuddy()?3:8);moodlet('worried',supportKinds[kind]+' · '+where,4,52,p,true);msg('Safety',supportKinds[kind]+' at '+where+'. You can set a boundary or ask for support.');toast('Safety · '+supportKinds[kind],'var(--gold)');return true
}
function biasText(a){
 const f=p.f,g=f.gender;
 return g==='woman'?shortName(a)+' dismisses your experience and insists that a man should speak for you.':g==='man'?shortName(a)+' says you should “man up” instead of asking for help.':shortName(a)+' keeps ignoring the name and pronouns you shared.'
}
function shiftConcern(id){
 if(!G.flags.biasStories)return false;
 const a=[...people(),...guests].find(v=>v!==p&&!unavailable(v)&&(v.where===id||v.lot===id)&&!guarded(v)&&citizen(v)?.prejudice>.68);
 if(!a||Math.random()>.32)return false;const hit=socialConcern(a,'bias',L[id].n,biasText(a));if(hit)show('support',{tab:'journal'});return hit
}
function relationshipCheck(a){
 const r=relation(a.id),x=citizen(a);if(!x||!G.flags.biasStories||r.justFriends||r.muted||!couple(r)&&r.love<16)return;
 if(r.tension<18&&x.temper<.75||Math.random()>cl(.1+r.tension*.006+(x.temper-.5)*.23,.05,.62))return;
 const [kind,line]=pick([['control','asks to read your messages as proof of trust.'],['pressure','keeps asking you to cancel plans with your friends.'],['outing','wants to share private details of your relationship without your permission.']]);
 socialConcern(a,kind,L[p.lot]?.n||district(outside().x,outside().z),shortName(a)+' '+line)
}
function respondConcern(t,action){
 if(t.closed||t.owner!==personalId())return;
 const a=actorFor(t.by),r=knownActor(a)?relation(a.id):null,who=readableName(t.by),talk=action==='Set boundary';
 t.closed=true;t.answer=action;stress(-9);changeNeed({comfort:10});
 if(r){r.limits=(r.limits||0)+1;r.nextHello=now()+24;r.giveSpace=now()+48;
  if(action==='Take space'){cancelDates(a);r.nextHello=r.giveSpace=now()+72}
  if(talk){const accepted=r.tension<40&&citizen(a).restraint>.33;r.respect=cl(r.respect+(accepted?10:-5),0,100);r.tension=cl(r.tension+(accepted?-10:5),0,100);msg(who,accepted?'You’re right. I overstepped. I’ll respect your decision.':'I need some time to think. I’ll give you space.')}
 }
 if(action==='Report concern'){let v=recordOf(t.by);if(v)v.next=Math.max(now()+12,v.next||0);msg('Community support','Your report was recorded. We can follow up privately. Your shift, pay and reputation are unaffected.')}
 if(action==='Get support'){let contact=concernPeople()[0];if(contact&&contact!==a){changeRel(contact,4);msg(contact.f.name,'I believe you. We can make plans another day.')}else msg('Community support','Thanks for reaching out. You can end contact at any time.');stress(-8)}
 logMemory(action+' · '+supportKinds[t.kind]+'.','calm');redraw(true);saveTimer=40
}
function supportClock(){
 const r=recordOf(p);if(!r)return;
 if(r.check&&r.check<=now()){
  const b=G.people[r.trusted];r.check=0;if(b&&!b.dead&&!b.ward&&!silenced(b)&&!detained(b)){msg(b.f.name,'Checking in as promised. Are you doing okay?');stress(-5);changeRel(b,2)}
 }
 if(G.flags.biology)for(let a of people()){
  const z=recordOf(a);if(!z||a.down||a.dead)continue;
  const cycle=a.f.cycle&&cyclePhase(a).stage===0&&!(G.preg&&!G.preg.adopt&&G.preg.parent===a.id);
  if(cycle&&z.aidDay!==G.day){
   if(!G.house.includes(a.id)&&!z.gear.personal&&cashOn(personKey(a))>=5){civilSpend(personKey(a),5);z.gear.personal=5}
   if(z.gear.personal>0||a.ward||detained(a)){if(z.gear.personal)z.gear.personal--;z.aidDay=G.day;changeNeed({hygiene:8,comfort:12},a)}
   else if(z.absence!==G.day){z.absence=G.day;changeNeed({comfort:-6},a);if(a===p)msg('Health','Period care supplies are low. Free essentials are available at Mercy General.')}
  }
  if(z.gear.hygiene>0&&a.need.hygiene<27){z.gear.hygiene--;changeNeed({hygiene:21,comfort:6},a)}
  if(a===p&&z.gear.sunblock>0&&!a.lot&&!a.ride&&G.h>=10&&G.h<17&&G.weather==='Clear'&&z.sun!==G.day){z.gear.sunblock--;z.sun=G.day;toast('Sun protection applied · today','var(--green)')}
  if(z.sun===G.day)a.bio.exposure=Math.min(a.bio.exposure,17)
 }
 if(!G.flags.biasStories||!G.flags.socialEvents||G.heat||scene||p.ride||inFacility()||G.task||worldTime<38||r.lastConcern>now()-14||Math.random()>.048)return;
 let a=[...(p.lot?guests:walkers),...people()].find(a=>a!==p&&!unavailable(a)&&sceneLot(a)===p.lot&&dist(a,p)<4.8&&aware(a,p,p.lot,5)&&!isSceneActor(a)&&a!==incoming?.a&&!guarded(a)&&citizen(a)?.prejudice>.84);
 if(a)socialConcern(a,'bias',L[p.lot]?.n||district(p.x,p.z),biasText(a))
}
function recreationKit(){const r=recordOf(p);if(p.f.protection!=='none'&&r.gear[p.f.protection]){p.bio.sore=0;p.bio.load=Math.max(0,p.bio.load-8);changeNeed({comfort:11});r.protectedDay=G.day;logMemory('Trained with '+kitOptions[p.f.protection].toLowerCase()+'.','confident')}}
function sharePrivateTime(a){
 let r=relation(a.id),z=recordOf(p);if(p.f.age<18||a.f.age<18||!couple(r)||!compatible(p,a)||r.trust<45||r.tension>18||r.justFriends||r.muted||!nearby(a,7)||!z.gear.barrier||a.ward||unavailable(a))return;
 if(a.bio.battery<35||a.bio.stress>55||a.bio.ill||p.bio.ill||r.giveSpace>now()){toast('One of you needs rest. No supplies used.');return}
 confirmBox('Time together','You and '+esc(a.f.name)+' both want some private time. One barrier kit will be used. This never starts a family plan.',()=>{if(!z.gear.barrier)return;z.gear.barrier--;z.lastPrivate=now();r.memories++;changeRel(a,5,5);stress(-6,a);stress(-6);logMemory('Shared private time with '+a.f.name+'.','affectionate');closeAll();advance(1);toast('Time together · protection used.')},'Both agree')
}
function relationshipOptions(a,r,phone){
 let privateOK=!phone&&['home','motel','mariner'].includes(p.lot)&&!guests.length&&!people().some(b=>b!==p&&b!==a&&b.lot===p.lot);
 return choice('Discuss boundaries',r.trustTalk>now()-8?'Already talked today':'Ask about comfort and privacy',()=>{
  r.trustTalk=now();r.respect=cl(r.respect+6,0,100);r.tension=Math.max(0,r.tension-5);current().arg.line=couple(r)?'I want us both to be able to say no. Let’s ask before we share anything private.':'Let’s take things at our own pace. Meeting in public works for me.';advance(.14);redraw(true)
 },r.trustTalk>now()-8)+(couple(r)?choice('Private time',!privateOK?'In person · quiet private space':!recordOf(p).gear.barrier?'Barrier kit required':r.trust<45||r.tension>18?'Needs trust and low tension':'Mutual agreement · 1 hour',()=>sharePrivateTime(a),!privateOK||!recordOf(p).gear.barrier||r.trust<45||r.tension>18||r.justFriends||recordOf(p).lastPrivate>now()-8):'')
}
