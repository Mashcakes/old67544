function speedPicks(o,g){
 const modes=o.mode==='focus'&&g.kind==='gps',t=pace60(o),quick=o.limit>56,trip={...g,limit:o.limit};
 const cost=Math.ceil(Math.min(48-g.spent,focusLoad(trip,trip.length)-focusLoad(trip)));
 const set=v=>{o.limit=v;redraw(true)};
 const options=speeds60.slice(0,modes?5:3).map(v=>btn(v.name,()=>set(v.cap),(v===t?'selected ':'')+(v.cap>56?'risk60':''))).join('');
 const adjust=(label,n)=>btn(label,()=>set(cl(o.limit+n,8,56)),'small',n>0?o.limit>=56:o.limit<=8);
 return `<div class="pace60"><div class="between"><h3>Driving pace</h3><div>${adjust('−',-4)}<b>${speedText(o.limit)}</b>${adjust('+',4)}</div></div><div class="presets60">${options}</div>${modes?`<p class="${quick?'gold':''}">${t.note}</p><div class="trip-cost">${ic('heart',15)}<span>Fatigue after ${usDistance44(freeFocus60(trip))}</span><b>${cost>0&&G.flags.motives?'≈ −'+cost+' Fun':cost&&G.flags.biology?'Stress only':'No Fun cost'}</b></div>`:''}</div>`
}