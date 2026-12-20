// Only actual plays can prompt a recommendation. Keep a single, bounded
// memory per household member, not an account-wide list of private history.
function history211(list){
 return arr(list).filter(v=>v&&['show','radio','song'].includes(v.type)&&typeof v.title==='string'&&typeof v.who==='string').slice(-12).map(v=>({type:v.type,who:text(v.who,'',34),title:text(v.title,'',58),style:text(v.style,'',34),day:int(v.day)}))
}
function remember211(t,n){
 const b=music49(),who=p.id,type=n===-1?'show':n===10?'radio':'song';
 const style=n===-1?t.d[1]:n===10?t.kind:fm49[t.art]?.[2]||'Music';
 b.last211=history211([...b.last211.filter(m=>m.who!==who),{title:t.title,style,who,type,day:G.day}]);
 const mini=$('track211');if(mini)mini.textContent=t.title
}
const recent211=()=>music49().last211.find(m=>m.who===p.id&&m.day<=G.day&&G.day-m.day<4);
function share211(d,k){
 if(k==='media')d.shared211=recent211();
 const v=d.shared211;
 if(k==='mediaSoft')return 'It’s fine. We can just sit with that for a bit.';
 if(k==='mediaWhy')return 'What makes that stick with you?';
 if(k==='mediaNext')return 'How about we put something on next time we hang out?';
 if(!v)return 'What have you been listening to?';
 return v.type==='show'?`I started watching ${v.title}. Want my spoiler-free pitch?`:v.type==='radio'?`I caught “${v.title}” on Open Lines. Ever thought of calling in?`:`I’ve had “${v.title}” stuck in my head. Is ${v.style.toLowerCase()} your thing?`
}
function discuss211(d,k,again){
 const {a,r,shared211:v}=d,soft=a.bio?.battery<28||a.bio?.stress>60||a.headspace?.overload>65;
 const done=[['Topics','topics'],['Take care','bye']],why=[['Why’s that?','life113:mediaWhy'],['Maybe next time','life113:mediaNext'],['Topics','topics']];
 const say=(line,answers=done,tone='talk',memory='',gain=1)=>({line,answers,gain,tone,memory,tagline:v?.style||'Catching up'});
 if(!v||again)return say('Wait, we just talked about this. Your turn to pick something new.',done,'laugh','',0);
 const memory='Talked about '+v.title,previous=r.recollections?.find(x=>x.title===memory),close=r.trust>=30,arty=a.f.likes.some(x=>['Art','Music','Movies'].includes(x)),open=a.f.personality[1]>5;
 if(k==='mediaSoft'){stress(-3,a);return say(d.phone?'Thanks for calling. It’s good to hear a familiar voice.':'Thanks. A little quiet is exactly what I needed.',done,'listen','Gave me time to decompress',2)}
 if(soft)return say(close?'Can we save that for a better day? Even my own thoughts feel loud right now.':'My head’s full today. Rain check?',[['Of course','life113:mediaSoft'],['Take care','bye']],'listen','',0);
 if(k==='mediaNext')return say(close?(v.type==='song'?'Deal. One track each. And nobody gets to skip the other person’s song.':'Sure. I’ll make the popcorn. You hide the remote so I can’t skip ahead.'):'Send me the name first. Let me try it on my own time.',done,close?'happy':'talk',close?'We traded recommendations':'');
 if(k==='mediaWhy'){
  const s=v.type==='show'?(close?'I grew up guessing the ending with my family. Even when we got it wrong, nobody wanted to leave the couch.':'You notice different things the second time. Who looks away before a question, for instance.'):
   v.type==='radio'?(open?'It’s strange. You hear a stranger tell one story and suddenly your whole bus ride feels shorter.':'You can hang up. The story stays on the air. I like choosing who gets to hear mine.'):
   arty?'There’s a little space before the hook comes back. Half of me is singing it in that gap.':`It’s where I heard the song that matters. Give me an old car stereo and a road out of ${district(outside().x,outside().z)}.`;
  return say(s,why.slice(1),close?'listen':'talk','Shared why '+v.style.toLowerCase()+' matters',2)
 }
 if(previous)return say(previous.day===G.day?'Still on that one? Okay, I admire your commitment.':'You mentioned that the other day. Did it hold up the second time?',why,'laugh','',0);
 const reply=v.type==='radio'?(open?'I’d call in about my neighbors’ band. They’d know it was me before I finished saying hello.':'Me? With my luck, I’d say “you too” when they asked my name.'):
 v.type==='show'?(/mystery|thriller|noir/i.test(v.style)?'Give me one clue. No names. I want to get it spectacularly wrong all by myself.':arty?'Tell me what the first shot looks like. Sometimes that’s enough to sell me on the whole thing.':'Only if you promise not to say “you’ll see” every time I ask a question.'):
 arty?'Give me the first few notes. I’m terrible with titles, but I can usually find the beat.':open?'Depends. Are we dancing, or am I supposed to sit still and look thoughtful?':'I’m usually a headphones-on, last-bus-home listener. Something quiet, if I get to choose.';
 return say(reply,why,open?'laugh':'talk',memory,2)
}
