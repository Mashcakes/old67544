// Only recollections live on a relationship. The partner, camera and pending
// replies are local to the current scene and never written to a save.
let dialogue=null;
const speakingWith=a=>!!dialogue&&!dialogue.phone&&dialogue.a===a;
const dialogueKeys=['e','r','v'];
function readRecollections(r){return arr(r?.recollections).slice(-5).map(x=>({title:text(x?.title,'Conversation',76),day:int(x?.day),place:text(x?.place,'',44)}))}
function recallMoment(a,title){
 if(!knownActor(a))return;
 const r=relation(a.id),m=r.recollections??=[];
 if(m.at(-1)?.title===title&&m.at(-1)?.day===G.day)return;
 const q=outside();m.push({day:G.day,title,place:dialogue?.phone?'Phone call':L[p.lot]?.n||district(q.x,q.z)});if(m.length>5)m.shift();r.memories=(r.memories||0)+1;
 logMemory(shortName(p)+' · '+title,'content',a)
}
function memoryList(r){return !r.recollections?.length?'':`<details class="moments"><summary>Moments together · ${r.recollections.length}</summary>${r.recollections.slice().reverse().map(x=>`<div><b>${esc(x.title)}</b><small>Day ${x.day} · ${esc(x.place)}</small></div>`).join('')}</details>`}
const sharedHobbies={Cars:['the Motor Mile showroom','a midnight drive'],Music:['a live set at Velvet','a vinyl swap'],Art:['the Junction mural','a gallery opening'],Cooking:['a family cookout','the night market'],Sports:['Friday night football','a pickup game'],Nature:['Sunwheel at sunrise','the garden trail'],Books:['a library sale','a quiet coffee and a book'],Fashion:['thrift shopping','the Westgate spring show'],Travel:['a road trip up the coast','a weekend in the city'],Games:['an arcade tournament','game night at home'],Dance:['the dance floor at Velvet','a lesson at the pavilion'],Gardening:['a plot at Ridge Gardens','growing herbs at home'],Photography:['the sunset at the pier','taking portraits'],Volunteering:['a food drive','a beach cleanup'],Theater:['a campus play','a matinee'],Wellness:['a morning run','yoga by the bay']};
function dialogueTopic(a,r){const pool=a.f.likes||[];return pool.find(v=>!r.known?.includes(v)&&p.f.likes.includes(v))||pool.find(v=>!r.known?.includes(v))||pool[(r.talks||0)%pool.length]||'Music'}
function endDialogue(farewell=''){
 const d=dialogue;dialogue=null;const el=$('dialogue');if(el){el.hidden=true;el.replaceChildren();$('hud').classList.remove('in-dialogue')}
 if(!d)return;
 if(!d.phone){const a=d.a;a.pause=0;a.moving=a.motion=0;a.path=null;a.nextMove=worldTime+1.1;if(!isSceneActor(a)){a.reactUntil=worldTime+(farewell?1.6:0);a.react='wave'}}
 if(d.phone)handMotion=null;conversationWait=worldTime+9;hudTimer=0;
 if(farewell)toast(shortName(d.a)+': '+farewell)
}
function mayFlirt(d){return d.known&&!d.phone&&!d.busy&&!d.r.muted&&interested(d.a,d.r)&&(d.r.trust>=16||d.offered==='flirt')}
function talkBeat(d,line,answers=[],tone='talk',label=''){
 if(dialogue!==d)return;
 d.line=line;d.choices=answers;d.label=label;d.updated=worldTime;d.tone=tone;d.rev++;d.said='';d.next=null;
 if(!d.phone){d.a.react=tone;d.a.reactUntil=worldTime+2.8}
 hudTimer=0;renderDialogue()
}
function tryDialogue(id,o){
 if(opt.liveChat===false||!playing||p.q.length||inFacility()||p.ward||G.heat||deciding()||G.surrender||exchange||G.over||p.armed||inSurf())return false;
 const hello=id==='hello'?o:null,phone=!!o.phone;
 let a=hello?.a||(id==='ambient'?(o.indoor?guests:walkers)[o.i]:G.people[o.id]);
 if(!a||a===p||unavailable(a)||isSceneActor(a)||!phone&&(p.ride||p.lot!==sceneLot(a)||dist(a,p)>8.2))return false;
 const known=knownActor(a),r=known?relation(a.id):{met:!!a.exchanges,trust:0,love:0,known:[],talks:0};
 if(r.muted||a.noContact&&phone)return false;
 if(phone&&(!known||isOnDuty(a)||a.seated||a.bio?.battery<9||r.giveSpace>now()||G.h<6.5||G.h>23.5)){
  closeAll();toast(shortName(a)+' can’t take a call right now. Try a message.');return true
 }
 const first=!r.met,prior=r.recollections?.at(-1),busy=isOnDuty(a)||a.seated||a.role==='Staff';
 endDialogue();if(document.pointerLockElement)document.exitPointerLock();closeAll();forgetHello();walkTarget=null;friendBanner=null;$('banner').classList.remove('show');
 const d=dialogue={a,r,known,phone,first,busy,offered:hello?.kind,lot:p.lot,owner:p.id,round:0,rev:0,revPaint:-1,subject:dialogueTopic(a,r),played:new Set(),born:worldTime,view:0,feedback:o.feedback||'',offer:hello?.offer};
 if(known){r.met=true;r.nextHello=now()+1.4;if(r.chatDay!==G.day){r.chatDay=G.day;r.chatGain=0}}
 if(!phone){a.pause=worldTime+1.1;a.motion=a.moving=0;a.path=null;if(!a.seated)a.a=angle(a,p);p.a=angle(p,a);d.yaw=angle(p,a);d.side=ad(camYaw,d.yaw)<0?-1:1}
 if(hello?.offer){showInvitation(d,hello.offer);return true}
 if(d.a.noContact&&!known){talkBeat(d,'Not today, please.',[['Take care','bye']],'boundary');return true}
 const meeting=known&&!phone?presentPlan():null;
 const greeting=o.line||hello?.line||(!known?a.memory||streetHello(a,first?1:2):!first&&prior&&G.day>prior.day&&G.day-prior.day<4&&!busy?'I was thinking about the other day at '+prior.place+'. How have you been since then?':personalLine(a)||(!busy&&!first&&localChat(a))||DEF[a.id]?.line||'What’s new with you?');
 if(hello?.kind==='flirt'&&mayFlirt(d))talkBeat(d,greeting,[['I like you too','flirt'],['Just friends','friends'],['Let’s talk','day']],'wave','Showing interest');
 else if(meeting&&meeting.id===a.id)talkBeat(d,greeting,[[meeting.romantic?'Start our date':'Hang out','meet'],['How are you?','day'],['More','more']]);
 else if(r.giveSpace>now())talkBeat(d,'I’d rather have a little space for now.',[['Of course','bye']],'boundary');
 else if(busy){
  const rows=[];if(a.id==='vance'&&!G.parole.free&&G.parole.last!==G.day&&(p.lot==='office'||!p.lot&&distanceToLot(p,L.office)<8))rows.push(['Check in','office']);else if(p.lot)rows.push([a.seated?'Campus':'Services','services']);
  rows.push(['How’s work?','work'],['More','more']);talkBeat(d,greeting,rows,'talk','On duty')
 }else if(r.topic==='missed'||r.tension>24||hello?.kind==='worry')talkBeat(d,greeting,[['I’m listening','listen'],['I’m sorry','sorry'],['Give space','bye']],'listen','Checking in');
 else talkBeat(d,greeting,[[first?'Introduce myself':'Catch up','day'],[a.bio?.stress>55?'Offer support':'Ask about them',a.bio?.stress>55?'listen':'hobby'],[known&&r.trust>=12?'Together':'Topics',known&&r.trust>=12?'closer':'topics']],'wave',first?'First meeting':phone?'On the line':'Catching up');
 return true
}
function dialogueActions(){return dialogue?.choices.map(([label,cmd],i)=>[dialogueKeys[i],label,()=>chooseLine(cmd,label)])||[]}
function showInvitation(d,m){d.offer=m;const platonic=m.romantic&&!couple(d.r);talkBeat(d,m.line,[[m.romantic?'It’s a date':'Count me in','accept'],['Another time','later'],[platonic?'Just friends':'Keep talking',platonic?'friends':'day']],'talk',m.romantic?'Date invitation':'Invitation')}
function readyTogether(d){
 const {a,r}=d;return mayFlirt(d)&&!couple(r)&&r.trust>=47&&r.love>=35&&r.dates>0&&r.tension<15&&chemistry(a,r)>=35&&!(G.cool['steady_'+p.id+'_'+a.id]>now())
}
function sharedInterestStop(d){
 const stop={Music:'liveHall',Dance:'club',Cooking:'ciderRow',Travel:'railMuseum',Art:'artCourt',Sports:'icePark',Games:'arcade',Nature:'park',Books:'cafe',Photography:'pier'}[d.subject];
 return stop&&outings[stop]?stop:''
}
// Friends take turns leading. Leave invitations and explicit choices alone;
// waiting or walking away is never interpreted as an answer.
function theirTurn(d,quiet=false){
 const {a,r}=d;if(!d.known||d.busy||d.offer||d.tone==='boundary'||d.askedBack||r.giveSpace>now()||r.muted||d.round>=9)return false;
 d.askedBack=true;
 const ask=(line,rows,title)=>{talkBeat(d,line,rows,'listen',title||'Their turn');return true};
 if(readyTogether(d)){
  G.cool['steady_'+p.id+'_'+a.id]=now()+48;
  return ask('I’ve really enjoyed our dates. I’d like to call this a relationship. How do you feel?',[["Let's be official",'steady'],['More time','slow'],['Just friends','friends']],'Where we stand')
 }
 if(a.bio.battery<26||a.bio.stress>58)return ask('I’m running on empty. Could we just sit for a minute?',[['Quiet company','quiet'],['What happened?','listen'],['Give space','bye']]);
 if(!d.phone&&partyAt(L[p.lot])&&r.trust>=15&&p.need.energy>21&&G.h+1.5<L[p.lot].hours[1])return ask('I love this song. Want to join me on the floor?',[['Dance together','hang'],['Let’s just talk','day'],['Take a break','quiet']]);
 if(canSuggest(a)&&r.trust>=19){const m=makeOffer(a,dateReady(a),sharedInterestStop(d));if(m){showInvitation(d,m);return true}}
 if(!quiet&&a.f.personality[1]<4)return false;
 if(!d.phone&&!d.walk&&!p.lot&&r.trust>=15&&a.need.energy>25)return ask('I’ve got a little time before I head back. Walk with me?',[['Walk together','walk'],['Stay here','share'],['Maybe later','bye']]);
 const thought=p.bio.stress>44?'You seem a little stressed. Want to talk about what’s going on?':p.job?'How’s it going at '+L[p.job.id].n+'? You’ve been busy lately.':enrolled()?'How are you settling in at Westgate?':'Hey, I’ve been talking a lot. How are things with you?';
 return ask(thought,[['Open up','share'],['Something good','news'],['Keep it light','joke']])
}
function showTopics(d,page=0){
 const a=d.a,r=d.r,rows=[];d.offer=null;
 if(!page){rows.push(['Get to know','hobby'],['Tell a joke','joke'],['Together','closer'])}
 else if(page===1){
  if(!d.known){if(!d.busy&&G.intros.length<16&&!a.noContact)rows.push(['Swap numbers','number']);rows.push(['Ask directions','work'],['More','more'])}
  else{
   if(mayFlirt(d))rows.push([couple(r)?'Be affectionate':'Flirt','flirt']);
   if(canSuggest(a))rows.push([dateReady(a)&&!d.busy?'Ask on a date':'Make plans',dateReady(a)&&!d.busy?'date':'invite']);
   if(!d.phone&&!d.busy&&r.trust>=15)rows.push([p.lot&&(L[p.lot]?.template==='club'||partyAt(L[p.lot]))?'Dance together':'Spend time','hang']);
   if(rows.length<3)rows.push(['Listen','listen']);if(rows.length<3)rows.push(['More','more'])
  }
 }
 talkBeat(d,page?'We’ve got a little time. What did you have in mind?':'What’s on your mind?',rows.slice(0,3),'listen',page?'Together':'Conversation')
}
function chooseLine(cmd,label){
 const d=dialogue;if(!d||ui.length)return;const a=d.a;
 if(cmd==='bye')return endDialogue(d.phone?'Talk soon.':'See you around.');
 if(d.next||d.tone==='boundary'&&!d.choices.some(v=>v[1]===cmd))return;
 if(cmd==='topics'||cmd==='closer')return showTopics(d,cmd==='closer'?1:0);
 if(cmd==='more'){
  const arg=d.known?{id:a.id,phone:d.phone}:{i:(p.lot?guests:walkers).indexOf(a),indoor:!!p.lot};endDialogue();show(d.known?'talk':'ambient',{...arg,sheet:true,line:d.line,feedback:d.feedback});return
 }
 if(cmd==='office'||cmd==='services'){endDialogue();if(cmd==='office')show('place',{id:'office'});else if(a.seated)show('uni');else useServices();return}
 if(cmd==='meet'){const m=presentPlan();if(m&&m.id===a.id){endDialogue();doMeet(m)}else endDialogue('We’re not there yet.');return}
 if(cmd==='hang'){
  if(d.phone||d.busy||!d.known||d.r.trust<15||d.r.giveSpace>now())return;
  endDialogue();socialRoutine({id:a.id},'hang',a,d.r);return
 }
 if(cmd==='arrange'){const romantic=!!d.offer?.romantic;endDialogue();arrangeMeet(a,romantic);return}
 if(cmd==='walk'){d.walk=true;d.walkFrom=coords(p);talkBeat(d,'Lead the way. I’ll keep you company for a bit.',[['Catch up','day'],['Listen','listen'],['Topics','topics']],'wave','Walk together');return}
 if(!d.choices.length)return;
 const words={day:d.first?'Hi, I’m '+shortName(p)+'. How are you?':'It’s good to see you. How’s your day going?',hobby:'What have you been into lately?',joke:'I took the scenic route here. Twice. My GPS is still judging me.',flirt:couple(d.r)?'Being here with you is my favorite part of the day.':'I get a little nervous when you smile at me.',listen:'Take your time. I’m here.',friends:'I’d like to keep things friendly.',sorry:'I could’ve handled that better. I’m sorry.',number:'Could we exchange numbers?',later:'Maybe another time.',invite:'Want to get together sometime?',date:'I’d love to take you out. Are you free?',quiet:'You don’t need to say anything. We can just be here.',work:'How’s it going here?',yes:'That sounds like my kind of day!',share:'I could use a little company too.',accept:'Let’s put it on the calendar.',kind:'You’ve made this city feel more like home.',plans:'How about we try that together?'};
 if(cmd==='day')d.offer=null;
 if(cmd==='steady')words.steady='Yes. I want to be together, too.';
 if(cmd==='slow')words.slow='I like you, but I’m not ready for that yet.';
 if(cmd==='news')words.news=G.uni?.played===G.day?'I played for Westgate today!':p.job?.last===G.day?'I finished my shift. I’m proud of how it went.':trainingLog().at(-1)?.day===G.day?'I made time for a workout today.':'I’ve been finding more time for '+(p.f.likes[0]||'friends').toLowerCase()+'.';
 if(cmd==='share'&&p.bio.stress>44)words.share='Sometimes it feels like everything’s happening at once.';
 if(cmd==='joke'&&G.day%2===0)words.joke='My favorite workout? Running late and jumping to conclusions.';
 d.said=words[cmd]||label;d.choices=[];d.rev++;d.feedback='';d.next={cmd,when:worldTime+cl(d.said.length*.026,.72,1.92)};d.updated=worldTime;d.label='';
 if(!d.phone){useHands(cmd==='joke'?'laugh':cmd==='listen'||cmd==='quiet'?'listen':'talk',1.66);a.react='listen';a.reactUntil=d.next.when}
 renderDialogue();hudTimer=0
}
function dialogueResult(d,key){
 const a=d.a,r=d.r,s=d.subject,f=a.f,friend=d.known,pair=couple(r),shy=f.personality[1]<5,kind=f.personality[4]>5,repeat=d.played.has(key),low=a.bio?.stress>55||a.bio?.battery<28,place=L[p.lot]?.n||district(p.x,p.z);
 const things=sharedHobbies[s]||sharedHobbies.Music,shared=p.f.likes.includes(s),romance=mayFlirt(d),standby=r.recollections?.at(-1);
 let line='',answers=[],gain=2,love=0,tagline='',tone='talk',memory='',offer=null;
 d.round++;d.played.add(key);d.first=false;d.next=null;
 if(key==='steady'&&friend){
  if(!pair&&mayFlirt(d)&&r.dates>0&&r.trust>=47&&r.love>=35&&chemistry(a,r)>=35){
   r.status='Dating';gain=5;love=8;line='Then it’s official! I can’t wait to see what’s next.';tagline='Dating';memory='Decided to be a couple';relationshipCheck(a);moodlet('affectionate','We’re together · '+a.f.name,8,49,p,true);moodlet('affectionate','We’re together · '+p.f.name,8,49,a,true)
  }else{line='Let’s wait until we both feel ready.';gain=0}
 }else if(key==='slow'){line='That’s fair. We can take it at your pace.';gain=2;memory='Talked about taking things slowly';r.asked=now()+12}
 else if(key==='news'){line=kind?'That’s great! I know how much that means to you.':'That does sound like a good day. What’s next?';gain=3;tone='wave'}
 else if(key==='accept'&&d.offer){
  const m=d.offer;if(m.start<=now()||!canAccept(m)||m.romantic&&!interested(a,r,true)||G.plans.some(v=>v.id===a.id&&planActive(v)))line='Something changed on my end. Let’s try another day.';
  else{addOffer(m,true);line='Perfect. I’ll meet you at '+L[m.place].n+' at '+clock(m.start)+'.';memory=(m.romantic?'A date':'Plans')+' at '+L[m.place].n;tagline='Added to calendar';love=m.romantic?3:0;gain=3}d.offer=null
 }else if(key==='later'){if(friend)r.asked=now()+14;line='That’s fine. Let me know when you’re free.';gain=0;d.offer=null}
 else if(key==='friends'){
  d.offer=null;if(friend&&!pair){cancelDates(a);r.justFriends=true;r.attraction=r.love=0}else if(!friend)G.cool[friendKey(a)]=1;
  line='Thanks for being clear. Friends it is.';tagline='Friends only';gain=1
 }else if(key==='number'){
  if(!a.exchanges)return talkBeat(d,'Let’s get to know each other a little first.',[['Introduce myself','day'],['Ask about them','hobby'],['See you','bye']]);
  if(a.noContact||a.memory||d.busy||G.intros.length>=16||Math.random()>cl(.22+f.personality[1]*.033+affinity(a)*.004+d.round*.052,.32,.94)){
   a.noContact=true;return talkBeat(d,'I keep my number private. Nice talking with you, though.',[['Take care','bye']],'boundary','Wants privacy')
  }
  const b=addNeighbor(a);if(!b)return endDialogue('I’ve got to go.');d.a=b;d.r=relation(b.id);d.known=true;d.subject=dialogueTopic(b,d.r);d.r.chatDay=G.day;d.r.chatGain=0;d.feedback='Added to Contacts';recallMoment(b,'Exchanged numbers');return talkBeat(d,'Here’s my number. Text me when you’re free!', [['What do you like?','hobby'],['Make plans','invite'],['See you','bye']],'wave','New contact')
 }else if(key==='work'){
  const l=places.slice().sort((x,y)=>dist(x,outside())-dist(y,outside()))[0];
  line=DEF[a.id]?.tip||(!d.busy?'You’re near '+l.n+'. I’ll mark it on your map.':pick(['It’s been one of those shifts. I’m on my feet until closing.','We’ve had a steady crowd. How can I help?']));
  if(!friend&&!d.busy)G.pin={x:l.x,z:l.z,id:l.id,n:l.n};answers=[['Thanks','bye'],['More','more']]
 }else if(key==='hobby'){
  d.subject=dialogueTopic(a,r);const interest=d.subject,duo=sharedHobbies[interest]||sharedHobbies.Music;
  if(!r.known.includes(interest))r.known.push(interest);
  const i=priorityOf(f)==='peace'||shy?1:0;line='I’m really into '+interest.toLowerCase()+'. I’ve been thinking about '+duo[i]+'. Would you go?';
  tagline='Discovered · '+interest;answers=[['Sounds great','yes'],['Tell me more','listen'],['My turn','share']];d.lastActivity=duo[i];gain=3
 }else if(key==='joke'){
  const laugh=!repeat&&!low&&(f.personality[3]+affinity(a)*.08>7||f.trait==='smooth');
  tone=laugh?'laugh':'listen';gain=laugh?4:0;line=repeat?'You told me that one already.':laugh?G.day%2===0?'Then I’ve been training for years.':pick(['Okay, that got me. Did your GPS at least tip you?','You sound just like me. I still get lost leaving the mall.']):'Sorry, I’m a little distracted. Can we talk about something else?';if(laugh)memory=G.day%2===0?'Traded workout jokes':'Laughed about getting lost in Palmera'
 }else if(key==='flirt'){
  const mutual=romance&&(pair||d.offered==='flirt'||!repeat&&chemistry(a,r)>=34&&affinity(a)>25);
  if(!mutual){if(friend)r.giveSpace=now()+18;line='I don’t feel that spark. Let’s leave it there.';tagline='Taking space';tone='boundary';gain=0;answers=[['Of course','bye'],['Just friends','friends']]}
  else{d.offered='';love=pair?6:10;gain=3;line=pair?'I feel the same. Can we set aside an evening just for us?':shy?'I was hoping you’d say that. Can we take it slowly?':'Good. I was trying to find a way to ask you out.';answers=[[canSuggest(a)?'Plan a date':'I’d like that',canSuggest(a)?'date':'kind'],['Take it slowly','quiet'],['Topics','topics']];memory=pair?'Made time for each other':'Shared a spark';tagline='Mutual interest'}
 }else if(key==='listen'||key==='quiet'||key==='sorry'){
  gain=low||r.tension>12?5:2;tone='listen';const troubled=low||r.tension>12||a.memory;
  if(friend){r.tension=Math.max(0,r.tension-(key==='sorry'?8:3));if(key==='sorry'&&r.topic==='missed'){r.topic='';r.asked=now()+2}stress(-7,a)}
  line=key==='sorry'?'I appreciate that. Next time let’s talk sooner.':troubled?'Thanks. I didn’t want advice. It helps just having someone here.':d.lastActivity?'I’d pick '+d.lastActivity+' over '+things[Number(d.lastActivity===things[0])]+'. I could spend hours doing that. What do you do to unwind?':shy?'Sometimes it’s nice not having to keep up a conversation.':'I’m trying to be better at checking in. How are you, really?';
  memory=troubled?'Listened through a difficult moment':'';answers=[['Open up','share'],['Make them laugh','joke'],['Topics','topics']];stress(-3)
 }else if(key==='share'){
  const caring=kind||r.trust>16;line=caring?'I’m glad you told me. I don’t want this to be all about me. How about we get away for a bit?':'I think I get it. I’m a little low on energy myself.';gain=caring?4:1;stress(caring?-8:-2);if(caring)memory='A heart-to-heart in '+place
 }else if(key==='kind'){gain=3;line=shy?'That means a lot. I didn’t know you felt that way.':'Right back at you. I’m so glad we met.';memory='A little kindness';tone='wave'}
 else if(key==='yes'||key==='plans'||key==='date'||key==='invite'){
  const wants=friend&&!d.busy&&canSuggest(a)&&!low&&(key!=='date'||dateReady(a));
  if(wants&&(key!=='yes'||shared))offer=makeOffer(a,key==='date'||couple(r)&&dateReady(a),sharedInterestStop(d));
  gain=key==='yes'?(shared?5:3):1;
  if(key==='yes')memory='Talked about '+(d.lastActivity||s.toLowerCase());
  line=offer?'':key==='date'?'I’d rather get to know each other a bit more first.':myPlans().some(m=>m.id===a.id)?'Let’s stick to the plans we already have.':low?'I need a quiet evening tonight. Maybe later.':key==='yes'?'Great! It’s more fun when somebody else gets it.':'My schedule’s tight. Can we check back in later?'
 }else{
  const late=G.h>20||G.h<6;line=low?'Honestly, today’s been a lot. Mind if I vent for a second?':f.personality[1]>6?pick(['You caught me in a good mood. Want to know why?','I’ve had a pretty good day. Tell me something about yourself.']):late?'It’s getting late. I’m taking a breather before heading home. How about you?':DEF[a.id]?.student?'I could use a break from coursework. How’s your day going?':standby?'I’ve been thinking about our last conversation. You doing okay?':G.weather==='Rain'?'Still drying out from the rain. Did it catch you too?':'I’ve been running around '+place+' all day. What do you do for fun?';
  answers=low?[['I’m listening','listen'],['Quiet company','quiet'],['Topics','topics']]:[['Ask about them','hobby'],['Open up','share'],['Topics','topics']]
 }
 if(friend){
  const initial=r.trust;gain=Math.min(repeat?0:gain,Math.max(0,18-(r.chatGain||0)));r.chatGain=(r.chatGain||0)+gain;
  changeRel(a,gain,love&&!repeat&&gain?love:0);socialCost(.05,a);r.talks=(r.talks||0)+1;r.nextHello=now()+2;r.last=now();
  changeNeed({social:gain?6:1,fun:gain},a);if(memory&&!repeat)recallMoment(a,memory);
  const diff=Math.round(r.trust-initial);d.feedback=(diff>0?'+'+diff+' trust':'')+(love&&!repeat&&gain?'  +'+love+' romance':'');
  if(G.party?.guests.includes(a.id)&&gain)G.party.score+=3
 }else{a.exchanges=(a.exchanges||0)+1;r.talks++}
 changeNeed({social:gain?6:1,fun:gain});if(!repeat&&gain){skill('social',.065);wish('chat')}
 if(offer)return showInvitation(d,offer);
 if(friend&&tone!=='boundary'&&gain&&!repeat&&d.round>=2&&['yes','kind','joke','news','share','day'].includes(key)&&(readyTogether(d)||d.round>=3)&&theirTurn(d))return;
 if(!answers.length){
  const closer=!friend&&!d.busy&&G.intros.length<16?['Swap numbers','number']:!d.busy&&!d.phone&&friend&&r.trust>=12&&!a.seated&&!d.walk&&!p.lot?['Walk together','walk']:['Compliment','kind'];
  answers=[closer,mayFlirt(d)&&!repeat&&!d.played.has('flirt')?[pair?'Be sweet':'Flirt','flirt']:['Ask about them','hobby'],['Topics','topics']]
 }
 if(d.round>=10||a.bio?.battery<8||d.busy&&d.round>=2)answers=[['Until next time','bye'],['More','more']];
 talkBeat(d,line,answers,tone,tagline)
}
function dialogueTick(dt){
 const d=dialogue,a=d.a,gap=dist(a,p),elapsed=worldTime-d.updated;
 if(!playing||d.owner!==p.id||p.q.length||p.lot!==d.lot||unavailable(a)||G.heat||p.ward||p.armed||p.ride&&!d.phone||exchange||scene?.target||isSceneActor(a)||G.accident||inSurf()||inFacility()||!d.phone&&(sceneLot(a)!==p.lot||gap>(d.walk?10:7.5)||!d.known&&!(p.lot?guests:walkers).includes(a)))return endDialogue();
 if(!d.phone){
  a.pause=worldTime+.7;
  const follow=d.walk&&!d.busy&&worldTime-d.born<100&&(!d.walkFrom||dist(d.walkFrom,p)<58);
  if(!a.seated&&!d.busy&&gap>(follow?2.05:2.6)&&(follow||worldTime-d.born<3)&&!a.field&&!a.prom){walkToward(a,p,dt,follow?3.48:1.81,1.8);a.moving=a.motion}
  else{a.moving=a.motion=0;if(!a.seated)a.a+=ad(a.a,angle(a,p))*Math.min(1,dt*6)}
  if(!runAnim||runAnim<.2)p.a+=ad(p.a,angle(p,a))*Math.min(1,dt*6);
  if(follow&&runAnim>.3&&gap<4&&dist(d.walkFrom,p)>14&&!d.reward){d.reward=true;changeRel(a,3);changeNeed({fun:7,social:8});recallMoment(a,'A walk through '+district(p.x,p.z));toast('A walk together · +3 trust')}
 }
 if(d.next&&worldTime>=d.next.when)return dialogueResult(d,d.next.cmd);
 if(elapsed>27||worldTime-d.born>(d.walk?125:d.busy?50:112))return endDialogue('I should get going. Talk soon.');
 if(elapsed>7.5&&!d.next&&!d.askedBack&&!d.offer&&d.round<8&&!d.busy&&d.tone!=='boundary'&&(d.round>0||!d.first))theirTurn(d,true)
}
function renderDialogue(){
 const el=$('dialogue'),d=dialogue;if(!d||d.revPaint===d.rev)return;d.revPaint=d.rev;
 const a=d.a,r=d.r,person=d.said?p:a,who=person===p?'You':a.f.name,icon=d.phone?'phone':d.walk?'people':'chat';
 const meta=[d.label,d.feedback].filter(Boolean).join(' · ')||(d.phone?'Calling '+shortName(a):d.known?(r.status||tier(r.trust))+' · '+EM[mood(a).e][0]:a.role||'Local');
 const options=dialogueActions().map(([k,n],i)=>`<button data-turn="${i}"><kbd>${keyHint(k)}</kbd><span>${esc(n)}</span></button>`).join('');
 $('hud').classList.add('in-dialogue');el.hidden=false;
 el.innerHTML=`<header>${portrait(person)}<div><strong>${esc(who)}</strong><small>${ic(icon,12)} ${esc(meta)}</small></div><button data-chat="topics" aria-label="Conversation topics">Topics</button><button data-chat="more" aria-label="More interactions">More</button><button data-chat="bye" aria-label="Say goodbye">${ic('close',16)}</button></header><p role="status">${esc(d.said||d.line)}</p><footer>${options||'<div class="thinking"><i></i><i></i><i></i></div>'}</footer>`;
 for(const b of el.querySelectorAll('button')){if(b.dataset.chat&&b.dataset.chat!=='bye'&&(d.tone==='boundary'||d.next||d.choices.some(v=>v[1]===b.dataset.chat)))b.hidden=true;b.onclick=e=>{e.stopPropagation();Sound.init();if(b.dataset.chat)chooseLine(b.dataset.chat);else dialogueActions()[+b.dataset.turn]?.[2]()}}
}
function conversationCamera(){
 const d=dialogue;if(!d||d.phone||!opt.autocam||camMode||d.walk||camHold>0||d.manual||dist(d.a,p)>4.3||runAnim>.37||matchMedia('(prefers-reduced-motion: reduce)').matches){if(d&&camHold>0)d.manual=true;return false}
 const a=d.a,ratio=W/H,mid={x:(a.x+p.x)/2,y:.84,z:(a.z+p.z)/2},len=cl(3.65+dist(a,p)*.57,4.1,6.6)*Math.max(1,.87/ratio)*camZoom;
 const yaw=angle(p,a)+d.side*1.14,tilt=p.lot?.38:.16;
 if(!p.lot)for(let f=.6;f<len;f+=.42)if(solid(mid.x-sin(yaw)*f,mid.z+cos(yaw)*f,.19,mid.y+f*tilt))return false;
 camera(mid,yaw,tilt,len,1.78);return true
}
// Three turns during an outing. A pause in the conversation doesn't freeze the
// simulation and cannot imply agreement to any change of relationship.
function visitConversation(q,a,m){
 const v=q.live,date=m?.romantic||q.label.startsWith('Date'),r=relation(a.id),tired=a.bio.battery<34||a.bio.stress>60,active=priorityOf(a.f)==='spark',interest=v.interest.toLowerCase();
 const w=q.kind==='stroll',dance=q.kind==='dance',meal=q.kind==='meal';
 v.chaptersLive=[
  [v.detail,v.choice,v.replies,v.match],
  dance?['What should we put on next?',['An old favorite','Something new'],['I know every word to this one!','I like the beat. Let’s try it.'],active?1:0]:meal?['Would you split something with me?',['Share dessert','Let them pick'],['You can have the last bite.','I know just the thing.'],a.f.likes.includes('Cooking')?1:0]:[w?'I come here to think. Where do you go?':date?'What makes you feel close to someone?':'How do you like to unwind?',['A quiet place','Good company'],['I like that. We don’t have to talk all the time.','Me too. I’m glad you’re here.'],a.f.personality[1]<5||tired?0:1],
  [date?'Do you want another date like this?':'Let’s do something together again. Any ideas?',[date?'I’d love that':'More '+interest,'No rush'],['I’ll remember that. I had fun with you.','Of course. Thanks for being honest.'],tired?1:0]
 ];
 v.turn=0;v.ask=false;v.answer=null;v.shared=0;v.inviteAgain=false;v.quiet=false;v.isDate=date;q.total=cl(17+q.duration*6,21,30);
 const complete=q.done;q.done=()=>{
  complete(v);if(!G.over&&r.met&&!r.muted&&v.shared>0){recallMoment(a,(date?'Date':'Time together')+' · '+(L[m?.place||p.lot]?.n||district(p.x,p.z)));if(v.inviteAgain&&v.shared>1&&canSuggest(a)){const next=makeOffer(a,date&&dateReady(a));if(next)addOffer(next)}}
 }
}
function visitProgress(q){
 const v=q.live;if(v.skipped||v.turn>=3)return;
 const start=[.07,.36,.68][v.turn],u=q.elapsed/q.total;
 if(u>=start&&!v.ask){[v.detail,v.choice,v.replies,v.match]=v.chaptersLive[v.turn];v.answer=null;v.ask=true;v.replying=false;v.reacted=null;hudTimer=0}
 if(v.ask&&u>=start+.237)answerVisit(q,-1)
}
function answerVisit(q,n){
 const v=q.live,a=G.people[q.partner];if(v.turn>=3)return;
 v.ask=false;v.answer=n;v.reacted=q.elapsed;v.replying=true;v.response=n===-1?'We can just take it all in.':v.replies[n];
 if(n>=0&&a&&interestedInTalking(a)){
  const r=relation(a.id),aligned=n===v.match;v.shared++;changeRel(a,aligned?2:.5,aligned&&v.isDate&&interested(a,r)?1:0);stress(aligned?-4:-1,a);
  if(v.turn===0&&n===1&&!r.known.includes(v.interest))r.known.push(v.interest);
  if(v.turn===2)v.inviteAgain=!n&&!v.quiet
 }else v.quiet=true;
 v.turn++;hudTimer=0
}
function interestedInTalking(a){const r=relation(a.id);return !r.muted&&!a.noContact&&!(r.giveSpace>now())}
function visitDialogue(q){const v=q.live;if(v.ask)return [v.speaker+' · '+(v.turn+1)+'/3',v.detail,responseActionsLive()];return v.reacted!=null&&q.elapsed-v.reacted<2.72?[v.speaker,v.response,[]]:null}