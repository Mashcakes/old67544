const tradeStories113={
 lifeguard:'I spent a lot of summers watching the tide from a lifeguard stand.',service:'I started out serving tables. I still remember the regulars’ orders.',kitchen:'My first kitchen job was all prep. I got good at feeding a crowd.',team:'I used to play on a team. I miss those long rides home together.',repair:'I spent my apprenticeship taking things apart and hoping they’d work again.',study:'I was always the last person to leave the library.',maker:'At art school I kept a sketchbook full of strangers on the bus.',courier:'I used to do deliveries. I knew the shortcuts before I knew the street names.',carer:'I took care of people for a living. You learn when to sit and listen.',housekeeping:'I worked in housekeeping. A fresh set of sheets can turn a day around.',finance:'I got into bookkeeping. I liked making sense of a mess of receipts.',advocacy:'I interned in a law office. Most of it was making sure people got heard.',realty:'I learned sales by showing apartments. You can tell when a place feels right.',stage:'In performing arts we used to warm up in the hall. I miss that sound.',horticulture:'I worked in community gardens. We used to trade tomatoes for coffee.',publicOffice:'At my city internship I got to see how much a single letter can change.',transit:'I used to work in transit. I’d get to know the same faces every morning.',rider:'I did deliveries on two wheels. I still check the forecast before I leave.',returning:'I’m trying to make a fresh start. I’m taking it one day at a time.',oldhand:'I used to organize a group. These days I’m looking for something different.'
};
const trades113={
 art:['making things','finishing one sketch instead of starting ten','save the first draft, even if it’s rough'],social:['meeting people','starting a conversation with a stranger','ask a follow-up before changing the subject'],body:['training','getting my pacing right','start slow enough that you can still talk'],drive:['driving','getting across town without rushing','leave ten minutes early and put on a good song'],cooking:['cooking','getting everything hot at the same time','prep everything before you turn on the stove'],cleaning:['keeping a place together','doing a little every morning','finish one corner before you move on'],logic:['solving problems','breaking a big job into little ones','write down what you know first'],mechanic:['fixing things','getting an old motor running','take pictures as you go so you remember the order'],parenting:['looking after family','making time for everyone','let them choose what you do together']
};
function voice113(a,young,neutral,older){return a.f.age<=26&&a.f.expressive>=5?young:a.f.age>=56?older:neutral}
function history113(a){
 const job=a.job&&careers[a.job.id],t=tradeStories113[a.f.background];
 if(t)return t;
 if(job)return 'I work at '+L[a.job.id].n+'. '+(a.job.last===G.day?'I just finished a shift.':a.job.level>=2?'I’m helping the newer people get settled.':'I’m still learning the ropes.');
 if(a===p&&G.uni||DEF[a.id]?.student)return 'I’ve been trying to find a quiet spot to study at Westgate.';
 return voice113(a,'I’m still figuring out my next move. It’s a lot, honestly.','I’m making a new start here in Palmera.','I’ve started over before. It’s different every time.')
}
function best113(a){
 const k=careers[a.job?.id]?.[1]||historySkills[a.f.background]?.[1]||'social';
 return Object.keys(trades113).reduce((best,x)=>(a.skills?.[x]||0)>(a.skills?.[best]||0)?x:best,k)
}
function say113(d,k){
 const h=voice113(p,'Hey, ','','Tell me, ');
 if(k==='local'){
  const wire=wire111();d.clip113=wire[0];return d.clip113?'Did you see this on Daily Palm? “'+d.clip113.title+'.”':'Has anything changed around here?'
 }
 if(k==='share')return history113(p)+' How about you?';
 if(k==='craft')return (h||'So, ')+'what’s something you’ve gotten good at?';
 if(k==='try')return voice113(p,'Okay, I’m in. I’ll give that a go.','I think I’ll try that.','I can make a little time for that.');
 if(k==='lesson')return 'What would you tell someone just starting out?';
 if(k==='memory')return 'How did you get into it in the first place?';
 if(k==='feel')return 'How are you feeling about it?';
 if(k==='mine')return 'For me, it’s '+trades113[best113(p)][0]+'. '+(skillTier(p,best113(p))>1?'I could show you a few things.':'I’m still working on it.');
 return 'What do you think?'
}
function answer113(d,k,repeat){
 const a=d.a,known=d.known,shy=a.f.expressive<4,tired=a.bio?.battery<25||a.bio?.stress>62,job=a.job&&careers[a.job.id],cl=d.clip113;
 const follow='chat_'+p.id+'_'+(a.id||'guest'),stamp=known&&G.cool[follow],teach=stamp&&stamp<G.day&&G.day-stamp<=7;
 const style=(one,two,three)=>voice113(a,one,two,three);
 if(!d.craft113||k==='craft'||k==='share')d.craft113=best113(a);
 const skill=d.craft113,[hobby,practice,tip]=trades113[skill],high=skillTier(a,skill)>0;
 const finish=[['Topics','topics'],['See you','bye']],craft=[['Any advice?','life113:lesson'],['How did it start?','life113:memory'],['My turn','life113:mine']];
 const say=(line,answers=finish,gain=2,memory='',tone='talk',tagline='Trading stories')=>({line,answers,gain,memory,tone,tagline});
 if(repeat)return say('We just talked about that. What else is on your mind?',finish,0,'','listen');
 if(k==='local'){
  let response=!cl?'Nothing I can think of.':cl.incident||cl.slug==='Court watch'?'I saw the report. I’d rather wait for the facts before blaming anyone.':cl.slug==='Elections'?'I did. '+cl.line:cl.slug==='Environment'?'I read it this morning. I’d like to be there the next time they need volunteers.':cl.line;
  return say(response,[['How do you feel?','life113:feel'],['Tell me about you','life113:share'],['Topics','topics']],1,cl?'Read about '+cl.title:'','listen','Daily Palm')
 }
 if(k==='feel')return say(!cl?'I’m taking it easy.':cl.incident||cl.slug==='Court watch'?'A little shaken. Would you keep me company for a while?':cl.slug==='Elections'?'Hopeful, but I want to see what changes on our street.':'It’s nice hearing about people looking out for each other.',[['I hear you','listen'],['Topics','topics']]);
 if(k==='share'){
  const w=history113(a),prefix=job&&p.job?.id===a.job.id?'Small world. We work in the same place! ':p.f.background===a.f.background&&a.f.background!=='new'?'That sounds familiar. ':'';
  return say(prefix+(w===history113(p)?'I’ve got a similar story. Lately I’m really into '+practice+'.':w),[['Your best skill?','life113:craft'],['My turn','life113:mine'],['Topics','topics']],3,'Compared life stories')
 }
 if(k==='memory')return say(job&&careers[a.job.id]?.[1]===skill?'At '+L[a.job.id].n+'. Someone stayed late to walk me through it, so I try to do the same.':style('A friend got me hooked. Now I’m the one getting everyone else into it.','I needed something to do on my own. I kept coming back to it.','There was a time when I couldn’t afford to hire anyone. It started there.'),[['Any advice?','life113:lesson'],['My turn','life113:mine'],['Topics','topics']]);
 if(k==='mine')return say(skill===best113(p)?'We should compare notes. I’ve been working on '+practice+'.':skillTier(p,best113(p))>1?'I’d take you up on that. You make it sound easy.':'If you enjoy it, keep going. It took me a while, too.',finish,3,'Shared a favorite skill','wave');
 if(k==='try'){
  if(known)G.cool[follow]=G.day;
  return say('Tell me how it goes next time I see you.',finish,2,'Offered a tip on '+hobby,'wave')
 }
 if(k==='lesson')return say((high?'Best advice I got: ':'I’m still learning too, but I’d say ')+tip+'.',[['I’ll try it','life113:try'],['What I do','life113:mine'],['Topics','topics']],3,'Talked about '+hobby);
 const prefix=tired?'It’s been a long day. ':shy?'Let me think. ':'';
 if(teach){delete G.cool[follow];return say('Still working on '+practice+'. Did you ever try my suggestion about '+hobby+'?',[["I'd like another tip",'life113:lesson'],['I’ll give it a go','life113:try'],['Topics','topics']],2,'Followed up about '+hobby,'talk','Checking in')}
 return say(prefix+style('Honestly? I’m really into ','I’ve been enjoying ','One thing I always make time for is ')+hobby+'. '+(tired?'I could use a break from it tonight.':'Lately it’s all about '+practice+'.'),craft,2,'A conversation about '+hobby,'talk','Off the clock')
}