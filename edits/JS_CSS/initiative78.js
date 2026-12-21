// Keep every topic and the current replies in the same live dialogue.
function sheet78(d,cmd){
 if(d.next||d.tone==='boundary')return;
 if(cmd==='sheet59'&&d.sheet78)d.sheet78=null;
 else{d.more59=null;d.sheet78={index:cmd==='sheet59'?0:+cmd.slice(10)}}
 d.updated=worldTime;d.rev++;hudTimer=0;renderDialogue()
}
function groups78(d){
 const {a,r,phone,busy,known}=d,all=topics59(d),collect=(...names)=>all.filter(t=>names.includes(t.name)).flatMap(t=>t.rows);
 const talk=collect('Chat','Personal','Meet'),life=collect('Interests','Trust');
 if(!busy&&known){talk.unshift(['Life lately','story65']);talk.push(['Apologize','sorry'],['Clear the air','say78:mend']);life.push(['What shaped you?','say78:home'])}
 const tabs=[['Talk',talk]];
 if(life.length)tabs.push(['Personal',life]);
 if(busy||!known)return tabs;
 const activities=[...collect('Activities')];if(canSuggest(a))activities.unshift(['Make plans','invite']);
 if(!phone&&r.trust>=15){activities.push(['Spend time · 1½ h','hang']);if(!p.lot&&!d.walk)activities.unshift(['Walk together','walk']);if(DEF[a.id]&&!G.task&&r.favor!==G.day)activities.push(['Offer a favor','say78:favor'])}
 if(!phone&&!G.house.includes(a.id)&&G.house.length<4&&r.trust>=60&&!guarded(a))activities.push(['Live together?','say78:homeTogether']);
 if(activities.length)tabs.push(['Activities',activities]);
 const pair=couple(r),rom=[];
 if(!guarded(a)&&known&&!r.justFriends&&compatible(p,a)&&interested(a,r,true)){
  if(mayFlirt(d))rom.push([pair?'Be affectionate':'Flirt','flirt']);
  if(canSuggest(a)&&dateReady(a))rom.push(['Plan a date','date']);
  if(!phone&&r.trust>=20){rom.push(['What feels right?','say78:pace']);if(r.love>=14||pair)rom.push(['Ask for a kiss','say78:askKiss']);if(r.trust>=30&&r.love>=15)rom.push(['Go out now · $55','say78:go']);if(!pair&&r.love>=35)rom.push(['Be a couple?','say78:commit']);if(r.status==='Dating'&&r.trust>=70&&r.love>=70)rom.push(['Propose marriage','say78:propose']);if(r.status==='Engaged')rom.push(['Wedding · $250','say78:wedding']);if(pair&&r.trust>=60&&r.love>=55&&G.flags.family)rom.push(['Family planning','say78:family']);if(pair&&['motel','mariner',homeId()].includes(p.lot))rom.push(['Time alone?','say78:private'])}
 }
 if(pair)rom.push(['Discuss splitting up','say78:part']);else if(rom.length)rom.push(['Just friends','friends']);
 if(rom.length)tabs.push(['Relationship',rom]);return tabs
}
function sheetBody78(d){
 const tabs=groups78(d),index=cl(d.sheet78.index,0,tabs.length-1),r=d.r,last=r.recollections?.at(-1);
 const chip=(row)=>`<button data-chat="${row[1]}">${esc(row[0])}</button>`;
 return `<section class="sheet78" aria-label="Full interaction sheet"><div class="bond78"><span>${esc(d.known?r.status||tier(r.trust):d.a.role||'Local')}</span><span>${esc(pronOf(d.a.f))}</span>${d.known?`<b>Trust ${Math.round(r.trust)}</b>${r.love?`<b>♥ ${Math.round(r.love)}</b>`:''}`:''}</div><nav>${tabs.map(([name],i)=>`<button data-chat="section78:${i}" aria-pressed="${index===i}">${name}</button>`).join('')}</nav><div class="choices78">${tabs[index][1].map(chip).join('')}</div>${last?`<small>${ic('clock',12)} ${esc(last.title)} · Day ${last.day}</small>`:''}<strong>Reply to ${esc(shortName(d.a))}</strong></section>`
}
const words78={
 'say78:stay':'Let’s stay here for a bit.', 'say78:walk':'I’d like that. You lead, I’ll walk with you.',
 'say78:yesKiss':'Yes, I’d like that.', 'say78:noKiss':'Not right now. I’m happy just talking.', 'say78:askKiss':'Could I kiss you?',
 'say78:encore':'You’ve been hiding that talent from me. Do it again!', 'say78:how':'How did you learn to do that?', 'say78:show':'Go on, show me.',
 'say78:home':'What’s a tradition you grew up with that you still keep?', 'say78:mend':'Can we talk about what went wrong?', 'say78:pace':'What are you looking for in a relationship?', 'say78:go':'How about a date, right now? My treat.', 'say78:family':'Have you thought about having a family?', 'say78:commit':'How do you feel about making this official?', 'say78:propose':'I want to build a life with you. Will you marry me?', 'say78:wedding':'Should we celebrate our wedding today?', 'say78:private':'Would you like some time alone together?', 'say78:part':'I’ve been wondering if we’d be better apart.', 'say78:homeTogether':'Would you want to move in with me?', 'say78:favor':'Is there anything I could help you with?'
};
const routines78={Music:['I can turn the parking meter’s beep into a hook. Want to hear it?','There. Now every time you park you’re going to think of me.','duet'],Dance:['I learned the footwork to that song you hear everywhere. Can I show you?','Okay, that last spin wasn’t exactly planned. How’d I do?','dance'],Sports:['Want to see the little foot fake I’ve been practicing?','See? Everyone looks left. You did too.','dance'],Cooking:['I can flip an omelet one-handed now. Want the extremely serious demonstration?','First the wrist, then the pan. And then, usually, the floor.','talk'],Photography:['I’ve been finding faces in the city. Can I show you one?','See those windows? Two eyes and a very judgmental eyebrow.','wave'],Books:['I learned a poem by heart. Can I try the last line on you?','“The train has gone, but the bench remembers two.” Well?','speaking'],Theater:['I’ve been working on my best game show host. Want to hear it?','Congratulations! You’ve won a week of free parking at… an abandoned mall.','wave']};
const contactKey78=(a,k)=>k+'78_'+p.id+'_'+a.id;
function kissReady78(d){
 const {a,r}=d;return mayFlirt(d)&&!d.walk&&!a.ride&&!a.seated&&!p.ride&&nearby(a,3.4)&&!needsSpace51(a)&&r.tension<13&&a.bio.stress<56&&r.trust>=30&&(couple(r)&&r.love>=20||r.love>=27&&r.dates>0)&&!(G.cool[contactKey78(a,'kiss')]>now())&&footSegment(a,p,p.lot,.22)
}
function leadPoint78(a){
 if(p.lot||G.weather==='Rain')return null;
 const safe=q=>abs(q.x-road(street(q.x)))>8&&abs(q.z-road(street(q.z)))>8;
 for(const span of [16,9,5])for(const angle of [p.a,p.a+PI/2,p.a-PI/2,p.a+PI,0,PI/2,PI,-PI/2]){
  const q={x:a.x+sin(angle)*span,z:a.z-cos(angle)*span};
  if(safe(q)&&idx(a.x)===idx(q.x)&&idx(a.z)===idx(q.z)&&footSegment(a,q)&&footSegment(p,q))return q
 }
 return null
}
function initiate78(d,flirty=false){
 const {a,r}=d;if(d.busy||!d.known||!G.flags.autonomy||a.noContact||r.muted||guarded(a)||r.giveSpace>now()||r.tension>18||a.bio.battery<26||a.bio.stress>58||!r.met)return false;
 const interest=a.f.likes.find(v=>routines78[v]),outgoing=a.f.expressive+a.f.personality[1]>=11,romance=dateReady(a),key=contactKey78(a,'idea');
 const ask=(title,line,rows)=>{d.askedBack=true;G.cool[key]=now()+4;talkBeat(d,line,rows,'listen',title);return true};
 const phase=mod(G.day+(DEF[a.id]?.i||0)+Math.floor((r.talks||0)/4),4);
 if(kissReady78(d)&&(flirty||couple(r)&&phase!==1)){
  d.kissAsked78=true;G.cool[contactKey78(a,'kiss')]=now()+6;
  return ask('A quiet moment',a.f.pace==='slow'?'I’d like to kiss you. Would that feel right to you too?':couple(r)?'I’ve missed this. Can I kiss you?':'I’m a little nervous asking… would you like a kiss?',[['Yes, kiss me','say78:yesKiss'],['Not now','say78:noKiss'],['Just talk','say78:stay']])
 }
 if(G.cool[key]>now()&&!flirty)return false;
 if(canSuggest(a)&&romance&&(flirty||phase===1||!couple(r))){const m=makeOffer(a,true,sharedInterestStop(d));if(m){d.askedBack=true;G.cool[key]=now()+8;showInvitation(d,m);return true}}
 if(flirty)return false;
 const walk=!d.phone&&!d.walk&&!p.lot&&r.trust>=13&&a.need.energy>25&&p.need.energy>16&&(!outgoing||phase%2===0||!interest)&&leadPoint78(a);
 if(walk){d.trail78=walk;return ask('A walk together',a.f.likes.includes('Nature')?'I know a quieter stretch just up here. Mind walking with me?':'I could use some air. Want to walk a bit? I’ll lead.',[['Walk with them','say78:walk'],['Stay here','say78:stay'],['Maybe later','later']])}
 if(!d.phone&&!d.walk&&r.trust>=9&&(interest||outgoing)){
  d.trick78=interest||'Theater';const x=routines78[d.trick78];return ask(outgoing?'Showing off':'A little nervous',x[0],[['Show me','say78:show'],['How’d you learn?','say78:how'],['Maybe later','later']])
 }
 return false
}
function response78(d,k,repeat){
 const {r,a}=d,next=['Keep talking','day'],later=['Another time','later'],topics=['Topics','topics'];
 const send=(line,answers=[next,['Ask about them','hobby'],topics],tagline='A moment together',gain=1,love=0,memory='',tone='talk')=>({line,answers,tagline,gain:repeat?0:gain,love,memory,tone});
 if(k==='walk'&&d.trail78&&!p.lot&&!d.phone&&!d.busy){
  d.walk=true;d.walkFrom=coords(p);d.lead78=d.trail78;d.trail78=null;d.leadUntil78=worldTime+20;
  return send('This way. I’ll slow down if you want to stop anywhere.',[['How’s life?','ask59:day'],['Make them laugh','joke'],['Stop walking','say78:stay']],'Walk alongside',2)
 }
 if(k==='stay'||k==='noKiss'){
  if(d.kissAsked78){G.cool[contactKey78(a,'kiss')]=now()+36;d.kissAsked78=false}d.trail78=d.lead78=null;d.walk=false;
  return send('Of course. I’m happy right here with you.',[next,['Open up','share'],topics],'Just talking',0)
 }
 if(k==='askKiss'||k==='yesKiss'){
  const asked=d.kissAsked78&&k==='yesKiss';d.kissAsked78=false;
  if(asked)G.cool[contactKey78(a,'kiss')]=0;
  if((!asked&&k!=='askKiss')||!kissReady78(d))return send('I’d rather just talk right now. Thanks for asking.',[next,['Of course','quiet'],topics],'Taking it slowly',0);
  G.cool[contactKey78(a,'kiss')]=now()+12;d.close78={from:coords(a),start:worldTime+4,until:worldTime+3};
  return send(asked?'Come here. I’m glad I asked.':'Yes. I was hoping you’d ask.',[next,['More time together','hang'],topics],'Mutual affection',0)
 }
 if(k==='show'&&d.trick78){const x=routines78[d.trick78];return send(x[1],[['Do that again','say78:encore'],['How’d you learn?','say78:how'],['My turn','news']],d.trick78,3,0,'A private '+d.trick78.toLowerCase()+' performance',x[2])}
 if(k==='how'||k==='encore')return send(k==='how'?'A friend taught me. I was terrible for weeks. What would you teach me?':'You’re enjoying this way too much. All right, one more time.',[['Share something','news'],['Offer support','ask59:care'],topics],'Trading talents',2,0,'Swapped hidden talents',k==='encore'&&d.trick78?routines78[d.trick78][2]:'laugh');
 if(k==='home')return traditions78(d,send);
 if(k==='pace')return send(valueLine(a),[['That makes sense','kind'],['Talk boundaries','ask59:space'],topics],'What matters',2,0,'Talked about our pace');
 if(k==='mend'){if(!repeat&&r.tension>4)r.tension=Math.max(0,r.tension-9);return send(r.tension>9?'I’m still hurt, but I’d like to hear your side.':'We’re okay. I appreciate you checking in.',[['Listen first','listen'],['I’m sorry','sorry'],next],'Clearing the air',2)}
 if(k==='commit'&&readyTogether(d))return send('Yes. Do you want to make it official?',[['Yes, let’s','steady'],['Not yet','slow'],['Friends','friends']],'Where we stand',0);
 if(k==='propose'&&r.status==='Dating'&&mayFlirt(d)&&r.trust>=70&&r.love>=70&&r.tension<12&&a.bio.stress<60){r.status='Engaged';relationshipCheck(a);for(const b of [p,a])moodlet('affectionate','We’re engaged!',20,85,b,true);return send('Yes! I’ve been hoping we’d talk about our future. Who do we tell first?',[["Let’s celebrate",'kind'],next,topics],'Engaged',5,8,'A marriage proposal')}
 const action={go:['I’d love that. Can we make it a two-hour date?','Start date · $55'],wedding:['I’d like a simple celebration, just us. Are you ready?','Celebrate · $250'],private:['Only if we can both change our minds. Shall we check whether we have privacy?','Check privacy'],part:['Do you mean you want to end our relationship?','Yes, break up'],family:['Let’s talk about what each of us wants first.','Family options'],homeTogether:['Sharing a home is a big step. Are you ready for that?','Invite to household'],favor:['Would you pick up a package for me at '+(L[DEF[a.id]?.hang]?.n||'my usual spot')+'?','Start delivery']}[k];
 if(action&&activityOK78(d,k))return send(action[0],[[action[1],'act78:'+k],later,next],'Their answer',0);
 return send('I’m not there yet. Can we take our time?',[['Of course','quiet'],next,topics],'Their answer',0)
}
function activityOK78(d,k){
 const {a,r}=d;if(d.busy||!d.known||unavailable(a)||r.muted||r.giveSpace>now())return false;
 if(k==='part')return couple(r);if(d.phone||!nearby(a,7))return false;
 if(k==='favor')return !!DEF[a.id]&&!G.task&&r.favor!==G.day&&r.trust>=15;
 if(k==='homeTogether')return r.trust>=60&&r.tension<15&&!G.house.includes(a.id)&&G.house.length<4&&!guarded(a);
 if(!mayFlirt(d)||r.tension>18)return false;
 return k==='go'?r.trust>=30&&r.love>=15:k==='wedding'?r.status==='Engaged':k==='private'?couple(r):k==='family'&&couple(r)&&r.trust>=60&&r.love>=55&&G.flags.family
}
function activity78(d,k){
 const {a,r}=d;if(!d.choices.some(row=>row[1]==='act78:'+k)||!activityOK78(d,k))return showTopics(d);
 if(k==='go'&&G.cash<55||k==='wedding'&&G.cash<250)return talkBeat(d,'Let’s make it another day, when we can afford it.',[['I agree','quiet'],['Topics','topics']]);
 if(k==='part'){r.status='Ex';r.justFriends=true;r.love=0;r.giveSpace=now()+72;cancelDates(a);changeRel(a,-25);moodlet('sad','We went our separate ways.',16,77,p,true);return talkBeat(d,'I hear you. I’ll need some space now.',[['Goodbye','bye']],'boundary','Separated')}
 if(k==='wedding'){if(!spend(250,'Wedding celebration'))return;r.status='Married';changeRel(a,18,20);recallMoment(a,'Our wedding');badge('For better or worse');for(const b of [p,a])moodlet('affectionate','Just married!',24,95,b,true);endDialogue();advance(3);banner('Just married',a.f.name+' & '+p.f.name);return}
 if(k==='private'&&(![homeId(),'motel','mariner'].includes(p.lot)||guests.length||people().some(b=>b!==p&&b!==a&&b.lot===p.lot)||!recordOf(p).gear.barrier||r.trust<45||recordOf(p).lastPrivate>now()-8))return talkBeat(d,'Let’s wait. We need privacy, some time and our care kit.',[['Of course','quiet'],['Keep talking','day']]);
 endDialogue();if(k==='go')return socialRoutine({id:a.id},'date',a,r);if(k==='family')return show('familyPlan',{id:a.id});if(k==='private')return sharePrivateTime(a);if(k==='homeTogether')return moveIn(a);
 if(k==='favor'){const v=DEF[a.id];startTask({n:'A favor for '+a.f.name,type:'favor',contact:a.id,fee:120,steps:[makeStep(L[v.hang],'Collect a parcel at '+L[v.hang].n),makeStep(L[v.work],'Deliver to '+L[v.work].n)]})}
}
// The partner walks to the shared mark rather than sliding either actor
// through a wall. Moving away interrupts it before a memory is granted.
function gesture78(d,dt,gap,follow){
 const {a,r,close78:v}=d;
 if(v){
  if(runAnim>.25||worldTime>v.until||!mayFlirt(d)||gap>3.5){d.close78=null;a.motion=0;return false}
  if(v.met){if(worldTime-v.start<1.45){a.motion=0;return true}
   if(dist(a,v.from)>.18&&footSegment(a,v.from,p.lot)){walkToward(a,v.from,dt,1.45,.16);a.a=angle(a,p);return true}d.close78=null;return false}
  if(gap>.56){walkToward(a,p,dt,1.76,.49);return true}
  v.met=true;v.start=worldTime;v.until=worldTime+3.9;a.a=angle(a,p);a.motion=0;useHands('listen',1.62);changeRel(a,2,4);recallMoment(a,'Shared a kiss');for(const b of [p,a])moodlet('affectionate','A kiss we both wanted.',4,43,b,true);return true
 }
 if(!d.lead78)return false;
 if(!follow||worldTime>d.leadUntil78||dist(a,d.lead78)<.36){d.lead78=null;return false}
 if(gap>3.65||!footSegment(a,d.lead78)){a.motion=0;a.a+=ad(a.a,angle(a,p))*Math.min(1,dt*5);return true}
 walkToward(a,d.lead78,dt,1.74,.3);return true
}
const closePose78=a=>dialogue?.close78?.met&&(a===p||a===dialogue.a)&&worldTime-dialogue.close78.start<1.45;
const affection78=()=>sin(PI*cl((worldTime-dialogue.close78.start)/1.45,0,1));
function traditions78(d,send){
 const a=d.a,i=mod(G.seed+(DEF[a.id]?.i||0)*5,7),line=['Sunday dinners with an extra chair. Nobody needed an invitation.','A street cookout after the first hot day. Every family brought a different dish.','A midnight phone call on New Year’s. We’d pass the phone all the way down the table.','Everyone gets to pick one song for the drive home, even the youngest.','We trade books with handwritten notes inside instead of buying birthday cards.','Two languages at the dinner table. I still remember my aunt’s jokes better in hers.','My grandma made us dress up for the first game of every season. Even at home.'][i];
 return send(line+' What about your family?',[["Share a memory",'share'],['Make a tradition','invite'],['Tell me more','listen']],'Family traditions',2,0,'Learned a family tradition')
}