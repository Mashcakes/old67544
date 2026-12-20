// The same memory is available to the regular contact sheet and to a
// live conversation. It never creates a romance or lifts a contact limit.
function rememberVisit51(a,b,amount){
 if(!a?.headspace||!b?.headspace||a===b||!G.flags.emotions)return;
 for(const [x,y] of [[a,b],[b,a]]){
  const m=x.headspace,again=m.lastFriend===y.id&&now()-m.metAt<1.3;
  m.lastFriend=y.id;m.metAt=now();m.warm=amount>0;
  if(again&&amount>=0)continue;m.next=Math.min(m.next,now()+.2);
  m.poise=cl(m.poise+cl(amount*.25,-5,1.6),0,100);
  practice51(x,2,amount>0?.73:-.38);if(amount<-4)practice51(x,0,-.38)
 }
}
function ear51(a){
 const f=a.f;if(f.careVoice&&f.careVoice!=='auto')return f.careVoice;
 return f.independence>=7||a.bio?.battery<20?'space':tendency51(a,5)>6||tendency51(a,1)>7?'plan':'hear'
}
function trustPace51(a,r){
 if(!a?.headspace||!G.flags.emotions)return 1;
 const time=(now()-r.last),worn=a.headspace.overload>55;
 return cl(1+(tendency51(a,4)-5)*.024+(tendency51(a,2)-5)*.018-(worn?.2:0)-(time<1&&r.daily>33?.42:0),.42,1.25)
}
function rapport51(a,b,r){
 if(!a?.headspace||!b?.headspace)return 0;
 const z=a.headspace,calm=tendency51(b,0),ease=(a.f.flexibility??5)/10,shared=ear51(a)===ear51(b);
 const gap=abs(tendency51(a,5)-tendency51(b,5))+abs((a.f.independence??5)-(b.f.independence??5));
 const history=cl((r.memories||0)/6,0,1),heard=z.heardBy===b.id&&G.day-z.heard<=4,free=G.flags.emotions;
 return cl((shared?2:0)+(calm-5)*.41-gap*.39*(1-ease*.7)+history*4+(heard?4:0)-Math.min(8,(r.missed||0)*2.6)+(free?(z.poise-52)*.055-Math.max(0,z.overload-36)*.22:0),-18,11)
}
function connection51(a,r){
 if(!r.met||guarded(a)||a.noContact||r.muted)return '';
 const mutual=p.f.likes.find(t=>a.f.likes.includes(t)&&r.known?.includes(t));
 const line=r.giveSpace>now()?'They have asked for space.':isOnDuty(a)?'Working · catch up later.':needsSpace51(a)?'Taking time to recharge.':r.justFriends?'A friendship boundary is in place.':r.trust>=18?'Prefers: '+voices51[ear51(a)].toLowerCase()+'.':mutual?'You both enjoy '+mutual.toLowerCase()+'.':'Still getting to know each other.';
 const notes=[];if(mutual)notes.push(mutual);if(r.trust>=20&&a.f.chrono===p.f.chrono)notes.push('Similar schedules');if(r.missed)notes.push('Missed plans');if(r.memories)notes.push(r.memories+' shared moments');
 return `<div class="inner51"><div><small>What I know</small><p>${esc(line)}</p>${notes.length?`<small>${notes.map(esc).join(' · ')}</small>`:''}</div></div>`
}
function canHear51(a){
 if(!a||!knownActor(a)||unavailable(a)||!a.headspace||a.headspace.heard===G.day||a.noContact||guarded(a)||isOnDuty(a)||a.seated||a.ward||a.dead||a===p||!G.flags.emotions)return false;
 const r=relation(a.id);return !!(r.met&&r.trust>=10&&!r.muted&&!(r.giveSpace>now())&&r.tension<26)
}
function greeting51(a,r){
 if(!canHear51(a)||a.headspace.overload<49&&a.bio.battery>25)return '';
 return a.bio.battery<20?'I’ll keep this short. I’m running low on energy.':r.trust>=24?'I could use a familiar face today. How are you doing?':'It’s been a long day. Do you have a minute?'
}
const responses51=[['Listen','hear'],['Help plan','plan'],['Give space','space']];
function shareLine51(a){
 const mode=ear51(a),b=a.headspace,work=DEF[a.id]?.work??a.job?.id;
 const context=b.overload>59?'Everything’s been piling up lately.':a.bio.stress>43?'I’m having a hard time switching off.':work?'I’ve been thinking about my day at '+L[work].n+'.':'I have a lot on my mind.';
 return context+' '+(mode==='hear'?'I don’t need anyone to fix it.':mode==='plan'?'I can’t decide what to do first.':'I could use a bit of quiet.')
}
function offerEar51(d){
 return talkBeat(d,shareLine51(d.a),responses51.map(([label,k])=>[label,'care51:'+k]),'listen','Checking in')
}
function listen51(a,k){
 if(!canHear51(a))return 'Maybe another time.';
 const b=a.headspace,r=relation(a.id),met=ear51(a)===k;
 b.heard=G.day;if(met)b.heardBy=p.id;else b.heardBy='';
 const line=met?{hear:'Thanks for letting me talk. I feel a little lighter.',plan:'One small step first. That sounds doable.',space:'Thanks for understanding. Let’s catch up later.'}[k]:k==='space'?'Let’s pick it up another time.':'I appreciate it, but I’d rather have a little time to think.';
 if(met){b.overload=Math.max(0,b.overload-12);stress(-9,a);changeRel(a,5);r.respect=cl((r.respect||20)+2,0,100);moodlet('calm',shortName(p)+' made time for me.',5,33,a,true);recallMoment(a,'A thoughtful check-in');moodlet('happy','I’m glad I made time for '+shortName(a)+'.',4,30)}
 if(k==='space'||!met){r.nextHello=now()+4;r.asked=Math.max(r.asked||0,now()+3)}
 practice51(p,4,met?1:.4);practice51(p,0,.56);practice51(a,3,.6);saveTimer=38;return line
}
function listenLink51(a){return canHear51(a)?choice('Check in','Ask what would help today',()=>show('listen51',{id:a.id})):''}
V.listen51=o=>{
 const a=G.people[o.id];if(!a)return V.contacts({});const open=!o.answer&&canHear51(a);
 return panel('Checking in',esc(a.f.name),`<div class="speech">${esc(o.answer||(open?shareLine51(a):'Maybe another time.'))}</div><div class="stack">${open?responses51.map(([label,k])=>btn(label,()=>{o.answer=listen51(a,k);socialCost(.12,a);redraw()},'fill')).join(''):''}</div>`,btn('Back',back,'fill'),'narrow','chat')
};
function peerOpen51(a,b){
 const r=G.rels[[a.id,b.id].sort().join(':')];
 return !a.noContact&&!b.noContact&&!b.dead&&!r?.muted&&!(r?.giveSpace>now())&&!needsSpace51(a)&&!needsSpace51(b)
}
function peerPull51(a,b){
 const r=G.rels[[a.id,b.id].sort().join(':')];
 return (r?.trust||0)-.6*(r?.tension||0)+9*a.f.likes.filter(x=>b.f.likes.includes(x)).length+(a.headspace?.lastFriend===b.id?(a.headspace.warm?5:-8):0)+tendency51(b,4)
}
// Off-duty decisions last through a particular window. A scheduled meet,
// class, shift, campus night or household member always keeps precedence.
function offClock51(a,d){
 const b=a.headspace;if(!b||!G.flags.lifeSimSchedules||!G.flags.autonomy||d.guard||d.student||d.id==='sam'||d.id==='vance'||G.h<d.end+.25||G.h>=Math.min(22.25,d.end+2.65))return '';
 if(b.planDay!==G.day){
  b.planDay=G.day;b.stop=b.reason='';b.progress=0;b.completed=false;
  const preference=a.f.likes[mod(G.day+d.i,Math.max(a.f.likes.length,1))];
  const place=(id,line)=>{if(L[id]&&!L[id].campus&&(id===d.home||!L[id].hours||serviceOpen(L[id]))){b.stop=id;b.reason=line}};
  if(needsSpace51(a)||a.need.energy<38||a.bio.ill>2)place(d.home,'Resting after work');
  else if(mod(d.i+G.day,3)!==0&&!(G.event?.id&&d.i%6===G.day%6)){
   if(a.need.food<49&&a.purse>=9)place('cafe','Taking a meal break');
   else if(tendency51(a,2)<3&&a.bio.battery<48)place(d.home,'Taking a quiet evening');
   else if(G.weather==='Rain'||preference==='Books'||tendency51(a,1)>7)place('library','Looking for something to read');
   else if(G.flags.socialEvents&&a.need.social<60)place(d.hang,'Catching up after work');
   else if(a.need.fun<71||a.f.novelty>=6)place(({Art:'studio',Sports:'gym',Music:'airwave',Dance:'liveHall',Cooking:'cafe',Games:'arcade'})[preference]||d.hang,'Making time for a hobby')
  }
 }
 const l=L[b.stop];return l&&(l.id===d.home||!l.hours||serviceOpen(l))?l.id:''
}
function livePlan51(a,h){
 const b=a.headspace;if(!b||!G.flags.autonomy||!G.flags.lifeSimSchedules||!b.stop||b.planDay!==G.day||a.where!==b.stop||b.completed||speakingWith(a))return;
 b.progress+=h;if(b.progress<.45)return;b.completed=true;
 if(b.stop===DEF[a.id]?.home){changeNeed({energy:12,comfort:11},a);stress(-7,a);practice51(a,0,.5)}
 else if(b.stop==='cafe'&&a.purse>=9){a.purse-=9;changeNeed({food:30,water:22},a)}
 else{changeNeed({fun:18},a);practice51(a,1,.31);const k=({library:'logic',gym:'body',studio:'art',airwave:'art'})[a.where];if(k)a.skills[k]=Math.min(10,a.skills[k]+.08)}
 b.next=Math.min(b.next,now()+.25)
}
