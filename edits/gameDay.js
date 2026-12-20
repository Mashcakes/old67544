function venueLeague(id){const f=dayFixture(id),d=leagueDefs[id],status=gamePhase(f);return `<div class="arena-menu">${tile('trophy','GameDay · '+d.name,(status==='live'?'Live now':status==='soon'?clock(f.hour):'Final')+' · '+f.names.join(' vs '),()=>show('gameDay',{id}),tag(status==='live'?'Watch':'Fixtures',status==='live'?'good':''))}${tile('body','Play a full game','On the field or simulate · '+spanLabel(d.hours),()=>show('matchDesk',{id,mode:'pickup'}))}</div>`}
function sportsBookLink(){return tile('trophy','Sportsbook','Game cash · 21+ · optional picks',()=>launchDownload('Sportsbook'))}
function jerseyBadge(n,i){return `<span class="team-logo side-${i}">${esc(n.replace(/[^A-Za-z]+/g,'').slice(0,2).toUpperCase())}</span>`}
function sideLine(f,idx){return `<div class="league-team">${jerseyBadge(f.names[idx],idx)}<b>${esc(f.names[idx])}</b></div>`}
function leagueHeader(f,force){
 const d=leagueDefs[f.id],status=force||gamePhase(f),on=status==='live',done=status==='final',s=done?boxScore(f).score:on?broadcastSlice(f).score:null;
 return `<div class="league-top"><span>${ic('trophy',14)} ${d.name}</span><span class="${on?'airing':''}">${on?'● LIVE · '+broadcastSlice(f).timer:done?'Final':status==='play'?'Home game':clock(f.hour)+' – '+clock(mod(f.end,24))}</span></div><div class="league-pair">${sideLine(f,0)}<strong>${s?s[0]+' : '+s[1]:'vs'}</strong>${sideLine(f,1)}</div>`
}
function gameCard(f){
 const status=gamePhase(f),l=L[f.id],watch=status==='live',done=status==='final',near=onLeagueSite(f.id);
 const watchLink=done||watch?btn(done?'Watch replay':'Watch live',()=>watchLeague(f,done),'primary grow',!canTravel()||p.ride||!!p.q.length,'camera'):btn('Wait for start',()=>waitForTime(f.start-now(),{key:'fixture',from:f.start,l,label:leagueDefs[f.id].name+' · '+f.names[0]}),'grow',!canWaitHere(),'clock');
 return `<article class="league-card" style="--sport:${leagueDefs[f.id].color}">${leagueHeader(f)}<div class="league-location">${ic('pin',13)}${l.n}${near?' · On site':''}</div><div class="flex">${watchLink}${near?btn('Play here',()=>show('matchDesk',{id:f.id,mode:'pickup'}),'grow'):btn('Venue',()=>openMap(l.id),'grow',false,'pin')}${done?btn('Stats',()=>show('finalScore',{f})):''}</div></article>`
}
function leagueTitle(book=false){return `<div class="sports-title ${book?'sportsbook':''}"><div><small>PALMERA CITY / ${book?'21+':'SPORTS NETWORK'}</small><b>${book?'SPORTSBOOK':'GAMEDAY'}</b></div><svg viewBox="0 0 125 82" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.6" transform="rotate(-27 72 41)"><circle cx="72" cy="41" r="38"/><ellipse cx="72" cy="41" rx="15" ry="38"/><path d="M34 41h76M72 3v76M42 19q30 17 60 0M42 63q30-17 60 0"/></g></svg></div>`}
V.gameDay=o=>{
 const page=valid(o.page,['today','tomorrow','results'],o.day===G.day+1?'tomorrow':o.day<G.day?'results':'today'),day=G.day+(page==='tomorrow'?1:0),on=!!own(leagueDefs,o.id);
 const group=leagueIds.map(k=>dayFixture(k,day)).sort((a,b)=>(a.id===o.id?-1:b.id===o.id?1:0)||({live:0,soon:1,final:2}[gamePhase(a)]-{live:0,soon:1,final:2}[gamePhase(b)])||a.start-b.start);
 let b=leagueTitle()+tabs({today:'Today',tomorrow:'Tomorrow',results:'Results'},page,k=>{o.page=k;redraw()});
 if(page==='results'){
  b+='<h3>My games</h3>'+G.league.games.filter(m=>m.owner===p.id).reverse().map(m=>timeFact(leagueDefs[m.id].name+' · D'+m.day,m.score.join(' – ')+' vs '+esc(m.opponent))).join('');
  if(!G.league.games.some(m=>m.owner===p.id))b+='<p>Play at a local venue to start your record.</p>';
  const recent=[...group.filter(f=>gamePhase(f)==='final'),...(G.day>1?leagueIds.map(id=>dayFixture(id,G.day-1)):[])];
  b+='<h3>Recent broadcasts</h3>'+recent.map(f=>tile('trophy',f.names.join(' vs '),leagueDefs[f.id].name+' · Day '+f.day,()=>show('finalScore',{f}),tag(boxScore(f).score.join(' : ')))).join('');if(!recent.length)b+='<p>No finals yet today.</p>'
 }else{
  const filter=on?o.id:'all';b+=select('Sport',filter,{all:'All sports',...Object.fromEntries(leagueIds.map(id=>[id,leagueDefs[id].name]))},v=>{o.id=v;redraw()});
  b+=group.filter(f=>filter==='all'||f.id===filter).map(gameCard).join('');
  if(on&&!onLeagueSite(o.id))b+=tile('pin','Play at '+L[o.id].n,'Find the venue for pick-up games',()=>openMap(o.id))
 }
 if(p.f.age>=21)b+=sportsBookLink();return panel('GameDay',days[(day-1)%7]+' · Day '+day+' · '+clock(G.h),b,btn('Back',back)+btn('Athletics',()=>show('sports'),'grow',false,'trophy'),'phone','trophy')
};
V.matchDesk=o=>{
 const {id,mode}=o,d=leagueDefs[id],why=matchCheck(id,mode),f=createPersonalGame(id,mode),lesson=mode==='practice';
 const body=`<div class="league-card" style="--sport:${d.color}">${leagueHeader(f,'play')}<div class="league-location">${ic('pin',14)} ${L[id].n} · ${spanLabel(f.hours)}</div></div><div class="stats">${stat('Readiness',Math.round(readiness())+'%')}${stat('Hydration',Math.round(p.need.water)+'%')}${stat('Exertion',Math.round(p.bio.load)+'%')}</div><h3>${lesson?'Practice scrimmage':mode==='varsity'?'Varsity league':'Pick-up game'}</h3><p>${d.periods} ${id==='diamonds'?'innings':id==='pitch'?'halves':id==='icePark'?'periods':'quarters'} · ${d.count} per side. ${id==='diamonds'?'Call the approach for each half inning. Every at-bat is simulated until three outs.':'Use the movement controls to find open space around your formation. Choose your play before the ball arrives.'} Your team takes over if you don’t respond.</p><div class="note">${touchMode()?'Drag the stick to move. Tap a play to call it.':keyHint('w')+' '+keyHint('a')+' '+keyHint('s')+' '+keyHint('d')+' to move · '+keyHint('e')+' / '+keyHint('r')+' to call a play.'} Switch cameras or simulate the rest at any time.</div>${why?'<p class="gold">'+esc(why)+'</p>':''}`;
 return panel(d.name,clock(G.h)+' · '+L[id].n,body,btn('Back',back)+(why&&!onLeagueSite(id)?btn('Get directions',()=>openMap(id),'primary grow'):btn('Simulate',()=>startPersonal(id,mode,true),'',!!why)+btn('Play game',()=>startPersonal(id,mode),'grow primary',!!why,'trophy')),'narrow','trophy')
};
V.finalScore=o=>{
 const f=o.f,b=boxScore(f),d=leagueDefs[f.id],pub=f.mode==='public',won=b.score[0]>b.score[1],tie=b.score[0]===b.score[1];
 const rows=[0,1].map(i=>`<tr><th>${esc(f.names[i].slice(0,3).toUpperCase())}</th>${b.splits.map(v=>`<td>${v[i]}</td>`).join('')}<th>${b.score[i]}</th></tr>`).join('');
 let body=`<article class="league-card" style="--sport:${d.color}">${leagueHeader(f,'final')}<div class="league-location">${tie?'Draw':f.names[won?0:1]+' win'} · Day ${f.day} · ${L[f.id].n}</div></article><h3>Box score</h3><table class="boxscores"><thead><tr><th>Club</th>${b.splits.map((_,i)=>`<th>${i+1}</th>`).join('')}<th>F</th></tr></thead><tbody>${rows}</tbody></table>${timeFact(f.id==='diamonds'?'Hits':f.id==='flagField'?'Yards':'Attempts',b.shots.join(' / '))}`;
 if(pub&&ticketFor(f)?.done)body+=timeFact('Ticket return',money(ticketFor(f).payout));
 body+=`<details class="moments"><summary>Play by play · ${b.plays.length} possessions</summary>${b.plays.map(v=>`<div><b>${v.period} · ${f.names[v.side]}</b><small>${v.text} · ${v.after.join(' – ')}</small></div>`).join('')}</details>`;
 return panel('Final score',d.name+' · '+clock(G.h),body,btn('Close',closeAll)+(pub?btn('Replay',()=>watchLeague(f,true),'grow'):btn('GameDay',()=>show('gameDay',{id:f.id}),'grow')),'narrow','trophy')
};
function allowedBet(f){
 if(!appOn('Sportsbook'))return 'Install Sportsbook on this phone.';
 if(p.f.age<21)return 'Sportsbook requires a character age 21 or older.';
 if(G.cool.excludedUntil>G.day)return 'Gaming break until day '+G.cool.excludedUntil+'.';
 if(f.mode!=='public'||f.day>G.day+1||gamePhase(f)!=='soon')return 'Picks close before play starts.';
 if(ticketFor(f))return 'Pick already placed.';
 if(G.league.tickets.filter(t=>t.placed===G.day).length>=3)return 'Three picks today. No more picks available.';
 if(remainingStake()<5)return 'Daily limit reached.';
 if(G.cash<5)return 'Not enough game cash.';return ''
}
function remainingStake(){return Math.max(0,G.league.limit-G.league.tickets.filter(t=>t.placed===G.day).reduce((a,b)=>a+b.stake,0))}
function placeWager(f,pick,stake){
 if(allowedBet(f)||![5,10,20].includes(stake)||stake>remainingStake()||G.cash<stake||![0,1].includes(pick))return;
 confirmBox('Place pick?',f.names[pick]+' to win · '+dayStamp(f.start)+'. Risk '+money(stake)+' in game cash. A win returns '+money(stake*2)+' including your stake. A loss returns nothing. Draws refund the stake.',()=>{
  if(!allowedBet(f)&&stake<=remainingStake()&&spend(stake,'Sportsbook · '+f.names[pick])){
   G.league.tickets.push({day:f.day,owner:p.id,id:f.id,pick,stake,placed:G.day,done:false,payout:0});G.league.tickets=G.league.tickets.slice(-24);saveTimer=39;msg('Sportsbook',f.names[pick]+' · '+dayStamp(f.start)+' on GameDay. Pick added to Calendar.')
  }back();replace('sportsbook',{tab:'tickets'})
 },'Confirm pick')
}
V.wager=o=>{
 const f=dayFixture(o.id,o.day),pick=o.pick||0,stake=o.stake||5,reason=allowedBet(f);
 let body=`<div class="league-card" style="--sport:${leagueDefs[f.id].color}">${leagueHeader(f)}</div><h3>Pick a winner</h3><div class="flex">${f.names.map((n,i)=>btn(esc(n),()=>{o.pick=i;redraw()},'grow '+(pick===i?'selected':''))).join('')}</div><h3>Stake</h3><div class="flex">${[5,10,20].map(n=>btn(money(n),()=>{o.stake=n;redraw()},'grow '+(stake===n?'selected':''),n>G.cash||n>remainingStake())).join('')}</div><p>${reason||'Even money · draws refunded. This pick cannot be changed. Game cash has no real value.'}</p>${timeFact('Possible loss',money(stake))}${timeFact('Return including stake',money(stake*2))}`;
 return panel('Pick slip',dayStamp(f.start)+' · '+money(G.cash),body,btn('Back',back)+btn('Review pick',()=>placeWager(f,pick,stake),'primary grow',!!reason||stake>remainingStake()||stake>G.cash),'phone','cards')
};
V.sportsbook=o=>{
 if(!appOn('Sportsbook'))return V.phone({store:true,want:'Sportsbook'});
 const tab=o.tab||'fixtures',state=G.league,blocked=p.f.age<21,breakOn=G.cool.excludedUntil>G.day;
 let b=leagueTitle(true)+`<p>Optional · fictional city league only. No real money, deposits or withdrawals.</p>`;
 if(blocked)b+='<div class="note">Restricted to characters age 21 and older.</div>';
 else{
  b+=tabs({fixtures:'Fixtures',tickets:'Tickets',limit:'Limits'},tab,k=>{o.tab=k;redraw()});
  if(tab==='tickets'){
   const list=state.tickets.filter(t=>t.owner===p.id).reverse();b+=`<div class="stack">${list.map(t=>{const f=dayFixture(t.id,t.day);return tile('trophy',f.names[t.pick],dayStamp(f.start)+' · '+money(t.stake)+' pick',()=>show('gameDay',{id:t.id,day:t.day}),tag(!t.done?'Pending':t.payout?'Return '+money(t.payout):'Lost'))}).join('')||'<p>No picks yet.</p>'}</div>`
  }else if(tab==='limit'){
   b+=`<h3>Daily limit</h3><p>${money(remainingStake())} left today. Up to three picks daily across the household. After lowering a limit, wait until tomorrow to raise it.</p><div class="flex">${[5,10,20,30].map(cost=>btn(money(cost),()=>{if(cost<state.limit)state.limitDay=G.day;state.limit=cost;redraw()},'grow '+(state.limit===cost?'selected':''),cost>state.limit&&state.limitDay===G.day)).join('')}</div><h3>Take a break</h3><p>Blocks new picks and the Lucky Mesa tables. Existing tickets settle normally.</p>`+btn(breakOn?'On break until day '+G.cool.excludedUntil:'Take a 7-day break',()=>{G.cool.excludedUntil=G.day+7;saveTimer=38;redraw()},'fill',breakOn)
  }else if(breakOn)b+='<p>On break until day '+G.cool.excludedUntil+'.</p>';
  else{
   b+=`<div class="between"><b>${money(remainingStake())} left today</b>${btn(o.next?'Today':'Tomorrow',()=>{o.next=!o.next;redraw()},'small')}</div>`;
   const day=G.day+Number(!!o.next),list=leagueIds.map(id=>dayFixture(id,day)).sort((a,c)=>a.start-c.start).filter(f=>gamePhase(f)==='soon');
   b+=`<h3>${days[(day-1)%7]} · Day ${day}</h3>`+ (list.map(f=>`<article class="league-card" style="--sport:${leagueDefs[f.id].color}">${leagueHeader(f)}${btn(allowedBet(f)||'Make a pick',()=>show('wager',{id:f.id,day}),'fill',!!allowedBet(f))}</article>`).join('')||'<p>No more pregame picks today. See tomorrow’s fixtures.</p>')
  }
 }
 return panel('Sportsbook',money(G.cash)+' · Day '+G.day,b,btn('Back',back)+btn('GameDay',()=>launchDownload('GameDay'),'grow',false,'trophy'),'phone','cards')
};
function matchHUD(){
 const m=liveMatch(),el=$('match-hud');$('hud').classList.toggle('match-active',!!m);
 if(!m){el.hidden=true;el.last='';return}
 const s=m.slice;if(!s)return;el.hidden=false;
 const {f,d,play:v,timer,u,score}=s,tactics=d.options[v.side],decision=f.actions[s.index]?.choice,open=u<callBy(f),late=s.beat>=.76;
 const stamp=[f.id,s.index,m.track,decision,open,late,m.playing,s.bat,s.bases,s.outs].join('|');
 if(el.last!==stamp){
  el.last=stamp;
  const button=(k,title,on=false)=>`<button type="button" data-key="${k}" class="${on?'chosen':''}"><kbd>${keyHint(k)}</kbd>${title}</button>`;
  const progress=s.pitch?`${s.outs} out · ${s.bases?'On '+[1,2,3].filter(n=>s.bases&(1<<(n-1))).join(' & '):'Bases empty'}`:m.playing&&open?decision==null?v.side?'Defend your end':'Find space':'Play called':v.summary;
  const line=s.pitch?open&&m.playing?decision==null?'Choose a half-inning strategy':tactics[decision]+' · Called':late?s.pitch.label+' · '+s.pitch.runs+' R':`At bat ${s.bat+1} · ${d.options[0][v.style]}`:late?v.text:m.playing&&open?v.summary+' · Move to the open marker':v.side?d.options[0][v.style]+' · '+tactics[v.good? v.style:1-v.style]:v.lost?'Defensive pressure':v.style?'Playing wide':'Inside lane';
  el.innerHTML=`<div class="score-ribbon"><div>${jerseyBadge(f.names[0],0)}<b>${esc(f.names[0])}</b><strong id="left-score"></strong></div><div class="mid-clock"><small>${m.repeat?'Replay':m.playing?f.mode:'Live'} · ${d.name}</small><b id="match-clock"></b></div><div><strong id="right-score"></strong><b>${esc(f.names[1])}</b>${jerseyBadge(f.names[1],1)}</div></div><div class="match-bar"><small>${f.names[v.side]} · ${progress}</small><b>${line}</b><div class="match-progress"><i></i></div>${m.playing?`<div class="play-options">${button('e',tactics[0],decision===0)}${button('r',tactics[1],decision===1)}</div>`:''}<div class="box-control">${button('v',m.track?'Wide view':'Track ball')}${button(' ','Simulate')}${button('x','Leave')}</div></div>`;
  if(!open)for(const b of el.querySelectorAll('.play-options button'))b.disabled=true
 }
 $('left-score').textContent=score[0];$('right-score').textContent=score[1];$('match-clock').textContent=timer;
 el.querySelector('.match-progress i').style.width=(100*(m.playing&&open?u/callBy(f):s.beat))+'%'
}