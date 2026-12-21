function timePitches75(v,r){
 const pitches=v.pitches,span=v.to63-v.from63;
 v.lead75=v.i?Math.min(span*.12,13):1.28;
 let weight=0;
 for(const p of pitches){
  const high=p.balls===3,hard=r()<(high?.75:.436),curve=!hard&&r()<.52;
  p.type75=hard?'Fastball':curve?'Curveball':'Changeup';
  p.bend75=(r()<.5?1:-1)*(hard?.058:curve?.3:.134);p.fall75=hard?.066:curve?.284:.119;
  p.flight75=hard?.445:curve?.592:.554;
  p.units75=r(.86,1.28)*(p.label==='Home run'?2.09:p.end&&!p.take?1.45:1);weight+=p.units75
 }
 let at=v.lead75;
 for(const p of pitches){p.from75=at;p.sec75=(span-v.lead75)*p.units75/weight;at+=p.sec75}
}
function plate75(s){
 const {play:v,at}=s,dead=at<v.lead75;
 let pitchNo=0;while(pitchNo+1<v.pitches.length&&v.pitches[pitchNo+1].from75<=at)pitchNo++;
 const rec=v.pitches[pitchNo],bat=rec.bat,result=v.swings[bat],dt=Math.max(0,at-rec.from75),k=cl(dt/rec.sec75,0,1);
 const delivery=Math.min(rec.sec75*.383,4.35),contact=delivery+Math.min(rec.sec75*.16,rec.flight75);
 const beat=dt<delivery?.179*dt/delivery:dt<contact?.179+.226*portion(dt,delivery,contact):.405+.595*portion(dt,contact,rec.sec75*.964);
 const done=beat>=(rec.take||rec.label==='Strikeout'||rec.label==='Swinging strike'?.46:rec.label==='Ground out'?.85:.78);
 const scored=rec.end&&done?result:rec,score=[...v.before];score[v.side]+=scored.runs;
 const count=(done&&!rec.end?rec.bs:rec.balls)+'–'+(done&&!rec.end?rec.ss:rec.strikes);
 const timer=(v.side?'Top ':'Bottom ')+v.period;
 const cue=dead?v.i?'Change of sides':'First pitch':dt<delivery-1.36?'Batter '+(rec.batter+1)+' · Pitch '+(pitchNo+1):dt<delivery?'Windup':dt<contact+.43?rec.type75:rec.take?'Taken at the plate':rec.label==='Ground out'?'Throw to first':rec.label==='Foul ball'?'Foul ball':'Ball in play';
 return Object.assign(s,{timer,beat,bat,score,pitch:{...rec,was:rec.bases,runs:rec.end?result.runs:rec.runs},outs:scored.outs,bases:scored.bases,pitchNo,pitchProgress:k,count,cue,done,switching:at/v.lead75})
}
function fielding75(attack,defense,rec,t){
 const pitcher=defense[0],wind=sin(PI*portion(t,.016,.176)),lead=sin(PI*portion(t,.023,.414));
 pitcher.wind75=wind;pitcher.release68=sin(PI*portion(t,.148,.237));
 pitcher.lean68=.187*wind;
 const bat=attack[rec.batter];bat.lean68=-.153*sin(PI*portion(t,.184,.448));
 const adjust=(a,dx,dz)=>{a.fx+=dx;a.fz+=dz;a.x+=dx;a.z+=dz};
 for(let i=0;i<3;i++)if(rec.base[i]!=null){const a=attack[rec.base[i]];adjust(a,(i===2?1:-1)*.689*lead,(i===0?-1:1)*.689*lead)}
 for(let i=1;i<defense.length;i++){
  const a=defense[i];if(i===5){a.catch68=sin(PI*portion(t,.327,.534));continue}
  const anticipate=sin(PI*portion(t,.077,.564));adjust(a,-a.fx*.013*anticipate,(13-a.fz)*.017*anticipate)
 }
}