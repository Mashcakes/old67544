// Greetings are invitations, not modal interruptions. A passing acquaintance
// can approach, wave, wait for an answer and carry on without a penalty.
let incoming=null,lastHello='',conversationWait=0,chatScan=0,friendsScan=0,calendarScan=0,doorContext='',idleChat=0,friendBanner=null;
const knownActor=a=>!!a?.id&&G.people[a.id]===a;
const unavailable=a=>!a||a.dead||a.down||a.ward||a.gone||a.ride||a.unit||a.guestWalker;
const couple=r=>['Dating','Engaged','Married'].includes(r.status);
const guarded=(a,b=p)=>[a,b].some(x=>x.id==='vance'||x.id==='sam'&&(G.students[a.id]||G.students[b.id]||DEF[a.id]?.student||DEF[b.id]?.student));
function isOnDuty(a){
 if(!knownActor(a))return a?.role==='Staff';
 let d=DEF[a.id];if(!d||G.house.includes(a.id)||a.visit>now()||meetingPlace(a))return false;
 if(d.student)return !!a.seated||classHalls.includes(a.where)&&schoolDay()&&classTimes.some(row=>G.h>=row[2]&&G.h<row[3]);
 return G.h>=d.start&&G.h<d.end&&(a.where===d.work||d.id==='sam'&&L[a.where]?.campus)
}
function recoverSocial(a,h,asleep,busy){
 if(!G.flags.biology)return;
 let b=a.bio,out=a.f.personality[1];b.battery=cl(b.battery+h*(asleep?12:busy?-3.4+out*.28:(b.stress>73?.37:3.2-out*.09)),0,100)
}
function socialCost(h,a){
 if(!G.flags.biology)return;
 for(let person of [p,a])if(person?.bio){let b=person.bio;b.battery=cl(b.battery-(.45+h)*(8.4-person.f.personality[1]*.48)*(b.stress>65?1.28:1),0,100);if(b.battery<18)stress(2,person)}
}
function chemistry(a,r={}){
 const mutual=compatible(p,a)&&p.f.age>=18&&a.f.age>=18;
 if(!mutual||guarded(a)||r.justFriends)return 0;
 let high=affinity(a),age=abs(a.f.age-p.f.age),shared=a.f.likes.filter(k=>p.f.likes.includes(k)).length;
 return cl(Math.round(12+high*.62+shared*4+Math.min(18,(r.trust||0)*.26)+(r.attraction||0)*.14+(r.love||0)*.12+(r.respect||20)*.085-(r.tension||0)*.73-Math.max(0,age-7)*.86+(G.rep||0)*.084),0,100)
}
function exclusiveElsewhere(a,b){return knownActor(a)&&people().some(x=>x!==a&&x!==b&&couple(G.rels[[x.id,a.id].sort().join(':')]||{}))}
function interested(a,r={},byPhone=false){
 if(unavailable(a)||!compatible(p,a)||guarded(a)||p.f.age<18||a.f.age<18||a.noContact||a.memory||r.justFriends||r.giveSpace>now()||(r.tension||0)>28||r.trust<0||p.f.pace==='platonic'||p.f.pace==='quiet'||!byPhone&&isOnDuty(a))return false;
 if(!couple(r)&&(p.f.pace==='slow'&&(!r.met||r.trust<35)||exclusiveElsewhere(a,p)||exclusiveElsewhere(p,a)))return false;
 return !a.seated&&!a.bio?.ill&&!(a.bio?.battery<25||a.bio?.stress>65)&&!(p.bio.ill||p.bio.stress>80||p.need.hygiene<25)
}
function declineRomance(a,r,k,o){
 let line='';
 if(guarded(a))line='It’s important that we keep this professional.';
 else if(!compatible(p,a)||r.justFriends)line='I value our friendship. I want to leave it at that.';
 else if(r.giveSpace>now())line='I’m not ready to talk about that again yet.';
 else if(isOnDuty(a))line='I need to focus on my work. Can we talk later?';
 else if(!couple(r)&&exclusiveElsewhere(a,p))line='I’m seeing someone. I hope you understand.';
 else if(a.bio.stress>76||a.bio.battery<14||r.tension>38)line='I can’t have that conversation right now. I need a little space.';
 else if(k!=='flirt'&&!couple(r)&&chemistry(a,r)<35)line='We should get to know each other a little better first.';
 if(!line)return false;
 o.feedback='Giving space';o.line=line;redraw(true);return true
}
function boundaryChoice(a,r){
 if(couple(r)||guarded(a))return '';
 return choice(r.justFriends?'Open to dating again':'Keep things platonic',r.justFriends?'Remove my boundary':'Friends only',()=>{
  r.justFriends=!r.justFriends;if(r.justFriends){cancelDates(a);r.attraction=0;r.love=0;logMemory('Set a friendship boundary with '+a.f.name+'.','calm')}
  if(incoming?.a===a)forgetHello();current().arg.line=r.justFriends?'Thanks for telling me. Friends it is.':'Okay. Let’s take our time.';redraw(true)
 })
}
function personalLine(a){
 const r=relation(a.id),d=DEF[a.id];
 if(r.saw&&now()-r.saw<48)return r.reported?'I was there. I called because I was worried about everyone involved.':'I’m still thinking about what I saw. Can we talk about it?';
 if(a.incident&&a.bio.stress>15)return 'I keep checking my pocket for my bag. It’s gone. I could use a minute.';
 if(r.missed&&r.topic==='missed')return 'I waited for you. A message would have helped.';
 if(r.lastMeet&&now()-r.lastMeet<15&&r.topic&&r.topic!=='missed')return 'I’m still smiling about '+r.topic+'. Thanks for making time.';
 if(r.tension>27)return 'Last time was rough. I don’t want to go through that again.';
 if(a.bio.battery<21)return 'My head’s full. Can we keep it short today?';
 if(r.trust>=23&&p.bio.injury>2)return 'How’s the recovery going? I was going to call and ask.';
 if(a.id==='vance')return G.parole.free?'How are you settling in? There’s a job board at Union Hall.':G.parole.last===G.day?'You’re all set for today. See you tomorrow.':'Remember, check in once a day. I’m here until eight.';
 if(d?.student&&G.uni?.partner===a.id&&G.uni.project<3)return G.day-G.uni.projectDay>3&&G.uni.projectDay?'We should make time for our project. I don’t want either of us to fall behind.':'I’ve been thinking about our project. Want to compare notes?';
 return ''
}
function socialContext(a){
 let r=relation(a.id),plan=myPlans().find(m=>m.id===a.id);
 let status=r.justFriends?'Friends only':guarded(a)?'Professional relationship':r.giveSpace>now()?'Needs some space':isOnDuty(a)?'Busy right now':a.bio.battery<23?'Taking a break':r.started||r.met?'Available to talk':'Not introduced';
 let detail=r.saw&&now()-r.saw<48?'Has concerns about a recent incident.':r.missed&&r.topic==='missed'?'Waiting for you to explain a missed meetup.':r.topic&&r.topic!=='missed'?'Last meetup: '+r.topic+'.':r.talks?'Conversations: '+r.talks+' · Initiated by them: '+(r.started||0):'';
 return `<div class="box social-context"><div class="between"><strong>${status}</strong>${tag(esc(genderOf(a.f)))}</div>${detail?`<p>${esc(detail)}</p>`:''}${plan?btn('Plans · '+dayStamp(plan.start),()=>show('plans',{}),'small',false,'calendar'):r.met&&!unavailable(a)&&!guarded(a)&&!G.house.includes(a.id)?btn('Suggest a meetup',()=>arrangeMeet(a),'small',r.asked>now()||r.trust<14,'calendar'):''}</div>`
}
function discussIncident(a,o){let r=relation(a.id);r.saw=0;r.tension=cl(r.tension-10,0,100);changeRel(a,3);o.line='Thank you for listening. I need to see that things change, too.';o.feedback='Talked it through';logMemory('We talked about the incident.','calm',a);advance(.22);redraw(true)}
function streetHello(a,seen=1){
 let d=district(outside().x,outside().z),k=L[p.lot]?.template;
 if(a.memory)return a.memory;
 if(a.role==='Staff')return ({outfit:'Trying something new? The fitting rooms are just past the rails.',clinic:'Are you here for a checkup? The desk can get you signed in.',diner:'Got time for a bite? There’s a table free.',commons:'Are you studying here, or just grabbing lunch?',fieldhouse:'Court or pitch? We have open practice today.',bank:'Are you here about your account or your motor cover?',cafe:'How’s your day going? Want a cup of coffee?'})[k]||'Welcome in. Can I help you find anything?';
 if(seen>1)return 'Wait, haven’t we met before? How have you been?';
 if(k==='club')return 'The DJ takes requests. What would you put on?';
 if(inCampusBounds())return pick(['I got turned around finding the labs. First term for you, too?','Do you know anyone on the team? I’m thinking of joining.']);
 if(!p.lot&&G.weather==='Rain')return 'I wasn’t expecting this rain. Know a good place to wait it out?';
 if(G.h>=21||G.h<6)return 'Hi. Do you know if the buses are still running?';
 return pick(['I’m '+shortName(a)+'. Are you from around here?','Do you know a good lunch spot near here?', 'We’re thinking about moving to '+d+'. What do you make of it?', 'Hey, are you headed to '+L[findLocation(outside())].n+' too?'])
}
const sociableHere=()=>['club','commons','cafe','park','beach','party','court','pitch','pier','sol','diner','arcade'].includes(p.lot||nearestPlace(11)?.id)||!!G.party;
function chooseGreeting(a){
 let person=knownActor(a),r=person?relation(a.id):{},d=DEF[a.id],out=a.f.personality[1],context=personalOpportunity(a,r),name=shortName(p),kind='hello',line='';
 if(a.id==='vance'){
  kind='work';line=G.parole.free?'Hi there. Need directions, or are you looking for work?':G.parole.last===G.day?'All set for today, '+name+'. How did the job search go?':'Hey, '+name+'. Are you here to check in? I’m closing up at eight.'
 }else if(r.saw&&now()-r.saw<48){kind='worry';line=personalLine(a)}
 else if(context==='work'){kind='work';line=d?.line||streetHello(a)}
 else if(context==='concern'){kind='worry';line=r.tension>28?'I don’t want to leave things the way we did. Can we talk?':p.bio.injury>2?'You look hurt. Do you need help getting to a clinic?':'You look like you could use a minute. Want to talk?'}
 else if(context==='meeting'){kind='meet';line='Hey, '+name+'! Good to see you. Ready to get started?'}
 else if(context==='project'){kind='class';line='Did you bring your notes? We could make some progress on our project.'}
 else if(context==='date'||context==='hang'){
  let offer=makeOffer(a,context==='date');if(offer){return {kind:context,line:offer.line,offer}}
 }else if(context==='flirt'){
  kind='flirt';line=r.love>0?pick(['I was hoping to see you today. Can we steal a minute?', 'That smile still gets me. How’s your day going?']):r.met?pick(['I like spending time with you. I’m curious if you feel the same.', 'This is a little forward, but I think we’d make a good pair.']):out>=8?pick(['Hi, I’m '+shortName(a)+'. I noticed you earlier and wanted to say hi.', 'I like your style. Would you mind a little company?']):'Hi. I’ve been trying to work up the nerve to introduce myself.';
 }else if(context==='class'){kind='class';line=pick(['Have you figured out where all the buildings are yet?', 'Got a second? I’m thinking of switching study groups.', 'A few of us are heading to the Union after class. Want to join us?'])}
 if(!line){
  let shared=a.f.likes.find(t=>p.f.likes.includes(t));
  if(r.met&&personalLine(a))line=personalLine(a);
  else if(r.met&&shared)line='Hey, '+name+'! Still into '+shared.toLowerCase()+'? I’ve got something to tell you.';
  else if(r.met)line=pick(['There you are, '+name+'! How’s everything?','Hey! I was just thinking about you. Have a minute?', 'I could use a friendly face. How’s your week going?']);
  else if(person)line='I’m '+shortName(a)+'. '+(sociableHere()&&d?.line?d.line:'I don’t think we’ve met. Are you new here?');
  else line=streetHello(a,G.amb?.[a.f.name]?2:1)
 }
 return {kind,line}
}
function personalOpportunity(a,r){
 const person=knownActor(a),score=chemistry(a,r),known=r.met,out=a.f.personality[1];
 if(person&&presentPlan()?.id===a.id)return 'meeting';
 if(isOnDuty(a))return 'work';
 if(known&&(r.tension>25||p.bio.stress>68||p.bio.injury>2)&&a.f.personality[4]>=5)return 'concern';
 if(G.uni?.partner&&G.uni.partner===a.id&&onCampus()&&G.uni.project<3&&Math.random()<.55)return 'project';
 let open=!myPlans().some(m=>m.id===a.id)&&!(r.asked>now());
 if(interested(a,r)){
  if(known&&open&&r.trust>=22&&score>44&&(r.love>9||r.attraction>=11||r.trust>41||couple(r))&&Math.random()<.43+out*.036)return 'date';
  if((known&&r.trust>=13&&score>=44||!known&&sociableHere()&&out>=7&&score>=52)&&Math.random()<(known?.45:.18)+out*.026)return 'flirt'
 }
 if(person&&known&&open&&r.trust>23&&Math.random()<.34)return 'hang';
 return DEF[a.id]?.student&&inCampusBounds()?'class':'hello'
}
function candidateScore(a){
 if(a===p||unavailable(a)||a.noContact||a.memory||a.flee>worldTime||a.reactUntil>worldTime||a.pause>worldTime||a.seated||sceneLot(a)!==p.lot||isSceneActor(a))return 0;
 let person=knownActor(a),r=person?relation(a.id):null,d=dist(a,p),duty=isOnDuty(a);
 if(d> (p.lot?9.6:person?10:6.35)||r?.nextHello>now()||a.nextHello>now()||r?.trust< -15||r?.tension>=55||a.bio?.battery<12||a.bio?.ill||a.bio?.stress>80)return 0;
 if(duty&&d>5.7&&a.id!=='vance'||!p.lot&&!duty&&!r?.met&&(G.h<6||G.h>23))return 0;
 if(!p.lot&&!clearLine(p,a,.2))return 0;
 if(person&&a.where===DEF[a.id]?.home&&!p.lot&&G.h<6.5)return 0;
 let out=a.f.personality[1];return Math.max(2,20+out*4.05+(r?.met?22:0)+(r?.trust||0)*.34+(sociableHere()?14:0)-d*3.9+(person?6:0)+(duty?6:0)+(a.id==='vance'&&!G.parole.free?75:0)+(person&&presentPlan()?.id===a.id?80:0))
}
function startHello(a){
 const hello=chooseGreeting(a);incoming={a,lot:p.lot,...hello,age:0,remaining:17,ready:false};a.path=null;a.target=null;a.motion=0;a.moving=0;a.idleUntil=0;lastHello='';
 if(knownActor(a)){let r=relation(a.id);r.nextHello=now()+6}else a.nextHello=now()+9
}
function forgetHello(){
 if(incoming){let a=incoming.a;a.motion=0;a.moving=0;if(a.react==='wave')a.reactUntil=0;a.path=null;a.nextMove=worldTime+1.4}
 incoming=null;lastHello='';conversationWait=worldTime+rnd(18,33);$('incoming').hidden=true;hudTimer=0
}
function deferHello(){if(incoming){if(knownActor(incoming.a))relation(incoming.a.id).nextHello=now()+12;forgetHello()}}
function readHello(){
 let h=incoming;if(!h?.ready||unavailable(h.a))return;
 forgetHello();p.a=angle(p,h.a);h.a.pause=worldTime+2;show('hello',h)
}
const helloType={work:'Checking in',worry:'Concerned',meet:'Meetup',class:'Campus life',flirt:'Flirting',date:'Date invitation',hang:'Invitation',hello:'Saying hello'};
function renderHello(){
 let box=$('incoming'),h=incoming;if(!h?.ready){box.hidden=true;return}
 if(h!==lastHello){
  lastHello=h;box.className='glass'+(['flirt','date'].includes(h.kind)?' romantic':'');
  box.innerHTML=`${portrait(h.a)}<div class="grow"><header><b>${esc(h.a.f.name)}</b><small>${helloType[h.kind]}</small></header><p>“${esc(h.line)}”</p><div class="flex"><button class="reply" data-key="v">${touchMode()?'Reply':'V · Reply'}</button><button data-key="dismiss">Not now</button></div></div><i></i>`;box.hidden=false
 }
 box.lastElementChild.style.width=cl(h.remaining*100/17,0,100)+'%'
}
function socialBlock(){return !G.flags.approaches||p.f.pace==='quiet'||G.heat||G.rideJob||p.armed||p.ride||exchange||G.task?.time||G.accident||G.access?.forced||p.q.length||p.bio.battery<8||scene?.event?.witnessed||G.local.log.some(e=>e.player&&e.pending)}
function conversationTick(dt){
 calendarScan-=dt;chatScan-=dt;friendsScan-=dt;
 if(calendarScan<=0){calendarScan=1.4;calendarStep()}
 if(friendsScan<=0){friendsScan=rnd(12,21);friendExchange()}
 if(doorContext!==p.lot){doorContext=p.lot;conversationWait=worldTime+rnd(2.6,5.4);idleChat=0}
 if(socialBlock()){if(incoming)forgetHello();return}
 if(incoming){
  const h=incoming,a=h.a,d=dist(p,a);h.age+=dt;
  if(h.lot!==p.lot||a.lot&&a.lot!==p.lot||unavailable(a)||!knownActor(a)&&!(p.lot?guests:walkers).includes(a)||a.reactUntil>worldTime&&a.react!=='wave'||isSceneActor(a)||d>11||h.ready&&d>5.2||!h.ready&&h.age>6||a.seated){forgetHello();return}
  if(!h.ready&&d>(isOnDuty(a)?3.2:2.3)){walkToward(a,p,dt,p.lot?1.16:1.62,1.82);a.moving=a.motion;return}
  if(!h.ready){
   h.ready=true;a.motion=0;a.moving=0;a.shout='';a.react='wave';a.reactUntil=worldTime+2.4;hudTimer=0;
   if(knownActor(a)){let r=relation(a.id);r.started=(r.started||0)+1;if(h.kind==='flirt')r.attraction=cl(r.attraction+6,0,100)}
  }
  a.a+=ad(a.a,angle(a,p))*cl(dt*7,0,1);h.remaining-=dt;if(h.remaining<=0)forgetHello();return
 }
 if(worldTime<conversationWait||runAnim>.33||chatScan>0)return;chatScan=1.47;
 let near=[];for(let group of [people(),p.lot?guests:walkers])for(let a of group){if(abs(p.x-a.x)>11||abs(p.z-a.z)>11)continue;let score=candidateScore(a);if(score)near.push({a,score:score+rnd(0,16)})}
 if(!near.length){idleChat=0;return}
 const {a,score}=near.sort((a,b)=>b.score-a.score)[0];idleChat+=1;
 if(a.id==='vance'||score>=64||Math.random()<cl(score*.007,.085,.53)||idleChat>6){startHello(a);idleChat=0}
}
function friendExchange(){
 if(!G.flags.socialEvents||!G.flags.autonomy||G.heat||scene||incoming)return;
 const pool=people().filter(a=>availableCivilian(a)&&a.lot===p.lot&&dist(p,a)<20&&!isOnDuty(a));
 for(let a of pool){let b=pool.find(x=>x!==a&&dist(a,x)<4&& (a.lot||clearLine(a,x,.18)));if(!b)continue;
  const r=relation(a.id,b.id),shared=a.f.likes.find(k=>b.f.likes.includes(k)),warm=r.trust>0&&r.tension<27;
  const line=!warm?'Not this again.':shared?'Any '+shared.toLowerCase()+' plans?':r.trust>24?'Good to see you!':'How’s your day?';
  friendBanner={a,b,line,end:worldTime+4.65,warm};for(let x of [a,b]){x.pause=worldTime+4.55;x.a=angle(x,x===a?b:a);x.react='talk';x.reactUntil=x.pause;x.shout='';x.motion=0;changeNeed({social:4},x)}
  if(Math.abs((r.last??0)-now())>3){r.met=true;r.last=now();r.trust=cl(r.trust+(warm?shared?3:1:-1),-100,100);r.memories++;r.tension=cl(r.tension+(warm?-2:2),0,100)}
  break
 }
}
function drawHelloLabels(){
 if(!opt.bubbles)return;
 let h=incoming;if(h?.ready)screenLabel(h.a,2.2,h.a.f.name,'#93edd3','V · Reply',readHello,17);
 let b=friendBanner;if(b&&b.end>worldTime&&b.a.lot===p.lot&&b.b.lot===p.lot&&!incoming){let talk=b.end-worldTime>2.2;screenLabel(talk?b.a:b.b,2.32,talk?b.line:b.warm?'Hey, '+shortName(b.a)+'!':'I need space.',b.warm?'#f7b472':'#ff8877','',null,22)}
}
function respondHello(h,reply){
 let a=h.a,romance=reply==='flirt',staff=isOnDuty(a);
 if(unavailable(a)){closeAll();return}
 if(h.offer&&reply==='accept'){
  if(!canAccept(h.offer)){toast('Another plan overlaps this time.');return}
  addOffer(h.offer,true);replace('plans',{});return
 }
 if(!knownActor(a)&&!staff&&['number','flirt'].includes(reply)){let newFriend=addNeighbor(a);if(newFriend)a=newFriend}
 if(!knownActor(a)){
  a.exchanges=(a.exchanges||0)+1;changeNeed({social:7});let i=(p.lot?guests:walkers).indexOf(a);
  if(i>=0)replace('ambient',{i,indoor:!!p.lot,line:staff?'Just let me know if you need anything.':'Nice to meet you. I’m '+a.f.name+'. How’s your day going?'});else closeAll();return
 }
 const r=relation(a.id),d=DEF[a.id];let line='',love=0,gain=4;
 if(reply==='friends'){r.justFriends=true;cancelDates(a);r.attraction=r.love=0;line='Of course. Thanks for being clear with me.';gain=2}
 else if(romance&&interested(a,r)){line='I’m glad you said that. I was a bit nervous about asking.';gain=8;love=13;moodlet('affectionate','A spark with '+a.f.name+'.',6,51,p,true);r.attraction=cl(r.attraction+5,0,100);r.memories++}
 else if(reply==='listen'){line='I needed to get that off my chest. Thank you.';r.tension=Math.max(0,r.tension-9);stress(-9,a);gain=7}
 else if(h.kind==='work')line=d?.tip||'Good to meet you.';
 else if(h.kind==='class')line='I’m studying '+(d?.major||'here')+'. Have you been to the Union yet?';
 else if(h.kind==='flirt')line='It’s nice to meet you. Tell me a little about yourself.';
 else line=pick(['I’m glad I stopped to say hello. How have you been?','I’ve got a little time. What’s on your mind?',d?.line||'I’m glad you’re here.']);
 changeRel(a,gain,love);changeNeed({social:9,fun:4});changeNeed({social:9},a);socialCost(.1,a);r.talks=(r.talks||0)+1;r.nextHello=now()+(love?1:5);skill('social',.085);
 if(!staff&&!G.house.includes(a.id))a.visit=Math.max(a.visit,now()+.32);
 advance(.08);replace('talk',{id:a.id,tab:'chat',line,feedback:love?'Mutual interest':reply==='friends'?'Friends only':'Friendly'})
}
V.hello=h=>{
 let a=h.a,d=DEF[a.id],r=knownActor(a)?relation(a.id):{},first=esc(shortName(a)),romance=h.kind==='flirt'||h.kind==='date';
 const reply=(label,sub,k,disabled=false)=>choice(label,sub,()=>respondHello(h,k),disabled);
 let choices='';
 if(h.kind==='meet')choices+=choice('Let’s go','View plans',()=>replace('plans',{}));
 if(h.kind==='work'&&a.id==='vance'&&!G.parole.free&&G.parole.last!==G.day)choices+=choice('I’m here to check in','Parole Office',()=>replace('place',{id:'office'}));
 if(h.kind==='work'&&p.lot&&serviceOpen(L[p.lot]))choices+=choice('What’s available?','Services',()=>replace('place',{id:p.lot}));
 if(h.kind==='class')choices+=choice('Talk about campus','University',()=>replace('uni',{tab:'cohort'}));
 if(h.kind==='worry')choices+=reply('Let’s talk about it','Listen','listen');
 if(h.offer)choices+=reply('I’d love to',dayStamp(h.offer.start),'accept',!canAccept(h.offer));
 if(h.kind==='flirt')choices+=reply('Flirt back','Show interest','flirt');
 choices+=reply(h.offer?'Maybe another time. How are you?':r.met?'Good to see you, '+first:'Hi, I’m '+esc(shortName(p)),r.met?'Catch up':'Chat','chat');
 if(!knownActor(a)&&!isOnDuty(a)&&G.intros.length<16&&h.kind==='flirt')choices+=reply('Let’s exchange numbers','Add to Contacts','number');
 if(romance&&!couple(r))choices+=reply('I’d prefer to be friends','Friends only','friends');
 return panel(esc(a.f.name),esc(d?.role||a.role||'Local')+' · '+helloType[h.kind],`<div class="between incoming-line"><div class="flex">${portrait(a)}${tag(esc(pronOf(a.f)))}${tag(esc(r.status||tier(r.trust??5)))}</div>${tag(helloType[h.kind],romance?'purple':'good')}</div><div class="speech">“${esc(h.line)}”</div><div class="stack">${choices}</div>`,btn('Not now',closeAll,'fill'),'dialog','chat')
};