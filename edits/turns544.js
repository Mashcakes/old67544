const blocked544=()=>!!p.q.length&&!seat244()&&!bench413();
const speaker544=(id,o)=>id==='hello'?o.a:id==='ambient'?(o.indoor?guests:walkers)[o.i]:G.people[o.id];
function unavailable544(a,phone=false){
 if(!a||a===p||a.dead||a.gone)return 'They’ve moved on.';
 if(silenced(a))return 'Contact blocked. Check your boundaries first.';
 if(a.down||a.ward||detained(a)||isSceneActor(a)||a.ride||a.unit)return shortName(a)+' can’t talk right now.';
 if(p.armed)return 'Put away what you’re holding before you talk.';
 if(p.ward||G.surrender||G.over||G.heat||G.accident||exchange||deciding()||inSurf()||inFacility())return 'Get to safety before starting a conversation.';
 if(blocked544())return 'Finish your current activity first.';
 if(callerBusy(a)||a.guestWalker||residentSteps.has(a)&&!residentSteps.get(a).every323)return shortName(a)+' is busy. Give them a minute.';
 if(!phone&&(p.ride||sceneLot(a)!==p.lot))return 'Meet in person or call from Contacts.';
 if(phone&&a.noContact)return shortName(a)+' isn’t taking calls.';
 return ''
}
function openTurn544(id,o){
 if(opt.liveChat===false)return false;
 const a=speaker544(id,o),why=unavailable544(a,o.phone);
 const stop=reason=>{if(!ui.length&&!$('overlay').hidden)closeAll();toast(reason);return true};
 if(why)return stop(why);
 if(!o.phone&&p.lot&&(!roomLine213(p,a)||dist(a,p)>6.6)){
  if(inside381(a,p.lot))return stop('Give them some privacy.');
  const spot=approach544(a);
  if(!spot)return stop('There’s no clear place to talk.');
  closeAll();endDialogue();forgetHello();walkTarget=null;
  if(walkTo314(spot)&&walkTarget?.tap314){
   walkTarget.tap314.speaker544={a,id,o,place:p.lot,owner:p};
   hudTimer=0;return true
  }
  return stop('Move a little closer to talk.')
 }
 if(!o.phone&&dist(a,p)>7.5)return stop('Move closer to '+shortName(a)+' to talk.');
 // A short, interruptible background pastime can yield the turn. A
 // scheduled action, private care, refusal or blocked contact cannot.
 if(!o.phone&&residentSteps.get(a)?.every323){residentSteps.delete(a);a.motion=0;a.path=null}
 if(tryDialogue(id,o))return true;
 return stop(shortName(a)+' can’t talk right now.')
}
function approach544(a){
 const spots=[];
 for(let j=0;j<ROWS;j++)for(let i=0;i<COLS;i++){
  const q=cellCenter(i,j),d=dist(q,a);
  if(d<1.19||d>3.06||indoorBlocked(q.x,q.z,.33,p.lot)||inside381(q,p.lot)||!roomLine213(q,a)||crossing333(p,q.x,q.z))continue;
  if([...guests,...people()].some(b=>b!==p&&b!==a&&!b.gone&&sceneLot(b)===p.lot&&dist(b,q)<.84))continue;
  spots.push({...q,score:dist(p,q)+1.5*abs(d-1.92)})
 }
 return spots.sort((a,b)=>a.score-b.score).find(q=>toFloor314(p,q)?.length)
}
function arrive544(t){
 if(ui.length||dialogue||p!==t.owner||p.lot!==t.place||opt.liveChat===false)return;
 if(speaker544(t.id,t.o)!==t.a||dist(p,t.a)>5.6||!roomLine213(p,t.a))return toast('They’ve moved on.');
 openTurn544(t.id,t.o)
}
function neighbors544(){
 if(opt.liveChat===false)return '';
 return [...people(),...guests].filter(a=>a!==p&&sceneLot(a)===p.lot&&!unavailable544(a)&&dist(p,a)<4.3&&roomLine213(p,a))
  .sort((a,b)=>dist(p,a)-dist(p,b)).slice(0,3).map(a=>tile('chat','Talk to '+esc(shortName(a)),'Stay seated',()=>knownActor(a)?show('talk',{id:a.id}):show('ambient',{indoor:true,i:guests.indexOf(a)}))).join('')
}
function question544(d,cmd){
 if(cmd==='ask59:moment'){
  const items=d.r.recollections||[];
  if(!items.length)return 'What would you like us to do together?';
  d.memory544=items[items.length-1-((d.recall544||0)%items.length)];d.recall544=(d.recall544||0)+1;
  const m=d.memory544;
  return m.place==='Phone call'?'Remember our call? I was thinking about it earlier.':'Do you remember when we were at '+m.place+'?'
 }
 return ({'ask59:memoryDetail':'Which part do you still think about?', 'ask59:memoryNow':'I’m glad we had that time. How have you been since?', 'ask59:memoryWorry':'I don’t think I told you how I felt about that.'})[cmd]
}
function remember544(d,key,repeat){
 const {a,r,memory544:m}=d,low=a.bio?.stress>55||a.bio?.battery<25,close=couple(r)||r.trust>55,shy=a.f.personality[1]<5;
 const prompt=(line,answers,tone='listen')=>({line,answers,tone,tagline:m?short227(m.day)+' · '+m.place:'Shared memories',gain:repeat?0:1,memory:''});
 if(!m)return prompt('I’d like to make some memories together. What do you enjoy?',[['Talk about hobbies','hobby'],['Share news','news'],['Ask about music','ask59:music']]);
 const next=r.recollections.length>1&&d.recall544<r.recollections.length?['Another memory','ask59:moment']:['Tell me about today','ask59:day'];
 const rough=r.tension>12||r.topic==='missed'||/missed|late|argue|fight|loss|separated|hurt|sorry|bad news/i.test(m.title);
 if(key==='ask59:moment'){
  const what=m.title.replace(/[.!?]+$/,'');
  const reply=rough?'I’m still trying to work out how I feel about it.':low?'I haven’t had much time to think lately.':close?'I didn’t know you still thought about that.':shy?'I remember. What made you think of it?':'Yeah, that takes me back.';
  return prompt('“'+what+'.” '+reply,[['What stuck with you?','ask59:memoryDetail'],[rough?'Be honest':'Check in',rough?'ask59:memoryWorry':'ask59:memoryNow'],next],rough?'listen':'talk')
 }
 if(key==='ask59:memoryWorry'||rough)return prompt('Okay. I don’t want to guess what you meant. Can you tell me?',[['Open up','share'],['Apologize','sorry'],['Not yet','quiet']]);
 if(key==='ask59:memoryDetail'){
  const line=/music|song|show|dance/i.test(m.title)?'The music. I still catch myself humming it. What have you been listening to?':m.place==='Phone call'?'Hearing your voice. Sometimes a text just isn’t enough. How are you doing?':close?'How easy it was to talk to you. I miss that. Could we make time for each other?':shy?'I didn’t have to fill every silence. Does that make sense?':'We actually slowed down for once. When did you last have a day like that?';
  return prompt(line,[canSuggest(a)&&close?['Make plans','invite']:['Share news','news'],['Open up','share'],next])
 }
 const thought=a.headspace?.notes?.at(-1);
 return prompt(low?'It’s been rough. I could use someone to listen.':thought&&thought.at>now()-8&&close?thought.line+' And you?':shy?'I’ve kept to myself a bit. How about you?':'Better now we’ve caught up. What’s new with you?',[[low?'I’m listening':'Share news',low?'listen':'news'],['Open up','share'],next])
}
function turns544(o){
 const cast=people().filter(v=>v!==p&&!v.dead),a=cast.find(v=>v.id===o.who544)||cast.find(v=>nearby(v))||cast[0];
 const preference=(name,k)=>toggle(name,!!opt.voices132[k],v=>{opt.voices132[k]=v;putSettings();Sound.refresh132();redraw(true)});
 let h=group371('Conversation settings','These are the same preferences as in Settings.',toggle('Live conversations',opt.liveChat!==false,v=>{opt.liveChat=v;putSettings();redraw(true)})+preference('My spoken replies','player')+preference('Conversations & calls','dialogue'));
 if(!a)return h;
 const r=relation(a.id),why=unavailable544(a),items=r.recollections||[];
 h+=pick371(o,'who544','Resident',Object.fromEntries(cast.map(v=>[v.id,v.f.name])),a.id);
 h+=group371('In person',esc(why||(dist(a,p)>7.5&&!p.lot?'Too far to talk.':r.giveSpace>now()?'Requested space':isOnDuty(a)?'On duty':'Within reach')),
  action371(btn('Talk in person',()=>show('talk',{id:a.id}),'small',!!why||(!p.lot&&dist(a,p)>7.5)||r.giveSpace>now(),'chat'),btn('Identity & voice',()=>{o.who=a.id;o.tab='identity543';delete o.undo371;redraw()},'small',false,'user')));
 return h+group371('Shared moments',items.length?'Latest first':'No shared memories yet.',items.slice().reverse().map(m=>`<div class="row543"><span>${esc(m.title)}<small>${esc(m.place)}</small></span><span>${short227(m.day)}</span></div>`).join(''))
}
