const offerBreak234=()=>waitForTime(.5,{key:'rest229',label:'Driving break',from:now()+.5});
function pauseDrive234(live,c,r){
 const due=r.rest229,help=due?(live.approved229?'Finish this trip or pull over.':'Stay in Auto Drive.'):'Keep your GPS pin and find a curb.';
 const stop=()=>{
  if(roadTrip()!==live||c!==car()||!G.pin||driveRestriction(c,'focus'))return;
  const plan=!c.deck88&&c.s>=0&&!live.pass162&&planRoad(c,'park');
  // Never swap out a working route until an actual parking maneuver has
  // been found. No snapping to the curb or bypassing parking rules.
  if(!plan||plan.end.arrival!=='curb'||plan.length<c.s*c.s/10+4||checkCurb({...c,...plan.end.here}).reason)return toast('No safe curb here. Try again on the next block.');
  plan.goal.n='Driving break';plan.break234={limit:live.limit};
  startRoadTrip({route:plan,mode:'focus',limit:24})
 };
 const canStop=live.kind==='gps'&&live.length-live.at>40&&live.mode==='focus';
 if(!canStop)return due?'<p class="gold">Park and rest before starting another focus drive.</p>':'';
 return `<div class="rest229">${ic('clock',16)}<small>${help}</small>${btn('Pull over',stop,'small',false,'car')}</div>`
}