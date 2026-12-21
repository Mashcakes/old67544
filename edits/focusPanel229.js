function estimate90(g,cost){
 const v=attention90(g),r=wheelRecord229(),w=window229(v,r),left=Math.floor(w.left),km=Math.max(0,g.length-g.at);
 const percent=Math.max(0,Math.round(100*(1-r.used))),tiring=w.left<km;
 const out=r.rest229&&!g.approved229?'Rest first':cost&&G.flags.motives?'≈ −'+cost+' Fun':cost&&G.flags.biology?'Stress rises':tiring?'Beyond reserve':'Within reserve';
 const factors=[v.weather&&G.weather,v.traffic&&'Busy roads',v.nightDrive&&'Night',v.tired>.07&&'Tired',v.condition<.938&&'Wear',v.route>.19&&'Many turns'].filter(Boolean);
 const line=r.rest229?'Break due':left?'~'+spanLabel(w.hours)+' · '+usDistance44(left)+' to fatigue':'Fatigued';
 return `<section class="stamina90 forecast229 ${tiring?'strain229':''}"><div class="between"><strong>${line}</strong><b>${out}</b></div><div class="load90" role="meter" aria-label="Driver focus" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><i style="width:${percent}%"></i></div><div class="line90">${percent}% focus · Driving ${experience90().toFixed(1)} · ${v.style}${factors.length?' · '+factors.slice(0,2).join(' · '):''}</div></section>`
}
function restPanel229(live,c){
 const r=wheelRecord229();if(r.used<.24)return '';
 if(live)return r.rest229?`<p class="gold">${live.approved229?'You can finish this trip.':'Stay in Auto Drive.'} Park and rest before starting a new focus drive.</p>`:'';
 const parked=canWaitHere()&&!checkCurb(c).reason;
 const help=r.rest229?'Rest before another GPS focus drive.':r.used>=.78?'Focus is low.':'Time off the road restores focus.';
 return `<div class="rest229">${ic('clock',16)}<small>${help}${parked?'':' Stop in a parking space first.'}</small>${parked&&!r.rest229?breakButton229(c,'small'):''}</div>`
}
function breakButton229(c,cls){
 return btn('Break · 30 min',()=>{
  if(car()!==c||!canWaitHere()||checkCurb(c).reason)return toast('Park first.');
  waitForTime(.5,{key:'rest229',label:'Driving break',from:now()+.5})
 },cls)
}