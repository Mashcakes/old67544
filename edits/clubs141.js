function clubLink141(id){return tile('trophy','Sports career','Scouting file · club trials & contracts',()=>show('clubs141',{id}))}
function clubNotice141(){const c=G.athletes141?.[p.id];return c&&(c.trial===G.day||contract141(c))&&onLeagueSite(c.id)?['b','Team check-in',()=>show('clubs141')]:null}
function atClub141(id){const c=G.athletes141?.[p.id];if(c?.id!==id)return '';const h=next141(c);return h?tile('job',h.trial?'Trial check-in':'Club locker room',h.title+' · '+dayStamp(h.open),()=>show('clubs141'),tag('Player','gold')):''}
function report141(r){return `<article class="report141"><div><small>Scouting report${r.cash?' · +'+money(r.cash):''}</small><b>${r.calls?r.right+' of '+r.calls+' calls read correctly':'Coached game'}</b><p>${esc(r.note)}</p></div><strong>${r.grade}<small>/ 100</small></strong></article>`}
function shirt141(c,d){
 const sport=leagueDefs[c.id],t=c.tour,name=t||c.offer?clubName141(c.id,t?t.level:d.level):'Free agent',level=t?leagues141[t.level]:c.offer?'Roster offer':c.trial?'Trial confirmed':'Player development';
 return `<header class="kit141" style="--club:${sport.color}"><div><small>${level} · ${sport.name}</small><strong>${esc(name)}</strong><span>${esc(p.f.name)} · ${positions141[c.id][d.role]}${t?' / '+role141(d):''}</span></div><svg viewBox="0 0 138 123" aria-hidden="true"><path d="M0 123 57 0h81v123" fill="var(--club)" opacity=".18"/><path d="M5 123 62 0h4L9 123" fill="var(--club)" opacity=".8"/><g transform="rotate(10 83 65)"><path d="M56 15 69 11q12 15 25 0l16 4 25 22-15 21-10-8v61H50V50l-10 8-15-21 26-22" fill="var(--club)"/><path d="M70 11q11 14 24 0l5 1q-16 27-34 0zM53 92h54v4H53zM32 29l18 15-3 4-19-15zm98 3-17 15-4-4 18-15z" fill="#fff4dc"/><text x="80" y="83" font-size="48" fill="#1c263e" text-anchor="middle" font-weight="900" font-family="Barlow Condensed, sans-serif">${[24,13,9,10,17,12][leagueIds.indexOf(c.id)]}</text></g></svg></header>`
}
function dateBoard141(c,h){
 const early=now()<h.open-.00001,why=eligible141(c,h),site=L[h.id],near=onLeagueSite(h.id),meet=h.trial?'Evaluation scrimmage':c.tour.rows.length===6?'Championship':'League match';
 const wait=()=>{const t=dailySlots(h.day).find(v=>v.key==='league141');if(t)waitForTime(t.from-now(),t)};
 const actions=(near?'':btn('Directions',()=>openMap(h.id),'grow',false,'pin'))+(early?btn('Wait for check-in',wait,'primary grow',!canWaitHere(),'clock'):near?btn('Simulate',()=>play141(c,h,true),'grow',!!why)+btn(h.trial?'Play trial':'Play match',()=>play141(c,h,false),'primary grow',!!why,'play'):'');
 return `<article class="call141"><small>${meet} · ${days[mod(h.day-1,7)]} / D${h.day}</small><h2>${esc(h.title)}</h2><p>${site.n} · ${usClock44(h.hour)}<br>Check in ${usClock44(h.hour-.5)}–${usClock44(h.hour+.1)} on foot.</p><div class="actions">${actions}</div>${why&&!early?'<p class="gold">'+esc(why)+'</p>':''}</article><p>${h.trial?'A 55+ grade earns an offer. Staff assess readiness, experience, form, play calls and the result.':'Check in for the full appearance fee. The coach fields a reserve if you miss a game, walk out or reload before the final whistle.'} Use E / R or tap a play. Space simulates the rest.</p>`
}
function prospect141(c,d,o){
 const id=c.id,ok=available141(d),adult=p.f.age>=18,when=G.day+Number(G.h>=8.5||d.tried===G.day),team=G.uni?.team===id&&enrolled();
 let body=select('Sport',id,Object.fromEntries(leagueIds.map(k=>[k,leagueDefs[k].name])),v=>{c.id=v;o.id=v;redraw()})+select('Specialty',d.role,positions141[id],v=>{d.role=+v;redraw(true)});
 body+=`<article class="call141"><div class="between"><b>Scouting file</b>${tag(ok?'Qualified':Math.min(2,d.tapes)+' / 2 games',ok?'good':'gold')}</div><p>${ok?'The club has enough game film to evaluate you.':'Log two local games on different days or one Westgate varsity result.'} ${d.role?'Your defensive reads give the team an edge when the opponent has the ball.':'Your specialty improves attacking possessions.'}</p>`;
 if(ok)body+=`<p>${L[id].n} · Day ${when} · 9:00 AM<br>One-hour evaluation · unpaid · 18+</p>`+btn('Register for trial',()=>submit141(c),'primary fill',!adult,'calendar');
 body+='</article><div class="stack">'+tile('trophy','Play a pick-up game',L[id].n+' · '+spanLabel(leagueDefs[id].hours),()=>show('matchDesk',{id,mode:'pickup'}),tag('Local'));
 if(own(sportNames,id))body+=tile('book',team?'Westgate Athletics':'Varsity route',team?'Your next university match':'Westgate enrollment required',()=>enrolled()?show('sports',{id}):show('uni'));
 return body+'</div>'
}
function contractBoard141(c,d){
 return `<h3>${leagues141[d.level]} offer</h3><p>Six regular games and a possible championship. Reply by the end of Day ${c.offer}. Select a pay structure for the whole season.</p><div class="stack">`+[false,true].map(b=>tile('job',b?'Win incentive':'Fixed fee',terms141(d.level,b),()=>signing141(c,b),tag('Review','gold'))).join('')+'</div><p>Only completed appearances are paid. Captains earn an extra 10% of base pay. A championship win adds 150% of base pay.</p>'+btn('Decline offer',()=>cancel141(c),'small')
}
function table141(t){
 const rows=ladder141(t);
 return `<h3>${leagues141[t.level]} standings</h3><table class="ladder141"><thead><tr><th>Club</th><th>W</th><th>D</th><th>L</th><th>±</th><th>Pts</th></tr></thead><tbody>${rows.map((r,i)=>`<tr class="${r.i?'':'ours'}"><td>${i+1} · ${r.name}</td><td>${r.w}</td><td>${r.t}</td><td>${r.l}</td><td>${r.diff>0?'+':''}${r.diff}</td><td>${r.pts}</td></tr>`).join('')}</tbody></table><p>Win 3 · Draw 1. The top two meet in the final. Four appearances, a finals spot and 50 coach trust qualify you to move up.</p><h3>Schedule & game fees</h3>`+Array.from({length:t.rows.length>6||!t.done&&t.rows.length===6?7:6},(_,i)=>{
  const h=date141(t,i),r=t.rows[i];return `<div class="fixture141"><small>D${h.day}</small><div><b>${i===6?'Final · ':''}${names141(t)[h.opp]}</b><small>${r?r.miss?'Reserve covered':r.grade+' rating · '+money(r.cash):usClock44(h.hour)+' · '+L[t.id].n}</small></div><strong>${r?r.score.join(' – ')+(r.tb?' TB':''):i===t.rows.length?'Next':'—'}</strong></div>`
 }).join('')
}
V.clubs141=o=>{
 const c=athlete141(),free=!c.tour&&!c.trial&&!c.offer;
 if(free&&validSport141(o.id))c.id=o.id;
 const id=c.id,d=entered141(c,id),h=next141(c),t=c.tour,page=o.page||'club',enough=canDrill141(c,d);
 let body=shirt141(c,d)+tabs({club:t?'Locker room':'Recruitment',...(t?{table:'League'}:{}),record:'Career'},page,v=>{o.page=v;redraw()});
 if(page==='table'&&t)body+=table141(t);
 else if(page==='record'){
  body+=`<div class="stats">${stat('Pro games',d.caps)}${stat('Titles',d.titles)}${stat('Fees',money(d.earned),'good')}</div>`+timeFact('Best scouting grade',d.best?d.best+' / 100':'—')+timeFact('Varsity games',d.varsity)+timeFact('Missed pro games',d.missed)+timeFact('Seasons signed',d.season);
  body+='<h3>League progression</h3>'+leagues141.map((n,i)=>timeFact(n,d.level===i?'Current tier':i<d.level?'Cleared':money(charges141[i])+' base')).join('');
  const list=G.league.games.filter(r=>r.id===id&&r.owner===p.id&&r.mode!=='practice').reverse();body+='<h3>Recent film</h3>'+(list.map(r=>timeFact('D'+r.day+' · '+esc(r.opponent),r.score.join(' – ')+' · '+r.mode)).join('')||'<p>Complete a local or varsity match to start your file.</p>')
 }else{
  body+=`<div class="stats score128">${stat('Readiness',Math.round(readiness())+'%')}${stat('Form',d.form)}${stat('Coach trust',d.trust)}</div>`;
  if(h)body+=dateBoard141(c,h);
  if(t?.done)body+=`<article class="call141"><b>Season ${d.season} complete</b><p>${esc(t.summary)}</p>${btn(d.trust<35?'Return to scouting':'Review next offer',()=>freshOffer141(c),'primary fill')}</article>`;
  if(c.offer)body+=contractBoard141(c,d);
  if(free)body+=prospect141(c,d,o);
  if(!t?.done)body+='<h3>Preparation</h3>'+tile('body','Practice '+(d.role?'defense':'attack'),d.drill===G.day?'Session complete today':enough?'45m · +10 form · +3 trust':'Train on foot at '+L[id].n+' outside games. Rest if tired.',()=>workout141(c),tag('Train'),!enough);
  if(t&&!t.done)body+='<p>'+terms141(t.level,t.bonus)+' '+(d.trust<72?'Reach 72 trust for a starting role.':'Five games and 90 trust for captain.')+'</p>';
  if(!t?.done&&(c.trial||t))body+=btn(c.trial?'Withdraw application':'Request release',()=>cancel141(c),'small bad');
 }
 return panel('Sports career','Club office · '+dayStamp(now()),'<div class="clubs141">'+body+'</div>',btn('Back',back)+btn('Calendar',()=>show('calendar'),'grow',false,'calendar')+btn('Venue',()=>openMap(id),'grow',false,'pin'),'narrow','trophy')
};
