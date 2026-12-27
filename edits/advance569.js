function spokenStep194(q,dt){
 const m=q.live.beacon,t=Math.min(q.total,q.elapsed+dt*(m.speed191||1));
 if(!dt||m.finish191||q.live.finish171||!q.elapsed||q.elapsed>=q.total||!rate)return t;
 const a=m.air100,ad=m.spot208,i=ad?'ad'+ad.at:Math.floor(beat192(m));
 if(!Sound.speaking194(m,i))return t;
 // Cue end on the *program* timeline. A station's program and ad clocks
 // coincide only before the first break. Include completed spots exactly once.
 let edge;
 if(ad)edge=(ad.at+ad.length)/a.seconds208;
 else{
  edge=m.clock192?.[i+1]??(i+1)/m.beats69;
  if(a){
   let seconds=edge*m.seconds191;
   for(const b of a.breaks208)if(b.boundary<=i)seconds+=b.length;
   edge=seconds/a.seconds208
  }
 }
 const limit=q.total*(edge-m.start)/(1-m.start);
 if(t<limit)return t;
 // speechTick133 ends a failed audio node as well as normal PCM and OS
 // utterances. Keep a final fail-safe for a suspended browser audio clock.
 if(m.holdBeat194!==i){m.holdBeat194=i;m.hold194=0}
 m.hold194+=dt;
 return m.hold194<12.3?Math.max(q.elapsed,limit-.0001):t
}
