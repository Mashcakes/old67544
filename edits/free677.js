// A view over earned score, individual wishes, real calendar openings and
// earned aspiration points. Unlocks are derived, never copied into a save.
const tools677=[['Gap finder',100,'See the next free half hour after travel.'],['Week ahead',350,'Compare seven days of free time and conflicts.']];
function redeem677(k){
 const d=PERKS[k];if(!d||perk(k)||p.xp<d[1])return false;
 p.xp-=d[1];p.perks.push(k);hudTimer=0;saveTimer=39;Sound.play('win');return true
}
const icon677=k=>`<span class="coin677">${ic(k,18)}</span>`;
const row677=(icon,txt,note,fn,end='')=>`<button class="line677" ${action(fn)}>${icon677(icon)}<span><b>${esc(txt)}</b>${note?`<small>${esc(note)}</small>`:''}</span>${end||ic('right',15)}</button>`;
const shortName677=()=>p.f.name.trim().split(/\s+/)[0];
const numbers677=n=>Math.round(n).toLocaleString('en-US');
const points677=w=>Math.round(w[3]*(w[4]===p.f.asp?1.35:1));
const mark677=`<svg class="hills677" aria-hidden="true" viewBox="0 0 320 144" preserveAspectRatio="none" fill="none"><circle cx="252" cy="58" r="34" fill="#ffdb96"/><path d="M106 92Q157 42 206 70T320 53V144H106" fill="#88dfb5" opacity=".45"/><path d="M132 96l41-21 26 5 30-12 30 5 61-28v99H110" fill="#3c997f"/><path d="M154 94h24V74h6v-7h11v20h8V61h8V49h6v12h5v18h13V67h7v18h8V72h12v11h11V56h13v14h5V45h15v33h14v54H150" fill="#0e5c60"/><path d="M210 65v5m0 3v5m80-18v5m-10-4v6m-90 7v5m-2-5v5" stroke="#e8d595" stroke-width="1.5" opacity=".75"/><path d="M60 122Q139 78 217 88T320 75V144H60" fill="#0b4a4d"/><path d="M301 144q-60-37-34-51t-28-13q83-3 38 15t58 46" fill="#88e0bd" opacity=".6"/><path d="M302 37q-12-10-28 4 9-20 23-12-18-14-24-7 13-14 29 2-2-20 23-23-19 4-19 23 14-17 24-2-11-5-20 7 12 1 16 13-9-8-20-7-5 23 5 54h-10q-5-29 1-52" fill="#073b43"/><path d="M184 28q6-2 10 3 3-6 9-6m10-11q3-1 6 2 1-3 5-4" stroke="#b9ebdc" stroke-width="1.5" stroke-linecap="round"/></svg>`;
function score677(o){
 const next=tools677.find(([,n])=>G.score<n),pct=next?100*G.score/next[1]:100;
 return `<button class="view677" aria-label="How scoring works" aria-expanded="${!!o.more}" ${action(()=>{o.more=!o.more;redraw()})}>${mark677}<span>Free Life score <i>i</i></span><strong>${numbers677(G.score)}</strong><span class="track677"><i style="width:${cl(pct,0,100)}%"></i></span><small>${next?numbers677(next[1]-G.score)+' more to unlock '+next[0]:'All live tools unlocked'}</small></button>`+
 (o.more?`<div class="note677"><b>How scoring works</b><p>Earn score from paid work and daily wishes. Each skill level adds 35, each achievement adds 250 and a lifetime wish adds 2,000.</p><p>Score unlocks tools. Spending aspiration points on perks won’t reduce it.</p></div>`:'')
}
function today677(o){
 const data=plan308(G.day),task=tasks291().active.find(v=>v.d<=G.day),fixed=data.fixed.find(v=>!v.past),shift=data.choose.find(v=>v.duty),c=handUnit(),at=m=>deviceTime237(mod(m,1440)/60,c);
 const soon=fixed?row677('calendar',fixed.t.label,(fixed.here?'Now':at(fixed.at))+(fixed.l?' · '+fixed.l.n:''),()=>openPlanning272()):shift?row677('calendar',shift.t.label,'Available until '+at(shift.to),()=>openPlanning272()):row677('calendar','No time blocks','Open Planner to set aside time.',()=>openPlanning272());
 const next=task?row677('check',task.t.name,(task.d<G.day?'Overdue · '+short227(task.d):'Due today')+' · '+at(task.t.minute),()=>show('entry227',{id:task.t.id,day:task.d})):'';
 let extra='';
 if(G.score>=tools677[0][1]){
  const gap=openings308(data,null,30)[0];
  extra=row677('clock',gap?'Free at '+at(gap.at):'No 30-minute gap',gap?'30 minutes · Find time':'Check another day in Planner',()=>gap?opening308(G.day,'',gap.at):openPlanning272())
 }
 return `<div class="hello677"><h2>${esc(shortName677())}’s day</h2><small>${esc(dateLabel237(G.day,c))}</small></div>`+score677(o)+
 `<div class="cap677"><h3>Up next</h3><button ${action(()=>openPlanning272())}>Planner ${ic('right',13)}</button></div><div class="set677">${soon}${next}${extra}</div><button class="add677" ${action(()=>show('entry227',{day:G.day,task291:true}))}>${ic('plus',17)} New reminder</button>`+
 `<div class="cap677"><h3>Daily wishes</h3><small>${p.wishes.filter(w=>w.done).length} of ${p.wishes.length} done</small></div>`+goals677(o,true)
}
function goals677(o,preview=false){
 const active=tasks291().active;
 const goals=[...p.wishes].sort((a,b)=>Number(a.done)-Number(b.done)||Number(b.lock)-Number(a.lock));
 const rows=goals.slice(0,preview?2:goals.length).map(w=>{
  const def=WISHES[w.i],title=def[1],prog=Math.min(w.v,def[2])+' / '+def[2],scheduled=active.find(v=>v.t.name===title);
  const open=()=>scheduled?show('entry227',{id:scheduled.t.id,day:scheduled.d}):show('entry227',{day:G.day,task291:true,name:title});
  return row677(w.done?'check':w.lock?'pin':'flag',title,w.done?'Completed':prog+' · +'+points677(def)+' pts',w.done?()=>show('life',{tab:'wishes'}):open,`<em>${w.done?'Done':scheduled?'Edit':'Remind'}</em>`)
 }).join('');
 const list=`<div class="set677">${rows||row677('star','View aspirations',aspirations[p.f.asp],()=>show('life',{tab:'wishes'}))}</div>`;
 if(preview)return list;
 const [v,n,title]=lifeGoal(),num=p.lifeGoal?n:Math.min(n,Math.floor(v));
 return `<h2>Goals</h2><div class="note677"><small>Lifetime wish · ${esc(aspirations[p.f.asp])}</small><strong>${esc(title)}</strong><div class="track677"><i style="width:${cl(100*num/n,0,100)}%"></i></div><small>${p.lifeGoal?'Completed':numbers677(num)+' of '+numbers677(n)}</small></div><div class="cap677"><h3>Daily wishes</h3><button ${action(()=>show('life',{tab:'wishes'}))}>Manage ${ic('right',13)}</button></div>${list}<p class="hint677">A reminder saves a plan. To earn points, do the activity in the city.</p><div class="set677">${row677('file','City record','Licences, fines and case history',()=>show('file'))}</div>`
}
function week677(){
 const days=[];
 for(let d=G.day;d<=Math.min(G.day+6,100000);d++){
  const day=plan308(d),where=day.conflicts?day.conflicts+' conflict'+(day.conflicts===1?'':'s'):day.fixed.length+' scheduled';
  days.push(row677('calendar',d===G.day?'Today':short227(d),length308(day.free)+' free · '+where,()=>openPlanning272(d)))
 }
 return `<h2>Week ahead</h2><p class="hint677">Open time after scheduled blocks and travel, using your Planner hours.</p><div class="set677">${days.join('')}</div>`
}
function benefits677(o){
 const tools=tools677.map(([name,cost,desc],i)=>{
  const enabled=G.score>=cost;
  return `<button class="line677" ${enabled?action(()=>{o.tab=i?'week':'today';redraw()}):'disabled'}>${icon677(i?'calendar':'clock')}<span><b>${name}</b><small>${desc}</small></span><em>${enabled?'Open':cost+' score'}</em></button>`
 }).join('');
 const cards=Object.entries(PERKS).map(([k,[label,cost,effect]])=>{
  const owned=perk(k),able=!owned&&p.xp>=cost;
  return `<button class="line677" ${able?action(()=>{o.buy=k;redraw()}):'disabled'}><span><b>${esc(label)}</b><small>${esc(effect)}</small></span><em>${owned?'Owned':cost+' pts'}</em></button>`
 }).join('');
 return `<div class="hello677"><h2>Perks</h2><small>${numbers677(G.score)} score</small></div><div class="cap677"><h3>Live tools</h3></div><div class="set677">${tools}</div><div class="cap677"><h3>Aspiration perks</h3><small>${numbers677(p.xp)} pts</small></div><p class="hint677">${esc(shortName677())} keeps these perks. They cost aspiration points, not score.</p><div class="set677">${cards}</div>`
}
function confirm677(o){
 const which=o.buy,[name,cost,note]=PERKS[which];
 return `<h2>${esc(name)}</h2><div class="note677"><p>${esc(note)}</p><strong>${numbers677(p.xp)} aspiration points</strong><small>${numbers677(p.xp-cost)} left after purchase · Score stays at ${numbers677(G.score)}</small></div><button class="add677 primary677" ${action(()=>{if(o.buy!==which||!phone361()||!G.parole.free)return;redeem677(which);delete o.buy;redraw()})}>Redeem ${cost} pts</button><button class="add677" ${action(()=>{delete o.buy;redraw()})}>Cancel</button>`
}
V.free677=o=>{
 if(!G.parole.free)return V.file({});
 const u=handUnit(),offline=power305(u);if(offline)return offline;
 o.tab??='today';
 const body=o.buy?confirm677(o):o.tab==='goals'?goals677(o):o.tab==='week'&&G.score>=tools677[1][1]?week677():o.tab==='perks'?benefits677(o):today677(o);
 const title=`${logo151('Free Life')} Free Life`;
 const nav=[['today','sun','Today'],['goals','flag','Goals'],['perks','spark','Perks']];
 const tabs=nav.map(([tab,k,n])=>`<button ${action(()=>{o.tab=tab;delete o.buy;redraw()})} aria-pressed="${o.tab===tab||o.tab==='week'&&tab==='perks'}">${ic(k,19)}${n}</button>`).join('');
 return frame305(u,'free677',bar308(u,title,key305('file','City record',()=>show('file')))+`<div class="scroll305"><div class="pad677">${body}</div></div><nav aria-label="Free Life sections">${tabs}</nav>`)
};
