// A suggestion and an incoming invitation use the same places, hours and plan records.
Object.assign(outings,{
 museo:['Gallery visit',12,.75],moon:['Film screening',15,1.5],airwave:['Live session',0,.5],glasshouse:['Garden walk',0,.75],sol:['Dancing',12,1],terrace:['Picnic',7,1],ridge:['Botanical walk',0,1],beach:['Walk by the water',0,.75]
});
const outingInterests={museo:'Art',moon:'Games',airwave:'Music',glasshouse:'Nature',sol:'Music',terrace:'Cooking',ridge:'Nature',beach:'Travel',park:'Nature',pier:'Travel',cafe:'Books',arcade:'Games',court:'Sports',stacks:'Books',diner:'Cooking',cantina:'Cooking',vista:'Books'};
const sharedOuting=(key,a)=>p.f.likes.includes(outingInterests[key])&&a.f.likes.includes(outingInterests[key]);
function suitableStop(id,start,a){
 const l=L[id],out=outings[id];if(!out||!l||!publicStop(l))return false;
 const h=mod(start,24),end=h+out[2],today=forDay(start)===G.day;
 if(h<8||end>22.5||!openSlot(a,start,out[2])||!serviceOpen(l,h)||!serviceOpen(l,end-.005))return false;
 if(['beach','park','ridge','court','glasshouse'].includes(id)&&end>19.5||id==='pier'&&(h<16||end>21.5)||id==='terrace'&&(h<12||end>21))return false;
 if(id==='court'&&(needsCrutches(p)||needsCrutches(a)))return false;
 return !(today&&G.weather==='Rain'&&['beach','court','park','pier','terrace','ridge'].includes(id))
}
function canSuggest(a){
 if(!a||!knownActor(a)||unavailable(a)||guarded(a)||G.house.includes(a.id)||G.plans.some(m=>m.id===a.id&&planActive(m)))return false;
 const r=relation(a.id);return r.met&&r.trust>=14&&!(r.asked>now())&&!(r.giveSpace>now())&&r.tension<=28&&!p.ward&&!inFacility()
}
function inviteReason(a){
 const r=relation(a.id),until=Math.max(r.asked||0,r.giveSpace||0);
 let why=until>now()?'Give them time until '+dayStamp(until):r.tension>28?'Resolve the tension first.':r.trust<14?'Get to 14 trust to plan a meetup.':'';
 return why?`<small class="plan-reason">${esc(why)}</small>`:''
}
function dateReady(a){let r=relation(a.id);return interested(a,r,true)&&(couple(r)||r.trust>=22&&chemistry(a,r)>=35&&(r.love>=6||r.attraction>=5||r.trust>=35))}
function planShortcut(a,romance){
 const plan=myPlans().find(m=>m.id===a.id);
 if(plan)return choice('View plans',esc(L[plan.place].n)+' · '+dayStamp(plan.start),()=>show('plans'));
 if(!canSuggest(a)||romance&&!dateReady(a))return '';
 return choice(romance?'Plan a date':'Suggest a meetup','Choose a place and time',()=>arrangeMeet(a,romance))
}
function availableTimes(a,place,day){
 let list=[];for(let h=8;h<=20.5;h+=.5){let start=24*(day-1)+h;
  if(start<now()+.49||!canAccept({owner:p.id,id:a.id,start})||!suitableStop(place,start,a))continue;
  list.push(start)
 }return list
}
function proposePlan(a,o){
 const r=relation(a.id),place=o.place,start=o.start,romantic=o.romantic;
 if(!canSuggest(a)||!availableTimes(a,place,forDay(start)).includes(start)||romantic&&!dateReady(a)){toast('Their availability changed. Please check again.');back();return}
 const choice=outings[place],common=sharedOuting(place,a),name=shortName(a);
 let decline=choice[1]>a.purse?'Money’s a bit tight right now. Could we do something free instead?':a.bio.ill>4||a.bio.stress>80?'I need some time to rest. Can we try again another day?':'';
 const interest=.58+r.trust*.008-r.tension*.014+(common?.16:0)+(a.f.likes.includes(outingInterests[place])?.1:0)+(couple(r)?.26:0);
 if(!decline&&Math.random()>interest)decline=romantic?'I don’t think I’m ready for a date yet. Let’s take it slow.':'I can’t make plans just now. Thanks for asking.';
 if(decline){if(choice[1]>a.purse){o.note=decline;redraw();return}r.asked=now()+8;r.nextHello=now()+4;if(romantic)r.giveSpace=now()+12;msg(a.f.name,decline);back();toast(name+': '+decline);return}
 const line=(common?'I love that idea. ':'')+'See you at '+L[place].n+' · '+dayStamp(start)+'.';
 addOffer({owner:p.id,id:a.id,place,start,romantic,line,state:'going'},true);forgetHello();replace('plans');toast(name+' accepted · '+clock(start),'var(--green)');saveTimer=37
}
V.makePlan=o=>{
 const a=G.people[o.id];if(!canSuggest(a))return V.plans({});
 const who=shortName(a),romance=dateReady(a);if(!romance)o.romantic=false;
 const kinds=tabs({friends:'Hang out',...(romance?{date:'Date'}:{})},o.romantic?'date':'friends',v=>{o.romantic=v==='date';redraw()});
 const available=Object.keys(outings).filter(id=>publicStop(L[id])&&[0,1,2].some(i=>availableTimes(a,id,G.day+i).length));
 const rate=k=>Number(sharedOuting(k,a))*8+Number(a.f.likes.includes(outingInterests[k]))*3+Number(!outings[k][1]);
 available.sort((x,y)=>rate(y)-rate(x));
 if(!available.length)return panel('Suggest a meetup',esc(a.f.name),'<p>No free time in the next three days. Try again tomorrow.</p>',btn('Back',back),'narrow','calendar');
 if(!available.includes(o.place))o.place=available[0];
 const l=L[o.place],[act,cost,dur]=outings[o.place];
 const byDay=[0,1,2].map(n=>({day:G.day+n,times:availableTimes(a,o.place,G.day+n)}));
 const selected=byDay.find(v=>v.day===o.day&&v.times.length)||byDay.find(v=>v.times.length);o.day=selected.day;
 if(!selected.times.includes(o.start))o.start=selected.times[0];
 const choose=select('Where',o.place,Object.fromEntries(available.map(k=>[k,L[k].n+' · '+outings[k][0]])),v=>{o.place=v;delete o.note;redraw()});
 const dates=byDay.map(x=>btn(whenDay(x.day),()=>{o.day=x.day;redraw()},'small grow '+(o.day===x.day?'selected':''),!x.times.length)).join('');
 const time=select('Start time',o.start,Object.fromEntries(selected.times.map(v=>[v,clock(v)+' – '+clock(v+dur)])),v=>{o.start=+v;redraw(true)});
 const details=[spanLabel(dur),cost?money(cost)+' each':'Free',sharedOuting(o.place,a)?'Shared interest · '+outingInterests[o.place]:''].filter(Boolean).join(' · ');
 return panel('Suggest a meetup',esc(a.f.name)+' · '+money(G.cash),`<div class="between make-header">${portrait(a)}<div class="grow"><b>${esc(who)}</b><small>${esc(socialStatus(a,relation(a.id)))}</small></div>${kinds}</div>${choose}<div class="outing-ticket"><span>${ic(travelIcon(l),22)}</span><div><strong>${esc(act)}</strong><small>${esc(district(l.x,l.z))} · ${details}</small></div>${btn('Map',()=>openMap(l.id),'small',false,'map')}</div><div class="label">When</div><div class="flex meet-days">${dates}</div>${time}<p class="plan-explain">${esc(o.note||'Times fit their usual schedule and the venue’s hours. You’ll each pay at the meetup.')}</p>${meetingHint(o)?`<div class="note">${meetingHint(o).slice(3)}</div>`:''}`,btn('Back',back)+btn(o.romantic?'Ask out · '+clock(o.start):'Send invite · '+clock(o.start),()=>proposePlan(a,o),'primary',false,'chat'),'narrow','calendar')
};
function meetingHint(m){
 const h=mod(m.start,24),day=forDay(m.start),end=h+outings[m.place][2],work=p.job&&careers[p.job.id];
 if(work&&p.job.last!==day&&schoolDay(day)&&h<work[3]&&end>work[2])return ' · Overlaps your work window';
 if(enrolled()&&schoolDay(day)&&classTimes.some((v,i)=>G.uni.attended[i]!==day&&h<v[3]&&end>v[2]))return ' · Overlaps a class';
 if(G.weather==='Rain'&&day===G.day&&!L[m.place].entry)return ' · Rain expected outdoors';
 if(outings[m.place][1]>G.cash)return ' · Not enough cash right now';
 return ''
}
function sendAfterNote(m,a,date,late,shared){
 if(!knownActor(a)||unavailable(a)||!G.flags.socialEvents||p.f.pace==='quiet')return;
 const place=L[m.place].n;
 m.follow=late?'I’m glad we still caught up. Could you let me know earlier next time if you’re running late?':shared?'I love that we’re both into '+outingInterests[m.place].toLowerCase()+'. '+place+' was a good choice.':date?'I had a lovely time with you at '+place+'. How did you feel about it?':a.bio.battery<35?'Thanks for meeting up. I’m heading home for a quiet night.':'Thanks for making time for me at '+place+'. That was just what I needed.';
 msg(a.f.name,m.follow);hudTimer=0
}
const openReplies=()=>G.plans.filter(m=>m.owner===p.id&&m.state==='done'&&m.follow&&!m.reply&&now()-m.start<=28&&!unavailable(G.people[m.id])&&!relation(m.id).muted);
function afterReply(m,kind){
 if(!openReplies().includes(m))return;const a=G.people[m.id],r=relation(a.id);
 m.reply=kind;
 if(kind==='friends'){r.justFriends=true;r.love=r.attraction=0;cancelDates(a);msg(a.f.name,'Of course. Thanks for being honest with me.')}
 else if(kind==='space'){r.nextHello=r.giveSpace=r.asked=now()+24;msg(a.f.name,'Got it. Take your time.');stress(-4)}
 else{r.tension=cl(r.tension-4,0,100);changeRel(a,3,m.romantic&&!r.justFriends&&compatible(p,a)?3:0);changeNeed({social:8});moodlet('happy','Kept in touch with '+a.f.name+'.',3,36);msg(a.f.name,'Glad we did that. See you soon!')}
 saveTimer=37;redraw(true);toast('Reply sent to '+shortName(a),'var(--green)')
}
function recentReplies(){return openReplies().reverse().map(m=>{const a=G.people[m.id];return `<div class="box after-note"><div class="flex">${portrait(a)}<b>${esc(a.f.name)}</b>${tag('After your '+(m.romantic?'date':'meetup'),'good')}</div><p>“${esc(m.follow)}”</p><div class="flex">${btn('I had fun too',()=>afterReply(m,'warm'),'small good')}${btn('I need some space',()=>afterReply(m,'space'),'small')}${m.romantic&&!couple(relation(m.id))&&!relation(m.id).justFriends?btn('Friends only',()=>afterReply(m,'friends'),'small'):''}</div></div>`}).join('')}
function recentTrouble(a){
 if(!knownActor(a)||!a.incident||now()-a.incidentAt>24||G.cool['support_'+a.id]===a.incident)return;
 return G.local.log.find(e=>e.id===a.incident&&!e.returned)
}
function troubleLine(a){
 const kind=recentTrouble(a)?.kind||'';
 if(/harassment|threats|stalking/i.test(kind))return 'Someone wouldn’t leave me alone. I’d feel better with a little company.';
 if(/attack|assault/i.test(kind))return 'I got hurt earlier. I’m not ready to go into it, but could we talk for a minute?';
 return 'I’m still rattled after that theft. Can we talk for a minute?'
}
function supportContact(a){
 const event=recentTrouble(a);if(!event||unavailable(a)||isOnDuty(a))return '';
 const r=relation(a.id);if(!r.met||r.giveSpace>now()||r.trust<10||!nearby(a,7)&&!event.witnessed)return '';
 const name=shortName(a),together=nearby(a,7);
 return choice('Check on '+esc(name),together?'Stay with them for 10 minutes':'Send a supportive message',()=>{
  if(!recentTrouble(a))return;
  G.cool['support_'+a.id]=event.id;changeRel(a,3);stress(together?-12:-7,a);changeNeed({social:8,comfort:6},a);
  moodlet('calm',p.f.name+' checked on me after a difficult day.',6,62,a,true);
  const answer=together?'Thanks for sitting with me. I needed that.':'Thank you for checking in. I’m taking it easy for now.';
  if(together){a.visit=Math.max(a.visit||0,now()+.25);advance(1/6);if(G.over)return}
  if(current()?.id==='talk'){current().arg.line=answer;current().arg.feedback='Offered support'}
  else if(current()?.id==='hello'){current().arg.line=answer;current().arg.kind='hello'}
  else msg(a.f.name,answer);
  logMemory('Checked in on '+a.f.name+'.','calm');saveTimer=37;redraw(true);toast(name+': '+answer,'var(--green)')
 })
}
function bystanderChoice(s,r){
 if(s.driverCar)return '';
 const a=r.friend||(p.lot?guests:walkers).find(b=>b!==s.actor&&!unavailable(b)&&b.role==='Staff'&&aware(b,p,p.lot,8))||people().find(b=>b!==s.actor&&b!==p&&!unavailable(b)&&!isSceneActor(b)&&aware(b,p,p.lot,6)&&relation(b.id).tension<20);
 if(!a)return '';
 return choice('Ask '+esc(shortName(a))+' to stay','Leave together · get support',()=>{
  if(!deciding()||scene!==s||unavailable(a))return;
  respondTarget('leave');a.a=angle(a,p);a.pause=worldTime+3.5;
  if(!callerBusy(a)){a.shout='I’m here with you.';a.react='talk';a.reactUntil=worldTime+3.3}
  stress(-7);changeNeed({social:9,comfort:9});moodlet('calm',shortName(a)+' stayed with me after a difficult moment.',5,64,p,true);
  if(knownActor(a)){changeRel(a,3);logMemory('Stayed with '+p.f.name+' after an incident.','calm',a);msg(a.f.name,'I’m here. Do you want to sit somewhere quiet for a bit?')}
  const dest=localPoint({...a,a:angle(s.actor,a)},.9,.3);if(canStand(dest,.33,p.lot)&&footSegment(p,dest,p.lot))walkTarget=dest;
  toast('You’re not alone. You can still give a statement.');saveTimer=38
 })
}
