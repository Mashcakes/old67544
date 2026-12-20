function canResolve(e){
 const a=actorFor(e.actorKey),notes=e.statements.filter(s=>s.filed&&!s.failed);
 if(!e.actorKey||!notes.length||a?.dead||!e.known&&!notes.some(s=>s.unit||s.vehicle&&e.carId))return false;
 if(notes.some(s=>s.unit)||e.playerReport&&notes.length>1)return true;
 return Math.random()<cl(.27+.13*notes.length+(e.known?.22:0)+(e.playerReport?.14:0),0,.93)
}
function caseResult(e,caught){
 if(!e||e.resolved||e.player)return;e.outcome=0;
 if(!caught||!e.actorKey){e.status=e.known?'Statement taken · inquiry open':'No identification · case open';return}
 const a=actorFor(e.actorKey),r=recordOf(e.actorKey);if(!r||a?.dead){e.status='Investigation closed';e.resolved=true;return}
 if(r.care?.stay&&e.level>1){e.status='Awaiting medical discharge';e.outcome=now()+r.care.stay;return}
 e.resolved=true;e.known=true;
 const minor=/Trespass|Unlicensed trade|damage|vandalism|Shoplifting|Unpaid bill|scam|fraud|Bogus fee/i.test(e.kind);
 if(e.level===1&&(e.citation||minor&&!(r.strikes>=2))){
  const fee=e.charge||({Trespass:80,'Unlicensed trade':78})[e.kind]||Math.round(38+Math.min(3,r.strikes||0)*16);issueNPCTicket(e,fee,e.points||0);e.status='Citation issued · '+money(fee)
 }else if(!detained(e.actorKey)){
  beginBooking(e.actorKey,e,Math.max(1,e.level),e===scene?.event?localUnit:null);e.status='In custody · transport to Central Station'
 }else e.status='Joined to current case';
 if(!e.target&&crewIndex(e.affiliation)>=0){let i=crewIndex(e.affiliation);G.network.district[i]=Math.max(0,G.network.district[i]-3)}
 if(e.loss>0&&!e.returned){civilSpend(e.actorKey,e.loss);if(e.victimKey&&!e.target){civilEarn(e.victimKey,e.loss);e.returned=true}}
 recoveredProperty(e,true);
 if(e.local&&e.witnessed&&e.reported)msg('Palmera dispatch',e.kind+' · '+e.area+'. '+e.status+'.')
}
