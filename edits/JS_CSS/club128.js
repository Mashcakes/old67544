const tones128=['#ff9661','#78dbf6','#f2d36e','#90ebbd'];
const actionNames128=['High V','Clap','Diagonal','Jump'];
function poseMark128(i){
 const arms=['M12 15L3 6M12 15L21 6','M12 15L6 14L11 10M12 15L18 14L13 10','M12 14L3 20M12 14L21 7','M12 14H2M12 14H22'][i];
 return `<svg viewBox="0 0 24 28" width="23" height="27" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="2.85" fill="currentColor" stroke="none"/><path d="${arms}M12 13V20${i===3?'L4 17M12 20L20 17':'L7 26M12 20L17 26'}"/></svg>`
}
function crest128(){return '<svg viewBox="0 0 50 46" width="43" height="41" aria-hidden="true"><path fill="#ff6852" d="M2 4h32l8 6-3 14-11 6H17l-4 11H3L13 9Z"/><path fill="#ffd38c" d="m19 7 30-5-9 8-15 1-2 5 14-2-7 7-10 1-5 13z"/><path fill="#fff2d1" d="M14 32 4 45l13-5 8 3-1-9 8-4H20l-2-8z"/></svg>'}
function graphic128(){
 const fans=(x,y)=>Array.from({length:15},(_,i)=>`<path transform="translate(${x} ${y}) rotate(${i*24})" d="M-3 3L-7 -${i%2?17:22} -1 -15 4 0Z" fill="${['#ff9157','#ffe2a5','#fd6045'][i%3]}"/>`).join('');
 return `<svg aria-hidden="true" class="art128" viewBox="0 0 205 135"><g transform="skewX(-21)"><path fill="#cc4438" d="M129 0h121v135H129z"/><path fill="#fc784b" d="M145 0h62v135h-62z"/><path fill="#ffd585" d="M110 0h6v135h-6zm10 0h4v135h-4z"/></g><circle cx="113" cy="65" r="52" fill="#ffce83"/><g stroke="#22223c" stroke-width="9" stroke-linecap="round" fill="none"><path d="M108 62 77 51 51 27M119 61 144 48 168 21M109 91 92 115 69 139M118 90 137 117 146 147"/></g><g fill="#22223c"><ellipse cx="114" cy="44" rx="12" ry="13"/><path d="M122 37q9-18 20-4l10 3q-3 7-14 4t-16 1M97 55l15-4 17 5 1 16-7 8 9 21-36 2 9-23z"/></g><path fill="#fa6948" d="m97 58 17 8 15-8v6l-15 8-17-8z"/>${fans(50,26)}${fans(167,22)}</svg>`
}
function link128(){
 const b=G?.spirit128?.[p.id],next=b&&booking128(b);
 return tile('star','Cheerleading',next?next.title+' · '+dayStamp(next.at):b?.signed?'Palmera Pulse · squad, bookings & training':'Palmera Pulse · learn the counts and try out',()=>show('spirit128'),tag(next?'Booked':'Squad',next?'good':'gold'))
}
function guide128(){return `<div class="signals128">${actionNames128.map((n,i)=>`<span style="color:${tones128[i]}">${poseMark128(i)}<b>${keyHint(String(i+1))}</b>${n}</span>`).join('')}</div><p class="copy128">After 5, 6, 7, 8, tap the glowing pad or press its number when the ring closes. Hit once per cue. Rest between cues.</p>`}
function trip128(site){const l=L[site];return `<div class="actions trip128">${btn(l.n,()=>openMap(site),'small',false,'map')}${btn('Get a ride',()=>openRides('taxi',l),'small',!!p.ride||!canTravel(),'car')}</div>`}
function card128(b,c){
 const onsite=onSite128(c),wait=c.at-now()>.50001,why=reason128(c.kind);
 const check=wait&&onsite&&c.day===G.day;
 const action=check?btn('Wait until check-in',()=>wait128(c),'primary',!canWaitHere(),'clock'):btn('Perform · '+usClock44(c.hour),()=>start128(c.kind),'primary',!!why,'play');
 return `<article class="next128"><div class="between"><b>${c.title}</b>${tag('Booked','good')}</div><p>${c.note}<br>${dayStamp(c.at)} · ${L[c.site].n}</p>${onsite?'':trip128(c.site)}<div class="actions">${action}${btn('Release',()=>cancelCall128(c),'small')}</div><small>${why||'Check in now. You’ll take the floor at the scheduled time.'}</small></article>`
}
function floorBoard128(b,o){
 const c=booking128(b),site=trainingFloor128(),ready=Math.round(readiness()),floor=site?L[site].n:'Away from training sites';
 const issue=reason128('learn'),stage=warm128(b)?'Warm until '+clock(mod(b.lastWarm,24)):'12 min · free',fall=fallBack128(b);
 const action=(id,info)=>{const reason=reason128(id);return tile(id==='try'?'trophy':'people',jobs128[id],reason&&reason!=='Meet at a training site.'?reason:info,()=>start128(id),tag(spanLabel(hours128[id]),reason?'':'gold'),!!reason)};
 return (c?card128(b,c):'')+`<div class="stats score128">${stat('Readiness',ready+'%',ready>50?'good':'gold')}${stat('Team sync',b.sync+'%','blue')}${stat('Best score',b.best||'—','gold')}</div><div class="box learn128"><div class="between"><strong>Learn the eight-count</strong><small>${stage}</small></div>${guide128()}${btn('Guided practice',()=>start128('learn'),'primary fill',!!issue,'play')}<small>${issue||'Follow the squad video from here. '+(b.lastLearn===G.day?'Extra runs refresh your warm-up.':'Score 50 to warm up for three hours.')}</small></div><div class="between head128"><b>${floor}</b>${tag(site?'On site':'In person',site?'good':'')}</div><div class="stack">${action('train',b.signed?units128[b.set][0]+' · '+floors128[b.role]:'Coached routine · build timing and sync')}${!b.signed?action('try','68 points to qualify · one attempt per day'):!c?tile('clock','Find a call','Game days, the Coastal Cup and coaching',()=>{o.page='calls';redraw()}):''}</div>`+
 (!site?`<p>Visit the fieldhouse or gym, or meet on the basketball court, soccer pitch or stadium field.</p>${trip128('fieldhouse')}${trip128('gym')}`:'')+
 (b.signed&&b.set===2?`<p>${fall?'Grounded set · '+fall:b.cleared?'Supported feature cleared for appearances.':'Rehearse the group feature and score 68 to clear it for shows.'}</p>`:'')+
 `<div class="plan128">${ic('flag',16)}<span>${next128(b)}</span></div>`
}
function callsBoard128(b,o){
 const day=cl(o.day||G.day,G.day,G.day+6),booking=booking128(b),rows=week128(day);
 return (booking?card128(b,booking):'')+`<div class="days128">${Array.from({length:7},(_,i)=>{const d=G.day+i;return `<button class="${d===day?'on128':''}" aria-pressed="${d===day}" ${action(()=>{o.day=d;redraw(true)})}><small>${!i?'Now':days[mod(d-1,7)].slice(0,3)}</small><b>${d}</b>${b.book?.day===d?'<i></i>':''}</button>`}).join('')}</div><div class="between head128"><b>${days[mod(day-1,7)]} · Day ${day}</b><small>Local time</small></div>`+
 rows.map(c=>{
  const booked=same128(c,b),expired=now()>c.at+.05,why=expired?'Call closed':b.lastCall===day?'Today’s set is over':unlocked128(b,c.kind)||(b.book?'One booking at a time':'');
  return `<article class="call128"><div class="when128">${clock(c.hour)}<small>${spanLabel(hours128[c.kind])}</small></div><div><b>${c.title}</b><p>${c.note}<br>${L[c.site].n}</p><small>${booked?'Reserved':why||'Check in from '+clock(c.hour-.5)}</small></div><aside><b>${c.kind==='meet'?'$420 prize':money(fee128(b,c.kind))}</b>${booked?tag('Booked','good'):btn('Book',()=>bookCall128(c),'small',!!why)}</aside></article>`
 }).join('')+'<p>One appearance per day. Arrive up to 30 minutes early. Check-in closes three minutes after call time. Score 50 for the fee or 88 for a crowd bonus. Cup prizes go to the top three.</p>'
}
function roster128(b){
 const change=(k,v)=>{b[k]=v;saveTimer=38;redraw(true)},pick=(title,k,items)=>select(title,b[k],items,x=>change(k,+x));
 const rows=crew128.map(([name,skill,quote],i)=>`<button class="partner128" aria-pressed="${i===b.partner}" ${action(()=>change('partner',i))}><strong>${name}</strong><small>${skill} · ${b.bond[i]}% trust</small><i><em style="width:${b.bond[i]}%"></em></i></button>`).join('');
 return `<div class="two128">${pick('Position','role',floors128)}${pick('Uniform','uniform',['Team shorts','Athletic layers','Court pleats'])}</div>${pick('Squad routine','set',units128.map(([n,t])=>n+' · '+t))}<p>${['Lead motions and crowd calls.','Support the group feature from the side.','Keep the pod in sync from the back.','Take the center position for the group feature.'][b.role]} ${b.signed?'':'Full roles unlock after tryouts.'} Uniforms are on loan for the set.</p><div class="box">${toggle('Coach pace · slower counts',b.coach,v=>change('coach',v))}${toggle('Low impact · steps instead of jumps',b.step,v=>change('step',v))}</div><h3>Training partner</h3><div class="team128">${rows}</div><div class="plan128">${ic('chat',17)}<span>${crew128[b.partner][0]}: “${crew128[b.partner][2]}”</span></div><p>Successful sessions build trust and sync. Your partner helps with their specialty. Timing partners give a wider hit window.</p>`
}
function log128(b){
 return `<div class="stats score128">${stat('Shows',b.shows)}${stat('Cup podiums',b.podiums,'gold')}${stat('Earned',money(b.earned),'good')}</div>${bar('Technique',b.technique,'#ffac76')}${bar('Team sync',b.sync,'#8adff6')}${bar('Crowd connection',b.appeal,'#ffca71')}<div class="plan128">${ic('flag',16)}<span>${next128(b)}</span></div><p>${b.reps} rehearsals · ${b.clinics} clinics · ${b.missed} missed calls</p><h3>Recent sets</h3>`+(b.log.map(v=>`<div class="history128"><b>${v.score}</b><div><strong>${jobs128[v.kind]}</strong><small>Day ${v.day} · ${esc(v.note)} · ${v.chain} in a row</small></div><span>${v.cash?'+'+money(v.cash):''}</span></div>`).join('')||'<p>Finish a routine to see your scorecard here.</p>')
}
V.spirit128=o=>{
 const b=book128(),page=o.page||'floor';
 const head=`<div class="mast128">${graphic128()}<div><small>${crest128()}${ranks128[rank128(b)]}</small><strong>Palmera <i>Pulse</i></strong><span>${b.signed?floors128[b.role]+' · '+units128[b.set][0]:'Westgate · Community squad'}</span></div></div>`;
 const controls=tabs({floor:'Training',calls:'Bookings',team:'Squad',log:'Record'},page,v=>{o.page=v;redraw()});
 const body=page==='floor'?floorBoard128(b,o):page==='calls'?callsBoard128(b,o):page==='team'?roster128(b):log128(b);
 return panel('Cheerleading',days[mod(G.day-1,7)]+' · '+dayStamp(now()),head+controls+body,btn('Back',back)+(page==='floor'?btn('Squad settings',()=>{o.page='team';redraw()},'grow',false,'gear'):btn('Training',()=>{o.page='floor';redraw()},'primary grow','', 'body')),'narrow spirit128','star')
};
V.review128=({m,grade,row:v,extra,rivals})=>{
 const b=book128(),h=m.notes,slow=m.late>m.early,advice=m.wrong>m.late+m.early?'Watch the move as well as the beat. Match the number to the pad.':v.score>=91?'Sharp motions. You held the line all the way to the finish!':m.misses>1?'Count out loud. Move on the odd counts and reset in between.':slow?'A little late on the changes. Start as the ring reaches the edge.':'Wait for the ring to close before you hit the motion.';
 let body=`<div class="result128"><div><small>${units128[v.set][0]} · ${floors128[v.role]}</small><strong>${esc(v.note)}</strong><span>${v.cash?'+'+money(v.cash)+' · ':''}${m.hits}/${h.length} moves · ${m.best} in a row</span></div><b>${v.score}<small>/ 100</small></b></div><div class="tape128">${h.map(n=>`<i style="background:${!n.grade?'#a25257':n.grade===1?'#86ecb8':'#ffbf73'}"></i>`).join('')}</div><p>${m.exact} perfect · ${m.hits-m.exact} on beat · ${h.length-m.hits} missed${m.lift?' · '+(m.raised?'Group feature landed':'Grounded finish'):''}</p>${bar('Timing',grade.hit,'#80e6cd')}${bar('Technique',grade.precision,'#ffac76')}${bar('Formation',grade.form,'#80bdfc')}<div class="plan128">${ic('chat',18)}<span>Coach Ellis: “${advice}”</span></div><p>${extra?extra+' ':''}${next128(b)}</p>`;
 if(rivals.length)body+='<h3>Coastal Cup · final standings</h3>'+rivals.map(([n,t],i)=>timeFact((i+1)+' · '+n,t+' pts')).join('');
 return panel('Scorecard',jobs128[v.kind]+' · '+dayStamp(now()),body,btn('Done',closeAll)+(m.kind==='learn'?btn('Again',()=>start128('learn'),'small',!!reason128('learn')):'')+btn('Cheerleading',()=>replace('spirit128'),'primary grow',false,'star'),'narrow spirit128','trophy')
};
V.break128=()=>panel('Time-out','Palmera Pulse',guide128()+'<p>The ring counts down to each motion. A supported feature needs a clean fourth-pad hit. A missed cue brings the group back to the floor.</p><p>Leaving keeps time already spent. Tryouts and booked sets cannot be repeated today.</p>',btn('Leave routine',leave128,'bad')+btn('Resume',back,'primary grow'),'narrow spirit128','clock');