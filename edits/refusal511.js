// A driver who's still clearing a junction, already braking, or pinned in
// traffic has not refused. Count actual progress, not revs or elapsed UI time.
function refuses511(s,dt){
 const c=s.driver,v=abs(c.s),prev=s.last511;
 const step=prev?Math.min(dist(prev,c),Math.max(v,prev.v)*dt*1.2):0;
 s.last511={...coords(c),v};
 if(s.assist||c.deck88||v<.65||c.hp<=0||!c.fuel){s.delay=s.metres511=s.push511=0;return false}
 const slowing=prev&&prev.v-v>dt*.72;
 if(!prev||slowing||c.braking&&v<4||step<dt*1.55){
  s.delay=Math.max(0,s.delay-dt*1.6);s.push511=0;
  s.metres511=Math.max(0,(s.metres511||0)-dt*7);return false
 }
 // Briefly allow an indicator and a careful roll towards the shoulder. A
 // signal alone doesn't make continuing down the street a compliant stop.
 const margin=c.indicating&&v<9?1.8:0;
 s.delay+=dt;s.metres511=(s.metres511||0)+step;
 s.push511=v>6&&v-prev.v>dt*.8?(s.push511||0)+dt:Math.max(0,(s.push511||0)-dt*.35);
 const flight=s.push511>1.32&&s.metres511>26&&v>10;
 return s.delay>=2.55&&(flight||s.metres511>=61+margin*7||s.delay>=5.7+margin&&s.metres511>18)
}
// A moving suspect is followed in the patrol car. Investigations, medical
// responses and dispatches to a fixed address have a different arrival rule.
function dismount511(c,target,dt,d){
 if(c.response)return true;
 const seen=freshContact(),moving=!!car()&&abs(car().s)>.72;
 const access=G.surrender||p.lot&&target===L[p.lot]?.entry||seen&&!p.lot&&samePlane321(c,p)&&eyes321(c,p,28);
 if(!access||moving||d>21){c.still511=0;return false}
 c.still511=(c.still511||0)+dt;
 return c.still511>=(G.surrender?.52:car()?1.78:.84)
}