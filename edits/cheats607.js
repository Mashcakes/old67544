// 607 · Session cheats that hold in every case, and a clock that runs back.
const purse607=()=>cheats.rich?Infinity:G.cash;
const back607=()=>!!(inFacility()||G.rideJob||myCall201()||exchange||p?.q?.[0]?.elapsed||G.over);
// Nothing is replayed backwards. The date and hour change, everything that
// was still to come keeps the same distance, and midnights already lived
// through do not charge rent, pay interest or count a missed shift twice.
function rewind607(hours){
 if(back607()||!(hours>0))return false;
 const was=now(),to=Math.max(0,was-hours),shift=was-to;if(shift<1/240)return false;
 G.peak607=Math.max(G.peak607||0,G.day);
 G.day=Math.floor(to/24+1e-9)+1;G.h=Math.max(0,to-(G.day-1)*24);
 const later=(o,k)=>{if(o&&Number.isFinite(o[k])&&o[k]>was)o[k]-=shift};
 for(const k in G.cool||{})later(G.cool,k);
 for(const o of [G.freight374,G.works372,G.waste373])if(o&&Number.isFinite(o.next))o.next-=shift;
 for(const a of people()){for(const m of a.moods||[])later(m,'until');later(a,'visit')}
 later(G.local,'streetDue');for(const c of G.cars){later(c,'ready557');later(c,'takenUntil')}
 for(const a of walkers)if(a.local250){a.local250.next=0;if(!a.lot)skip250(a)}
 syncNPCs(true);cityReport();G.dayCrime=false;hudTimer=0;saveTimer=39;return true
}
function setHour607(value){
 const m=/^(\d\d):(\d\d)/.exec(value||'');if(!m||inFacility()||G.rideJob)return;
 const delta=+m[1]+m[2]/60-G.h;if(abs(delta)<1/120)return;
 if(delta>0)return advance(delta);
 if(back607())return toast('Finish what you’re doing before going back.');
 rewind607(-delta)
}
function replay607(){
 if(!(G.day<(G.peak607||0)))return false;
 G.day++;G.h=0;G.dayCrime=false;advanceWeather72();dailyCity();cityReport();return true
}
