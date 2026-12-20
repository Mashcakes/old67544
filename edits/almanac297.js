// Both device calendars share the same city schedule. No automatic alerts.
const palettes297=[['#19459c','#eb756e','#9bdeff'],['#942e65','#fc996d','#ffb2c7'],['#833d46','#ec9b47','#ffbf72'],['#234968','#65a5a4','#8ad8cf'],['#362364','#b55559','#ffc36b'],['#164436','#478477','#8ce2b2']];
const open297=(day,site)=>show('festival297',{day,site});
const time297=h=>plannerClock227(h.at)+' – '+(h.end===24?'midnight':plannerClock227(h.end));
const closeInfo297=h=>!h.observed?'Community celebration':h.observed===h.day?'Public holiday':'Public holiday · Observed '+short227(h.observed);
function holidayLink297(day){
 const h=next297(day),next=h?(h.day===G.day?'Today':short227(h.day))+' · '+h.name:'';
 return `<button class="strip297" ${action(()=>show('holidays297',{day}))}>${ic('flag',16)}<b>Holidays</b><span>${next}</span>${ic('right',15)}</button>`
}
function card297(t,d){
 const h=t.key==='closed297'?onDate297(d).observed:occasion297(d,t.key.slice(8)),show=!!(G.flags.socialEvents&&t.key!=='closed297');
 const [,,c]=palettes297[h.palette],state=visited297(h);
 return `<button class="occasion297" style="--glow297:${c}" ${action(t.view)}><span>${ic(t.icon,19)}</span><div><strong>${t.label}</strong><small>${show?time297(h)+' · '+L[h.id].n:t.info}</small><small>${show?state?'Attended · '+h.title:h.title:closeInfo297(h)}</small></div>${ic('right',16)}</button>`
}
function place297(l){
 const h=occasion297(G.day,l.id);
 if(h&&G.flags.socialEvents)return tile('flag',h.title,h.name+' · '+time297(h),()=>open297(h.day,h.id));
 if(l.id===homeId())return holidayLink297(G.day);
 if(closed297(l))return tile('calendar',office297(G.day).name,'Holiday closure · View city calendar',()=>open297(office297(G.day).day));
 return ''
}
function illustration297(h){
 const [top,low,light]=palettes297[h.palette];
 const stars=Array.from({length:37},(_,i)=>`<circle cx="${(i*73)%400}" cy="${(i*47)%97}" r="${i%5?.76:1.48}" fill="#fff4d8" opacity="${i%3?.79:.47}"/>`).join('');
 const skyline=Array.from({length:32},(_,i)=>{const x=i*14,y=98-mod(i*11,38);return `<path d="M${x} 112V${y}h12v${112-y}z"/><path d="M${x+3} ${y+5}h2m3 0h2m-7 5h2m3 5h2" stroke="${light}" stroke-width="1.7"/>`}).join('');
 const flare=(x,y,r)=>`<g transform="translate(${x} ${y})" stroke="#ffe1a2" fill="none" stroke-width="1.6">${Array.from({length:14},(_,i)=>`<path transform="rotate(${i*360/14})" d="M0 6Q1 ${r/2} 5 ${r-6}m2 4 1 2"/>`).join('')}</g>`;
 const tree=h.style==='pine'?'<path fill="#102d37" d="M302 99V89h-26l16-21h-9l16-21h-7l13-19 13 19h-7l17 21h-10l15 21h-25v10z"/><path stroke="#ffdb8f" stroke-width="3" stroke-dasharray="3 5" d="M294 48l22 6-29 11 37 8-37 9"/>':`<path fill="#142238" d="M312 109Q330 68 322 38q-19 0-26 19 0-19 14-23-12-4-29 7 12-20 33-13-6-11-20-13 20-7 29 10 8-18 28-12-13 2-19 14 20-9 32 10-13-9-29-3 14 4 16 21-11-15-23-17 11 29-3 71z"/>`;
 return `<svg viewBox="0 0 400 137" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sky297" x2="0" y2="1"><stop stop-color="${top}"/><stop offset=".8" stop-color="${low}"/></linearGradient></defs><path fill="url(#sky297)" d="M0 0h400v137H0z"/>${stars}<circle cx="268" cy="61" r="24" fill="#ffe4ac"/><path fill="${top}" opacity=".54" d="M0 78 96 31 124 49 153 46 248 89 312 63 365 88 400 68V137H0z"/><g fill="#242345">${skyline}</g><path d="M0 101q145 16 236 4t164 2v32H0z" fill="#173151"/><path d="M249 110h38m-33 4h27m-41 5h46m-27 4h14m-9 5h16" stroke="#f6ad74" stroke-width="2.5"/>${tree}<path d="M0 110q134 0 203 27H0Zm400-22q-65 22-103 49h103Z" fill="#142238"/>${h.style==='fireworks'?flare(209,33,25)+flare(370,61,20):''}</svg>`
}
V.holidays297=o=>{
 const d=cl(o.day||G.day,1,100000),u=handUnit(!!workspace83()),year=o.year??=date227(d).getUTCFullYear();
 const turn=v=>`<button ${action(()=>{o.year+=v;redraw()})} aria-label="${v<0?'Previous':'Next'} year" ${year+v<2026||year+v>date227(100000).getUTCFullYear()?'disabled':''}>${icon190(v<0?'prev':'next',18)}</button>`;
 const all=year297(year).entries.filter(h=>h.day>=1&&h.day<=100000),next=all.find(h=>h.day>=G.day);
 const rows=all.map(h=>{
  const t=date227(h.day),date=months227[t.getUTCMonth()].slice(0,3),seen=visited297(h),lead=h.day===G.day?'Today':h===next?'Next':seen?'Attended':'';
  return `<button class="holiday297 ${h.day<G.day?'past297':''}" style="--glow297:${palettes297[h.palette][2]}" ${action(()=>open297(h.day,h.id))}><time>${date}<b>${t.getUTCDate()}</b></time><span><strong>${h.name}</strong><small>${days[mod(h.day-1,7)].slice(0,3)} · ${closeInfo297(h)}</small></span>${lead?`<em>${lead}</em>`:''}${ic('right',16)}</button>`
 }).join('');
 const body=`<section class="year297 ${osOf43(u)}297"><div>${turn(-1)}<strong>${year}</strong>${turn(1)}${btn('Today',()=>{o.year=date227(G.day).getUTCFullYear();o.day=G.day;redraw()},'small')}</div><p>Tap a date for the program, alerts and home decorations.</p>${rows}</section>`;
 const upcoming=next297(G.day);
 return panel('Holidays','Palmera City · '+dateLabel237(G.day,u),body,btn('Back',back,'grow')+(upcoming?btn('Next holiday',()=>open297(upcoming.day,upcoming.id),'primary grow',false,'star'):''),'narrow book227','flag')
};
function program297(h){
 const {day,at,end,id}=h,phase=visited297(h),done=day<G.day||day===G.day&&G.h>=end,live=live297(h),l=L[id];
 const row=dailySlots(day).find(t=>t.key===key297(h)),minutes=(row.from-now())*60;
 const ticks=h.parts.map((s,i)=>{
  const t=at+(end-at)*i/3,here=live&&G.h>=t&&G.h<t+(end-at)/3;
  return `<li class="${here?'active297':''}"><time>${plannerClock227(t)}</time><i></i><b>${s}</b>${here?'<em>Now</em>':''}</li>`
 }).join('');
 let actions='';
 if(phase)actions=`<p class="visited297">${ic('check',16)} ${phase.full?'Attended the full program':'Joined in progress'} · ${esc(shortName(p))}</p>`;
 else if(done)actions='<p>This year’s program has ended.</p>';
 else{
  const near=here297(h),ready=near&&live,why=hold297(h);
  if(ready)actions=btn(G.h<=at+.25?'Attend full event':'Join in progress',()=>attend297(h),'primary fill',!!why,'people')+`<p>${why||'Free · '+spanLabel(end-G.h)+' until the finale'}</p>`;
  actions+=`<div class="links297">${!near?btn('Map',()=>openMap(id),'small',false,'map')+btn('Ride',()=>rideShare(l),'small',!canTravel(),'car'):''}${!ready?remind272(row,day):''}${minutes>.01&&minutes<=7*24*60?btn('Wait '+spanLabel(minutes/60),()=>waitForTime(minutes/60,row),'small',!canWaitHere(),'clock'):''}</div>`
 }
 return `<section class="program297"><strong>${h.title}</strong><small>${l.n} · ${time297(h)}</small><ol>${ticks}</ol>${actions}</section>`
}
V.festival297=o=>{
 const h=occasion297(o.day,o.site);if(!h)return V.holidays297(o);
 const {day,observed}=h,theme=palettes297[h.palette][2],u=handUnit(!!workspace83());
 const head=`<header>${illustration297(h)}<div><small>${dateLabel237(day,u,true)}</small><strong>${h.name}</strong></div></header>`;
 const off=observed?`<p><b>${closeInfo297(h)}</b><br>City Hall, DMV, libraries and most city desks close ${day===observed?'for the day':'on '+short227(day)+' and '+short227(observed)}. No classes or shifts at closed offices. Emergency services, parole and court deadlines continue.</p>`:'';
 const sale=h.style!=='tribute'?'<p>Holiday offer · Save 15% on groceries, gifts, snacks and toys at participating markets on '+short227(day)+'.</p>':'';
 const program=G.flags.socialEvents?program297(h):'<p>Public gatherings are off. Enable social events in Simulation to attend.</p>';
 const body=`<section class="poster297" style="--glow297:${theme}">${head}<p>${h.story}</p>${program}${day>=G.day?btn('Decorate home',()=>show('decor297',{day,site:h.id}),'fill',false,'home'):''}${off}${sale}</section>`;
 return panel('Holiday guide',closeInfo297(h),body,btn('Back',back,'grow')+btn('Calendar',()=>show('calendar',{day}),'grow',false,'calendar'),'narrow book227','flag')
};
