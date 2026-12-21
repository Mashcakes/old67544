// Only store decisions, not generated prose. A new line can refer to the
// same place from work, an approach, a ride, or the following day.
const phrases250={
 'local250:day':'Where are you headed today?', 'local250:favorite':'Where do you go when you have a little time to yourself?',
 'local250:more':'What’s the best part of it?', 'local250:map':'Can you show me where that is?',
 'local250:rest':'Maybe a quiet hour with a book would help.', 'local250:meal':'Find a table, eat something, take your time.',
 'local250:active':'I’d get out of the house and do something active.', 'local250:listen':'I’ve got time. What’s on your mind?'
};
function echo250(a,add=false){
 const r=recordOf(a);if(!r)return;
 let e=r.echo250?.find(v=>v.who===p.id);if(!add)return e;
 if(!e){const m=r.echo250??=[];m.unshift(e={who:p.id,day:G.day,count:0,pick:'',due:0,done:0,last:0,op:0});if(m.length>5)m.pop()}
 if(e.day!==G.day){e.day=G.day;e.count=0}return e
}
function detour250(a,d){
 if(!G.flags.lifeSimSchedules||!G.flags.autonomy||d.guard||d.student||G.house.includes(a.id)||a.ward||a.bio.ill>4||G.h<d.end||G.h>=Math.min(23,d.end+2.3))return '';
 const e=recordOf(a)?.echo250?.find(v=>v.pick&&v.due===G.day);if(!e||!serviceOpen(L[e.pick]))return '';
 if(a.where===e.pick&&!journeys65.has(a))e.done=G.day;
 return e.pick
}
function intent250(a){
 const v=a.local250,d=DEF[a.id],r=recordOf(a),e=echo250(a),outgoing=a.f.personality[1]>=6;
 const phase=v?agenda250(a):null;
 const dest=phase?.place||journeys65.get(a)?.to||a.lot||a.where||d?.hang;
 const target=L[dest],office=L[v?.work||a.job?.id||d?.work],job=v?.job||d?.role||'my shift';
 const h=v?.end||d?.end||17,home=dest===(v?.home||d?.home)||target?.private;
 const open=phase?.off||phase?.aim==='leisure'||phase?.aim==='errand';
 const tired=(a.bio?.stress??r?.stress)>54||(a.bio?.battery??100)<20||r?.fatigue>60;
 let place=v?.hang||d?.hang;if(!place||L[place]?.private||!L[place]?.entry)place=outgoing?'cafe':'library';
 return {v,d,r,e,outgoing,target,office,job,h,home,open,tired,phase,place}
}
function callback250(e){
 if(!e?.pick||e.due<G.day-4)return '';
 const n=L[e.pick]?.n;if(!n)return '';
 if(e.done)return ['','I took your advice. Found a quiet seat at '+n+' and finally finished my book.','You were right about a proper meal. I went to '+n+' and left my phone in my pocket.','I went to '+n+' like you said. I’m feeling it in my legs today.'][e.op]||'';
 return e.due<G.day?'I never made it to '+n+'. My day got away from me.':e.due===G.day?'Still hoping to get to '+n+' today. Thanks for the idea.':''
}
function greet250(a){
 const {v,e,outgoing,tired,open,phase}=intent250(a),n=shortName(a);
 if(a.role==='Staff')return e?'Back again? Let me know if you need a hand.':'Hi, I’m '+n+'. What can I help you with?';
 const follow=callback250(e);if(follow)return follow;
 if(e?.count&&e.day===G.day)return outgoing?'Twice in one day! Did you get everything done?':'Hey, again. Taking the same way back?';
 if(e)return outgoing?'Oh hey, '+shortName(p)+'! How’s your week going?':'Good to see you again. Got a minute?';
 if(v?.onboard||v?.waiting)return 'Hey. Are you taking the bus too?';
 if(tired)return 'Oh, hey. Sorry, I’m a bit worn out.';
 if(G.weather==='Rain')return outgoing?'You think we can make it to the next corner before it really comes down?':'Hi. Not much shelter through here, is there?';
 if(!open&&phase?.aim==='work')return G.h>v.start?'Hi. Can we walk and talk? I’m running behind.':outgoing?'Hey, I’m '+n+'. Heading to work too?':'Hi. I’ve got a minute before my shift.';
 if(phase?.aim==='lunch')return 'Hey, have you eaten? I’m trying to beat the line.';
 const variants=outgoing?['I’m '+n+'. You live around here?', 'Hey! Know anywhere good for coffee?', 'Hi! You look familiar. Have we met?']:['Hey. How’s it going?', 'I’m '+n+'. Nice to meet you.', 'Hi there. Pretty quiet out here, huh?'];
 return variants[mod(v.roll+G.day,variants.length)]
}
const craft250={
 'Food service':['The cook lets me pick the music before we open.','I still remember the first tip I earned.','I can tell who’s coming in by the way they knock on the window.'],
 'Office hours':['I like solving the cases people keep passing around.','Someone left muffins in the break room. Made my morning.','I’m learning how to leave work at work.'],
 'Evening retail':['I remember regulars by what they buy. Names take a little longer.','I got to redo our whole front display.','Evening customers tell the best stories.'],
 'Early shift':['I like the city before the traffic starts.','We get through the deliveries before most people are up.','There’s a little crew of us who always have breakfast together.'],
 Freelance:['My favorite part is handing over a finished piece.','I can take a walk when I get stuck. Helps more than coffee.','A client recommended me to a friend. That felt good.'],
 Student:['A classmate saved me a seat. I was having a rough morning.','I found a study group that actually studies.','I finally passed the class I was worried about.']
};
function answer250(a,key,repeat=false){
 const x=intent250(a),{v,job,h,phase,office,home,outgoing,tired,target,r,place}=x,e=echo250(a,true),m=key.split(':')[1]||key;
 const offer=['A local favorite','local250:favorite'],end=['See you','bye'],more=['Tell me more','local250:more'],listen=['I’m listening','local250:listen'],topics=['Topics','topics'];
 const sign=!knownActor(a)&&!a.noContact&&G.intros.length<16?['Swap numbers','number']:topics;
 const finish=(line,answers,tagline='Around town',gain=2,tone='talk',memory='')=>({line,answers,tagline,gain:repeat?0:gain,tone,memory});
 const we=outgoing?'I like a little noise.':'I like to have some space.';
 if(!e)return finish('Maybe another time.',[end]);
 const previous=e.count++;e.last=G.day;
 if(repeat&&m!=='map')return finish('I think I told you that one already. What about you?',[["I’ll share",'share'],topics,end],'Your turn',0,'listen');
 const choice=['','rest','meal','active'].indexOf(m);
 if(choice>0){
  if(e.pick&&e.due>=G.day&&!e.done)return finish('I’m sticking with '+L[e.pick].n+' for now.',[sign,end]);
  if((choice===3&&tired)||(choice===2&&r.cash<8)||(choice===1&&a.f.personality[2]>8&&outgoing))return finish(choice===3?'Not today. I’m barely keeping my eyes open.':choice===2?'Payday’s a way off. I’m cooking at home.':'I’ve sat still long enough today. I need to get moving.',[topics,offer,end],'Their call',1);
  const t=['','library','diner','gym'][choice],base=v?L[v.work]:office||outside(),pick=near250(base,[t],v?.roll||G.seed,t);
  const due=G.h<h+1.5&&serviceOpen(L[pick],h+.55)?G.day:G.day+1;
  Object.assign(e,{pick,op:choice,due,done:0});saveTimer=38;
  return finish('You know what? I’ll try '+L[pick].n+(due===G.day?' later today.':' tomorrow.')+' Ask me how it goes.',[sign,['What do you do?','work'],end],'Made a plan',3,'wave','Suggested '+L[pick].n)
 }
 if(m==='listen'){
  const detail=tired?'I’m running on fumes. Every time I slow down, I remember something else.':x.r?.cash<22?'I’ve been stretching every dollar. I need something that doesn’t cost much.':outgoing?'I get home and start scrolling until it’s late. I miss doing things after work.':'I spend a lot of time around people. Sometimes I just need a change of pace.';
  if(v)r.stress=Math.max(0,r.stress-2);
  return finish(detail+' Any ideas?',[["Try the library",'local250:rest'],['Sit down for a meal','local250:meal'],['Get moving','local250:active']],'Talk it over',2,'listen')
 }
 if(m==='favorite'||m==='map'){
  const l=L[place];if(m==='map'){
   G.pin={...coords(l.entry),id:l.id,n:l.n};hudTimer=0;
   return finish('Right here. '+l.n+', in '+district(l.x,l.z)+'. '+(serviceOpen(l)?'It’s open now.':'Check the hours before heading over.'),[sign,topics,end],'Marked on GPS',0)
  }
  const detail=({library:'The tables in the back are good for getting lost in a book.',gym:'I go to clear my head, not to break records.',studio:'People work on the most interesting things there.',market:'I go for one thing and come home with five.',diner:'The breakfast crowd knows everyone.',cafe:'One coffee can last me a whole afternoon.',arcade:'I still haven’t beaten my old score.',outfit:'I can spend ages just trying things on.'})[l.template]||we;
  return finish(l.n+'. '+detail,[['Show me on GPS','local250:map'],listen,topics],'Local favorite')
 }
 if(m==='work'||m==='more'){
  const detail=craft250[job],at=office?.n||'the neighborhood',skill=a.f.likes[0]?.toLowerCase()||'music';
  const story=detail?detail[mod((v?.roll||a.f.age)+G.day,3)]:a.job?work149({a,busy:isOnDuty(a),r:relation(a.id)},tired):'Mostly I’m trying to make more time for '+skill+'. '+we;
  if(m==='more')return finish(story,[listen,offer,sign],'Off the clock');
  return finish((job==='Student'?'I study at ':job==='Freelance'?'I do freelance work near ':'I work at ')+at+'. '+(phase?.off?'Today’s my day off.':G.h<h?'I finish around '+usClock44(h)+'.':'I’m done for today.'),[more,listen,topics],'Work & study')
 }
 const follow=callback250(e),lead=!previous&&v&&!dialogue?.line?.includes(shortName(a))?'I’m '+shortName(a)+'. ':'';
 const spot=target?.n||'town';let line=home?(tired?'Straight home. I could sleep for a week.':'I’m heading home. Been on my feet long enough.'):v?.waiting?'I’m catching the '+v.waiting.key+' to '+place134(v.waiting.to)+'.':v?.at?'I’m here '+(phase?.aim==='work'?'until '+usClock44(h)+' today.':'for a bit. '+we):phase?.aim==='lunch'?'Lunch break. '+(r.cash>=8?'I’m going to '+spot+'.':'I brought something from home.'):phase?.aim==='errand'?'I need to stop at '+spot+' before I forget again.':phase?.aim==='work'||phase?.aim==='study'?'On my way to '+spot+'. '+(G.h>v.start?'I’m running late.':'I start at '+usClock44(v.start)+'.'):a.lot?'I’ve got a little time here. '+we:'I’m headed to '+spot+'. '+we;
 if(follow)line=follow;
 return finish(lead+line,[tired?listen:['How’s work?','work'],offer,tired?topics:listen],tired?'Long day':'Today',2,tired?'listen':'talk')
}
function compact250(w,o,say){
 if(!w.local250||w.noContact)return '';
 const choices=o.reply250||[['Where to?','local250:day'],['Local favorite','local250:favorite']];
 return choices.filter(([,k])=>k.startsWith('local250:')||k==='work').map(([name,k])=>btn(name,()=>{const q=answer250(w,k);o.reply250=q.answers;say(q.line,q.tagline)},'fill')).join('')
}