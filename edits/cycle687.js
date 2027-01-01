// A debug jump should not keep a previous day's daily set or exposure
// running. It is not a city clock advance, purchase or inventory refund.
function clearDay687(a){
 const z=recordOf(a),v=linen79(a);v.day=G.day;v.exposure=0;
 if(z){z.aidDay=0;z.absence=0}delete a.bio.cycleDay
}
function setDay687(a,n){
 if(!a.f.cycle||cyclePaused(a)||n<1||n>28||!Number.isInteger(n)||n===cyclePhase(a).day)return;
 a.bio.cycleOffset=mod(n-1-G.day,28);clearDay687(a)
}
function setRhythm687(a,v){if(!cyclePaused(a)&&v!==a.f.cycle){a.f.cycle=v;clearDay687(a)}}
function cycle687(o,{quick}){
 const a=G.people[o.who]||p,z=recordOf(a),paused=cyclePaused(a),cp=cyclePhase(a),member=G.house.includes(a.id);
 const list=Object.fromEntries(people().map(v=>[v.id,v.f.name+(v===p?' · You':'')+(v.f.cycle?' · Cycle':'')]));
 let h=pick371(o,'who','Character',list,a.id);
 if(paused)return h+group371('Monthly rhythm paused',G.preg?.parent===a.id?'Pregnancy · Cycle controls will return when care ends.':'Postpartum · Cycle controls will return when care ends.');
 h+=group371('Monthly rhythm',a.f.cycle?'Changes apply to '+esc(a.f.name)+' only.':'This character has no cycle. This setting is independent of gender.',toggle('Simulate monthly rhythms',a.f.cycle,v=>{setRhythm687(a,v);refresh685(o)}));
 if(!a.f.cycle)return h;
 if(!G.flags.biology)h+=group371('Biology is off','The calendar can be edited, but care and symptoms are paused.',action371(jump685(o,'world','World settings')));
 const days=Array.from({length:28},(_,i)=>{
  const day=i+1,v=cyclePhase({id:a.id,f:a.f,bio:{cycleOffset:mod(i-G.day,28)}});
  return `<button type="button" data-stage="${v.stage}" title="${v.phase}" aria-label="Day ${day} · ${v.phase}" aria-pressed="${day===cp.day}" ${action(()=>{setDay687(a,day);refresh685(o)})}>${day}</button>`
 });
 const flow=cp.stage===0?flow79(cp.day)[0]+' flow':cp.fertile?'Fertile window':'';
 h+=group371(`Day ${cp.day} of 28 · ${cp.phase}${flow?' · '+flow:''}`,'Choose a day to reset daily coverage and exposure. City time and supplies do not change.',
  `<div class="month687" role="group" aria-label="Cycle day">${days.join('')}</div>`+action371(...[1,6,14,17].map(day=>quick(cyclePhase({id:a.id,f:a.f,bio:{cycleOffset:mod(day-1-G.day,28)}}).phase,()=>setDay687(a,day),'calendar',day===cp.day))));
 if(!z)return h;
 const state=cabinet582(a),v=linen79(a),covered=z.aidDay===G.day,today=periodToday(a),available=sets582(z),free=a.ward||detained(a);
 const title=covered?'Covered today · '+packs582[state.used][0]:today?'Not covered':'Outside period days';
 const choices=Object.fromEntries(cycleKeys582.map(k=>[k,packs582[k][0]]));
 const products=pack371(z.gear,cycleKeys582.map(k=>[k,choices[k]]));
 const kit=amount=>{for(const k of cycleKeys582)z.gear[k]=amount};
 const settings=member?choose685(o,'Preferred set',state.set,{auto:'Automatic',...choices},k=>state.set=k)+toggle('Manual daily care',!!v.manual,x=>{v.manual=x;refresh685(o)}):'';
 const apply=()=>{if(periodToday(a)&&!a.down&&!a.dead)useSet79(a)};
 return h+group371('Daily care',title+(member?' · One set covers the day.':' · Residents manage daily care themselves.'),settings+
  (today&&member?timeFact('Exposure',Math.round(60*v.exposure)+' min / '+Math.round(flow79(cp.day)[1]*60)+' min'):'')+
  products+action371(quick('Stock 7 of each',()=>kit(7),'plus'),quick('Empty supplies',()=>kit(0),'bag'),
   quick('Use daily set',apply,'check',!today||covered||a.dead||a.down||!available&&!free),quick('Reset coverage',()=>clearDay687(a),'reset180',!covered&&!v.exposure)))
}
