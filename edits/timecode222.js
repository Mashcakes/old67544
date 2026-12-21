// Lock both the stock score and a player's Roomtone placement to the
// content clock. Keep the swing on odd sixteenths. The renderer schedules
// only future attacks; a slow frame must not play all the skipped notes.
let sync222=null;
function timecode222(m,d,t,speed){
 const seconds=m.at*m.seconds191,sec=15/d.bpm,swing=d.swing*.01;
 const at=i=>(i+(i%2)*swing)*sec,pair=2*Math.floor(seconds/(2*sec));
 const current=pair+Number(seconds>=at(pair+1));
 const reset=sync222?.reel!==m||sync222.revision!==m.revision210||sync222.speed!==speed;
 if(reset||beat<current||beat>current+4){
  sync222={reel:m,revision:m.revision210,speed};
  beat=current+Number(seconds-at(current)>Math.min(.078,sec*.56));
  next=0
 }
 const target=t+Math.max(0,(at(beat)-seconds)/speed);
 // A tiny correction for normal frame jitter, but a hard relock for a
 // paused line, return from a commercial, or a jump along the timeline.
 next=next<t-.018||abs(target-next)>.057?target:mix(next,target,.22)
}
