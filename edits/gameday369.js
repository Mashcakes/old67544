const screen369=()=>ui.findLast(v=>v.id==='screen82'||v.arg?.device==='tv');
const pages369=[['today','Today','sun'],['tomorrow','Tomorrow','calendar'],['results','Results','trophy'],['team','My team','people']];
const crest369=`<svg aria-hidden="true" width="39" height="38" viewBox="0 0 44 44"><path fill="#7effc1" d="M6 4h32v21L22 41 6 25z"/><path fill="#103750" d="M9 8h26v15L22 36 9 23z"/><path fill="#7effc1" d="M21 10h9l-5 7h6L17 31l3-10h-6z"/></svg>`;
const teamNames369=()=>Object.fromEntries(leagueIds.map(k=>[k,leagueDefs[k].name]));
const event369=f=>G.diary227.events.find(a=>a.day===f.day&&a.place232===f.id&&a.minute===Math.round(f.hour*60)&&a.name===f.names.join(' vs '));
function reminder369(f){
 const old=event369(f);if(old)return show('entry227',{pc:!!workspace83(),id:old.id,day:f.day});
 show('entry227',{pc:!!workspace83(),day:f.day,edit:{name:f.names.join(' vs '),day:f.day,minute:Math.round(f.hour*60),span:Math.round(f.hours*60),lead:30,repeat:0,end:0,place232:f.id,memo:leagueDefs[f.id].name+' · '+L[f.id].n+' · GameDay'}})
}
function coachRoom369(o,id){
 const c=athlete141(),lock=!!(c.trial||c.offer||c.tour);
 if(!lock)c.id=id;else id=c.id;
 const d=entered141(c,id),h=next141(c),u=G.uni,school=enrolled()&&u.team===id,here=onLeagueSite(id),local=dayFixture(id),playing=gamePhase(local)==='live';
 const coach=mentor369(id),grade=readiness(),tired=p.bio.load>68||p.bio.sore>3||grade<45,trained=d.drill===G.day;
 const status=trained?'Session complete today':!here?'Visit '+L[id].n+' on foot to train.':playing?'Game in progress · return after '+usClock44(mod(local.end,24)):!serviceOpen(L[id])?hoursLabel(L[id]):matchCheck(id,'practice');
 const chips=lock?`<small>${leagueDefs[id].name} · Roster locked</small>`:sportFilter369(o,id,true);
 const practice=[false,true].map(def=>{
  const [name,tip]=drill369(id,def);
  return `<button class="drill369" ${action(()=>workout141(c,def?2:1))} ${status?'disabled':''}><span><b>${name}</b><small>${def?'Defense':'Attack'} · 45 min</small></span>${ic('play',16)}<small>${tip}</small></button>`
 }).join('');
 const tier=school?'Westgate · '+varsity369(id):c.tour?leagues141[c.tour.level]+' · '+role141(d):c.trial?'Prospect · Trial booked':c.offer?'Club offer':available141(d)?'Eligible for a trial':'Open scouting';
 const note=school?'Four wins in six games moves Westgate up a division. Fewer than two moves it down. Stay eligible in class.':c.tour?'Three points for a win. The top two play for the title. Check the team sheet before each appearance.':'Record two local games on different days or a Westgate varsity result to qualify for an evaluation.';
 const extra=tired?'Take a lighter day. Recovery reduces training load.':trained?'Rest and review film. Your next drill opens tomorrow.':'Our focus is '+drill369(id,!!d.role)[0].toLowerCase()+'. Pick a session on the field.';
 const open=()=>show('clubs141',{id}),agreement=records360().find(v=>v.kind==='athlete'&&v.owner===p.id&&live360(v));
 let b=chips+`<article class="block352"><small>${tier}</small><h3>${coach}</h3><p>${extra}</p><div class="stats352"><div><b>${Math.round(grade)}%</b><small>Ready</small></div><div><b>${d.form}</b><small>Form</small></div><div><b>${d.trust}</b><small>Trust</small></div></div>${status?`<p>${status}</p>`:''}${!here?btn352('Directions to training',()=>openMap(id),'primary352',false,'pin'):''}${session369(id)?`<p>${d.focus369===2?'Defense':'Attack'} boost · next competitive game through ${short227(d.drill+2)}</p>`:''}</article>`;
 b+=rows359((h?row359('calendar',h.title,'Report '+dayStamp(h.open),open):'')+row359('trophy','Sports career',c.tour?'Team sheet & standings':'Game film, trials & pro contracts',open)+(agreement?row359('file','Signed contract',agreement.party,()=>papers360('athlete',p.id)):'')+row359('book','Westgate Athletics',school?varsity369(id)+' varsity':'University teams & eligibility',()=>show('sports',{id}))+row359('people','Pick-up game',leagueDefs[id].name+' · '+L[id].n,()=>show('matchDesk',{id,mode:'pickup'})));
 b+=`<article class="block352"><h3>Training plan</h3><p>One session per day. Drills build trust and form, and sharpen your next game for up to two days.</p>${practice}${btn352('Recovery · 30 min',()=>restore369(c),'',trained||!here||playing||!serviceOpen(L[id])||!canTravel()||!!p.q.length||!!careOf(p),'heart')}<p>${note}</p>${btn352('Training log',()=>!workspace83()&&!appOn('Fitness')?launchDownload('Fitness'):show('fitness',{tab:'diary'}),'',false,'body')}</article>`;
 return b
}
function sportFilter369(o,id,required=false){
 const labels=required?teamNames369():{all:'All',...teamNames369()};
 return `<div class="sports369" aria-label="Sport">${Object.entries(labels).map(([key,label])=>`<button ${action(()=>{o.id=key;delete o.open;redraw()})} aria-pressed="${key===id}">${label}</button>`).join('')}</div>`
}
function schedule369(o,f,first,tv){
 const status=gamePhase(f),l=L[f.id],on=status==='live',done=status==='final',near=onLeagueSite(f.id),d=leagueDefs[f.id],expanded=o.open===f.id||!o.open&&first;
 const view=on?broadcastSlice(f):null,score=done?boxScore(f).score:view?.score,rights=rights172(f),local=regional172()?.id===f.id;
 const badge=on?'Live · '+view.timer:done?'Final':usClock44(f.hour);
 const lead=on?view.done?view.pitch?.label||view.play.text:view.cue:done?'Final · '+short227(f.day):days[mod(f.day-1,7)]+' · '+short227(f.day);
 const src=near?'Venue board':tv?rights||(on&&local?'Regional TV':'Palm Sports TV'):workspace83()?'Palm Sports Web':'GameDay';
 const group=f.names.map((name,i)=>`<span class="side369">${jerseyBadge(name,i)}<span>${esc(name)}</span>${score?`<b>${score[i]}</b>`:''}</span>`).join('');
 const blocked=!canTravel()||!!p.ride||!!p.q.length;
 let body='';
 if(expanded){
  const primary=on||done?btn352(done?'Watch replay':rights||'Watch live',()=>watchLeague(f,done),'primary352',blocked,'play'):btn352('Wait for start',()=>waitForTime(f.start-now(),{key:'fixture',from:f.start,l,label:d.name+' · '+f.names[0]}),'primary352',!canWaitHere(),'clock');
  const second=done?btn352('Stats',()=>show('finalScore',{f}),'',false,'file'):on&&now()>f.start+.001?btn352('From start',()=>watchLeague(f,false,true),'',blocked):!on&&!tv?btn352(event369(f)?'Edit reminder':'Add to calendar',()=>reminder369(f),'',false,'calendar'):'';
  body=`<div class="extra369"><small>${esc(lead)}${on?' · '+src:''}</small><div class="commands352">${primary}${second}</div><div class="venue369"><button ${action(()=>openMap(f.id))}>${ic('pin',15)}${esc(l.n)}</button>${near?`<button ${action(()=>show('matchDesk',{id:f.id,mode:'pickup'}))}>Play here</button>`:`<small>${usDistance44(dist(outside(),l))}</small>`}</div></div>`
 }
 return `<article class="fixture369${expanded?' open369':''}"><button type="button" aria-expanded="${expanded}" aria-label="${d.name} · ${esc(f.names.join(' vs '))}" ${action(()=>{o.open=expanded?'-':f.id;redraw(true)})}><span class="league369"><span>${d.name}</span><span class="${on?'on369':''}">${badge}</span></span>${group}</button>${body}</article>`
}
V.gameDay=o=>{
 const tv=screen369(),pc=!!workspace83(),onsite=!o.hand369&&!pc&&!tv&&leagueIds.some(onLeagueSite),native=pc||!tv&&!onsite,u=client305(o),why=native&&power305(u);if(why)return why;
 const page=valid(o.page,['today','tomorrow','results','team'],o.day===G.day+1?'tomorrow':o.day<G.day?'results':'today'),day=G.day+Number(page==='tomorrow');
 const id=validSport141(o.id),select=v=>{o.page=v;delete o.open;redraw()};
 const tabs=simpleTabs352(pages369,page,select,'GameDay');
 const group=leagueIds.map(k=>dayFixture(k,day)).sort((a,b)=>({live:0,soon:1,final:2}[gamePhase(a)]-{live:0,soon:1,final:2}[gamePhase(b)])||a.start-b.start);
 const label=tv?ota172()?'Regional TV':'Palm Sports TV':pc?'Palm Sports · Desktop':onsite?'Venue board':'Palm Sports';
 let b=`<header class="mast369">${crest369}<div><small>${label}</small><b>GameDay</b></div><span>${short227(day)}<small>${usClock44(G.h)}</small></span></header>`;
 if(pc&&link230(u)==='Offline')b+=`<article class="block352"><h3>No connection</h3><p>Reconnect this computer to reach Palm Sports.</p>${btn352('System',()=>show('system83',{pc:true}))}</article>`;
 else if(page==='team')b+=coachRoom369(o,id||G.uni?.team||G.athletes141?.[p.id]?.id||'court');
 else if(page==='results'){
  const list=G.league.games.filter(e=>e.owner===p.id).reverse(),recent=[...group.filter(f=>gamePhase(f)==='final'),...(G.day>1?leagueIds.map(k=>dayFixture(k,G.day-1)):[])];
  b+=`<article class="block352"><h3>My games</h3>${list.map(v=>line352(leagueDefs[v.id].name+' · '+short227(v.day),v.score.join(' – ')+' vs '+esc(v.opponent))).join('')||'<p>Play a local game to start your record.</p>'}${btn352('My team',()=>select('team'),'')}</article><h3>Recent broadcasts</h3>`+(recent.length?rows359(recent.map(f=>row359('trophy',f.names.join(' vs '),leagueDefs[f.id].name+' · '+short227(f.day),()=>show('finalScore',{f}),boxScore(f).score.join(' : '))).join('')):'<small>No final scores yet today.</small>')
 }else{
  b+=sportFilter369(o,id||'all')+group.filter(f=>!id||f.id===id).map((f,i)=>schedule369(o,f,!i,tv)).join('');
  if(!tv&&!pc&&p.f.age>=21)b+=rows359(row359('cards','Sportsbook','Optional · 21+ · game cash only',()=>launchDownload('Sportsbook')))
 }
 if(native)return frame352(o,'gameday369 prop353','GameDay',b,tabs);
 return panel('GameDay',label,`<section class="surface305 prop353 gameday369 cable369"><div class="page352">${b}</div></section>`,tabs,tv?'tv369':'narrow','trophy')
};