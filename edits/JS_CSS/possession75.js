// Plan a passing sequence against moving opponents. Evaluate the actual
// passing lanes at reception, prefer open teammates, support a back pass
// under pressure and avoid sending every possession down the same wing.
function plays75(s){
 const {play:v,d,index}=s,id=s.f.id,hoop=id==='court',ice=id==='icePark',end=d.count-Number(!hoop);
 const r=rng((s.f.seed^Math.imul(index+39,219737))>>>0);r();
 const n=cl(Math.round(v.drive75/r(hoop?2.03:ice?2.89:3.54,hoop?3.66:ice?4.58:5.62)),2,15);
 const weight=Array.from({length:n},()=>r(.65,1.28)),unit=.755/weight.reduce((a,b)=>a+b,0);
 const prev=s.box.plays[index-1];let from=!prev||prev.lost?0:hoop?2:d.count-1,older=-1,time=0;
 const calls=[];
 for(let j=0;j<n;j++){
  const begin=time,last=j===n-1,stolen=last&&v.lost;
  time=last?.755:begin+weight[j]*unit;
  const teams=shape75(s,time),ours=teams[v.side],theirs=teams[1-v.side],a=ours[from];
  let best=-1e6,to=0;
  if(!last)for(let i=0;i<end;i++){
   if(from===i||!i&&j===n-2)continue;
   const b=ours[i],dx=b.fx-a.fx,dz=b.fz-a.fz,sq=dx*dx+dz*dz;
   let space=6,lane=4;
   for(const o of theirs){
    const t=cl(((o.fx-a.fx)*dx+(o.fz-a.fz)*dz)/(sq+.01),.19,.9);
    space=Math.min(space,dist(o,b));lane=Math.min(lane,Math.hypot(o.fx-a.fx-t*dx,o.fz-a.fz-t*dz))
   }
   const advance=(v.dir*dx)*.077,wings=abs(b.fz)/d.area[1],goal=j===n-2;
   const score=r(-1.2,1.2)+advance+space*.326+lane*.531+(v.style?1:-1)*wings*(goal?3:.83)-(older===i?1.47:0)-Math.max(0,Math.sqrt(sq)-d.area[0])*.31;
   if(score>best){best=score;to=i}
  }
  const b=stolen?theirs[0]:ours[to],range=dist(a,b),high=!hoop&&!ice&&v.style&&last;
  const flight=cl((.17+range/(high?10:hoop?13.8:ice?18.3:12.7))*.755/v.drive75,(time-begin)*.112,(time-begin)*.63);
  let close=0;
  for(let i=1;i<end;i++)if(dist(a,theirs[i])<dist(a,theirs[close]))close=i;
  const across=abs(b.fz-a.fz)>d.area[1]*.96,back=v.dir*(b.fx-a.fx)<-3.3;
  const cue=hoop?(across?'Skip pass':back?'Reset at the top':b.fz*v.wide>3?'Swing to the wing':'Give and go'):ice?(across?'Cross-ice pass':back?'Cycle back':'Tape to tape'):high?'Cross into the box':across?'Switching wings':back?'Back to the defense':older===to?'One-two':'Through the lines';
  calls.push({from,to,close,begin,release:time-flight,end:time,stolen,cue,high,curve:r(-1,1),rise:hoop?cl(range*.049,.17,.98):ice?.027:high?2.1:range>12?.345:.066});
  older=from;from=to
 }
 return calls
}
function fieldClock75(s){
 const {play:v,at}=s,id=s.f.id,hoop=id==='court',ice=id==='icePark';
 const beat=s.beat=at<v.drive75?.755*at/v.drive75:at<v.fire75?.755+.063*portion(at,v.drive75,v.fire75):at<v.result75?.818+.072*portion(at,v.fire75,v.result75):.89+.11*portion(at,v.result75,v.seconds75);
 s.done=v.lost?beat>=.755:beat>=.89;
 const list=v.moves75??=plays75(s),leg=list.find(l=>l.end>beat);
 s.touch75=leg;
 const suffix=hoop?' · '+Math.max(1,Math.ceil(24-at))+'s':'';
 if(leg){
  const initial=!s.index&&at<1.67;
  const work=hoop?v.guard?'Screen at the arc':'Cutting inside':ice?v.guard?'Working the boards':'Forecheck':v.guard?'Marking the wings':'High press';
  s.cue=(initial?hoop?'Tipoff':ice?'Face-off':'Kickoff':beat>leg.release?leg.cue:leg===list[0]?hoop?'Pushing upcourt':ice?'Breaking out':'Playing out from the back':work)+suffix
 }else s.cue=beat<.818?s.d.options[0][v.style]:hoop?'Shot in the air':ice?'Shot on net':'Going for goal'
}
function react75(s,teams,leg,t,hoop,ice){
 const v=s.play,side=v.side,attack=teams[side],defense=teams[1-side],a=attack[leg.from],b=leg.stolen?defense[0]:attack[leg.to];
 const k=portion(t,leg.begin,leg.end),wave=sin(PI*k)**2,amount=hoop?.78:ice?1.78:1.21;
 const run=wave*amount*cl((leg.end-leg.begin)*v.drive75*.424,.4,1);
 // A cut by the receiver, and the nearest defender closing the lane.
 if(leg.to!==leg.from||leg.stolen){b.fx+=v.dir*run;b.fz+=leg.curve*run}
 const marker=defense[leg.close],dx=a.fx+v.dir*1.21-marker.fx,dz=a.fz-marker.fz;
 const pressure=run*(v.guard?.69:1.38)/Math.max(1.55,Math.hypot(dx,dz));marker.fx+=dx*pressure;marker.fz+=dz*pressure;
 if(!hoop&&leg.from===attack.length-1)return;
 a.fz-=leg.curve*run*.63;
 if(v.guard)a.fx+=v.dir*run*.41
}
function passBall75(s,teams,ux,uz,carry,level){
 const {touch75:q,play:v,beat:t}=s,id=s.f.id,hoop=id==='court',ice=id==='icePark';
 const a=teams[v.side][q.from],out=q.stolen?1-v.side:v.side,b=teams[out][q.to];
 const hold=portion(t,q.begin,q.release),step=portion(t,q.release,q.end);
 const flight=(q.release-q.begin)*v.drive75/.755,cycle=Math.round(flight*(hoop?1.96:2.51));
 a.release68=sin(PI*portion(t,q.release-.022,q.release+.022));a.control68=1-easeBody(step);
 b.catch68=sin(PI*portion(step,.36,1));
 if(t<q.release){
  const ball=carry(a),phase=PI*hold*Math.max(1,cycle),toe=sin(PI*hold);
  if(hoop)ball.y-=.856*abs(sin(phase));
  else {ball.x+=v.dir*.209*toe;ball.z+=.213*toe*sin(phase);ball.y+=(ice?.006:.045)*toe*abs(sin(phase))}
  return ball
 }
 // Fixed contact points, not a ball magnetically following the two players
 // throughout the flight. The same pass can be sampled at any frame rate.
 const key=ux+'|'+uz;
 if(q.key!==key){
  const start=shape75(s,q.release,ux,uz,q)[v.side][q.from],end=shape75(s,q.end,ux,uz)[out][q.to];
  q.p=carry(start);q.q=carry(end,level,q.stolen?-v.dir:v.dir);q.key=key
 }
 const ball=pass63(q.p,q.q,step,q.rise);ball.z+=step*(1-step)*q.curve*(q.high?3.25:.529);
 return ball
}
function strike75(s,ux,uz,shot){
 const v=s.play;if(v.lost)return shot;
 if(!v.strike75||ux!==v.sx75||uz!==v.sz75){v.sx75=ux;v.sz75=uz;v.strike75=shape75(s,.818,ux,uz)[v.side][0]}
 return v.strike75
}