const air72={Clear:[.08,0,0],Clouds:[.79,.06,0],Rain:[1,.33,1],Haze:[.32,1,0]};
// Smooth, deterministic pressure across neighboring 4-hour outlooks. The
// random stream is independent of traffic, life events, games and wages.
function outlook72(slot){
 if(!G.flags.weather)return 'Clear';
 const sample=i=>{const r=rng((G.seed^Math.imul(701+i,171813))>>>0);r();return r()};
 const v=sample(slot)*.64+sample(slot-1)*.27+sample(slot+1)*.09;
 return v>.706?'Rain':v>.515?'Clouds':v<(mod(slot,6)<3?.29:.19)?'Haze':'Clear'
}
function readFront72(raw,g){
 const t=(g.day-1)*24+g.h;
 if(!raw||!Number.isFinite(raw.at)||!Array.isArray(raw.air))return null;
 return {slot:Math.floor(t/4),at:cl(raw.at,0,t),air:[0,1,2].map(i=>num(raw.air[i],0,0,1))}
}
function airMix72(){
 const f=G.front72,goal=air72[G.weather]||air72.Clear;
 if(!f||watching||now()-f.at>=1.36||now()<f.at)return goal;
 const t=now()-f.at;
 return goal.map((n,i)=>mix(f.air[i],n,easeBody(portion(t,i===2&&n>.6?.21:0,i===2?.64:n<f.air[i]?1.36:.74))))
}
function setFront72(name){
 const slot=Math.floor(now()/4);
 if(name!==G.weather){G.front72={slot,air:airMix72(),at:now()};G.weather=name}
 else if(G.front72)G.front72.slot=slot;
 else G.front72={slot,air:air72[G.weather],at:now()}
}
function advanceWeather72(){
 const slot=Math.floor(now()/4),f=G.front72;
 if(!G.flags.weather){if(G.weather!=='Clear')setFront72('Clear');return}
 if(!f||slot<f.slot){G.front72={slot,at:now(),air:air72[G.weather]};return}
 if(slot>f.slot){
  const next=outlook72(slot);setFront72(next);
  if(next==='Rain'&&!p.lot&&G.front72.at===now()&&opt.tips&&!liveMatch()&&!ui.length)toast('Showers moving in · wet roads ahead.')
 }
}
function temperature72(t,w){
 const h=mod(t,24),day=t/24+1;
 return Math.round(24+sin((h-9)*PI/12)*4.5+sin(day*.75)*2+(w==='Rain'?-5:w==='Clouds'?-1.5:w==='Haze'?2:0))
}
function breeze72(t){return 11.5+5.8*sin(t*.333+G.seed%37)+3.1*cos(t*.797)}
function forecastCard72(){
 const slot=Math.floor(now()/4),night=G.h<6||G.h>19,miles=G.modern.miles!==false;
 const rows=[1,2,3].map(n=>{
  const t=(slot+n)*4,h=mod(t,24),label=outlook72(slot+n),c=temperature72(t,label);
  return `<div><small>${(h%12||12)+(h<12?' AM':' PM')}</small><b>${label}</b><span>${miles?Math.round(c*1.8+32):c}°</span></div>`
 }).join('');
 const gust=breeze72(now())+(G.weather==='Rain'?13:0);
 return `<section class="coast72 ${night?'moon72':G.weather==='Rain'?'shower72':''}"><div class="between"><div><small>Palmera · Coast</small><h3>${G.weather} · ${usTemp44()}</h3></div>${ic(G.weather==='Rain'?'rain':night?'moon':'sun',29)}</div><span>Wind ${speedText(gust)} · ${G.weather==='Rain'?'Wet pavement':G.weather==='Haze'?'Low visibility':'Bay breeze'}</span><div class="hours72">${rows}</div></section>`
}