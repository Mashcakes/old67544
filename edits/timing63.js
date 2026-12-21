const callBy=f=>f.id==='diamonds'?.044:f.id==='flagField'||f.id==='stadium'?.368:.27;
function phaseAt(f,frac){
 const d=rules63(f),box=boxScore(f),N=box.plays.length,elapsed=cl(frac,0,.999999999)*seconds63(f);
 if(f.id==='diamonds'){
  const index=box.plays.findIndex(v=>v.to63>elapsed),play=box.plays[index<0?N-1:index],span=play.to63-play.from63,u=cl((elapsed-play.from63)/span,0,.9999999),timer=(play.side?'Top ':'Bottom ')+play.period;
  const lead=f.mode==='public'?14/span:.054,step=cl((u-lead)/(1-lead),0,.9999999)*play.pitches.length,pitchNo=Math.floor(step),k=step-pitchNo;
  const rec=play.pitches[pitchNo],bat=rec.bat,result=play.swings[bat],dead=u<lead;
  // About half a second for the pitch itself. The remaining time goes to
  // the windup, live runners, return throw and new batter, not a hard cut.
  const beat=k<.378?.179*(k/.378):k<.419?.179+.226*(k-.378)/.041:.405+.595*portion(k,.419,.885);
  const done=beat>=.78,show=rec.end&&done,scored=show?result:rec,score=[...play.before];score[play.side]+=scored.runs;
  const count=(done&&!rec.end?rec.bs:rec.balls)+'–'+(done&&!rec.end?rec.ss:rec.strikes);
  const cue=dead?play.i?'Change of sides':'First pitch coming up':k<.32?'Batter '+(rec.batter+1)+' · Pitch '+(pitchNo+1):k<.419?'Delivery':'Ball in play';
  return {f,d,box,play,index:play.i,u,beat,bat,timer,frac,score,pitch:{...rec,was:rec.bases,runs:rec.end?result.runs:rec.runs},outs:scored.outs,bases:scored.bases,pitchNo,pitchProgress:k,count,cue,done,elapsed,switching:u/lead}
 }
 const pos=cl(frac*N,0,N-.0000001),index=Math.floor(pos),u=pos-index,play=box.plays[index],grid=f.id==='stadium'||f.id==='flagField';
 const clockLeft=Math.ceil(d.mins*60*(1-mod(pos,d.turns)/d.turns)-1e-7),timer=d.label+play.period+' · '+Math.floor(clockLeft/60)+':'+String(clockLeft%60).padStart(2,'0');
 const beat=grid?portion(u,.51,.945):u,done=grid?beat>=.85:u>=.89;
 const cue=grid?u<.29?index?'Regrouping':'Opening drive':u<.573?'At the line':beat<.32?'Snap':play.kick?'Kick away':play.style?'Pass downfield':'On the run':
  u<.16?play.i?'Change of possession':f.id==='court'?'Opening possession':f.id==='icePark'?'Face-off':'Kickoff':u<.48?f.id==='icePark'?'Through the neutral zone':f.id==='court'?'Bringing it up the court':'Building from the back':u<.727?'Moving the defense':u<.822?d.options[0][play.style]:'In the scoring area';
 return {f,d,box,play,index,u,beat,timer,frac,score:done?play.after:play.before,cue,done,elapsed}
}