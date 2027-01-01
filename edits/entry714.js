// One admission, not a key. Keep the landlord / locksmith and residents'
// invitations separate from trespass, including the original witness checks.
function atEntry714(l){
 return !!l?.entry&&!p.lot&&!p.ride&&!p.q.length&&!G.heat&&!G.rideJob&&!p.armed&&!G.surrender&&!p.down&&!inFacility()&&!exchange&&!sealed289(l.id)&&distanceToLot(p,l)<=9
}
function report714(label,level=1){
 const statements=observeCrime(coords(p),level);
 if(statements.some(a=>a.call))changeHeat(level,label,{statements})
}
function doorGame714(l,home){
 const valid=()=>atEntry714(l)&&(home?homeLot()===l&&!has652('home'):l!==homeLot()&&!serviceOpen(l));
 if(!valid())return toast('Get close to the locked entrance on foot with your hands free.');
 challenge713(l.n+(home?' · One entry':' · Illegal'),valid,success=>{
  if(!valid())return;
  if(home||!success)advance(.04);
  if(!success){if(!home)report714('Attempted trespass');return}
  if(G.over||!valid())return;
  enterLot(l.id,!home,false,home)
 })
}
