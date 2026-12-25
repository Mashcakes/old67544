// In a rideshare car or a friend's lift the seat is the one behind the door
// the rider walks to: front passenger, rear kerb side or rear street side.
// Taxis are unchanged. The app no longer asks; it says which seat was taken.
function doors491(c){
 const {cabZ,cd}=glass62(c),w=CAR[c.type].w,out=[];
 const front=boardingSpot71(c,1,0);out.push({seat:0,side:1,at:front,name:'front seat'});
 if(riderTypes351.has(c.type))for(const s of [1,-1]){
  const at=curbSpot454(c,s);if(at)out.push({seat:s,side:s,at,name:s>0?'rear right':'rear left'})
 }
 return out
}
function nearDoor491(c,q=p){
 return doors491(c).map(d=>({...d,d:dist(q,d.at)})).sort((a,b)=>a.d-b.d)[0]
}
const byDoor491=j=>!!j&&j.type!=='taxi'&&!j.street77&&!j.seated77;
