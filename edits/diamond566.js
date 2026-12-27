// Local metres, seconds, a single deterministic result per pitch. The
// animation clock may leave time between deliveries, never extra hang time.
const floor566=.19;
function clock566(p){
 const delivery=Math.min(p.sec75*.383,4.35),contact=delivery+Math.min(p.sec75*.16,p.flight75);
 const length=({ 'Foul ball':4.14,'Fly out':4.95,'Ground out':5.05,Single:4.86,Double:5.16,Triple:5.16,'Home run':5.9 })[p.label]||2.43;
 const scale=cl((p.sec75*.964-contact-.015)/length,.1,1);
 return {delivery,contact,length,scale}
}
function afterContact566(p,dt){
 const {length,scale}=clock566(p),t=dt/scale;
 if(t>=length)return p.end?'Batter change':'Pitcher set';
 if(t>length-1.04)return 'Back to the mound';
 if(p.label==='Ground out')return t<1.63?'Ground ball':'Throw to first';
 if(p.label==='Foul ball')return t<1.4?'Foul ball':'Catcher retrieves';
 if(p.label==='Home run')return t<3.51?'Over the fence':'New ball';
 if(p.take)return 'Taken at the plate';return p.label
}
const toss566=(start,end,elapsed,span)=>pass63(start,end,cl(elapsed/span,0,1),1.22625*span*span);
function move566(a,x,z){a.x+=x-a.fx;a.z+=z-a.fz;a.fx=x;a.fz=z}
function glove566(a,q,k=1){
 a.grip368=k;
 const d=Math.hypot(q.x-a.fx,q.z-a.fz);
 if(d>.02)a.face368=Math.atan2(q.x-a.fx,a.fz-q.z);
 if(q.y<.87)a.snap368=Math.max(a.snap368||0,k*easeBody(portion(.89-q.y,0,.54)));
 return q
}
// Two diminishing skips. Horizontal speed falls on contact with the dirt;
// a fielder comes to that spot, rather than pulling it out of the air.
function skip566(from,to,u,duration){
 const first=.48,mid=.789;
 const before=u<first,a=before?0:u<mid?first:mid,b=before?first:u<mid?mid:1;
 const t=portion(u,a,b),q=pass63(from,to,u*(1.46-.46*u));
 q.y=mix(before?from.y:floor566,floor566,t)+4.905*((b-a)*duration)**2*t*(1-t);
 return q
}
function bat566(a,p,t,time){
 if(!a.atPlate||time>.185)return;
 const take=p.take,sw=take?0:cl((t-.405)*11.5,-1,1),w=take?0:t<=.405?easeBody(portion(t,.292,.405)):1-easeBody(portion(time,0,.185));
 const hand={x:a.x+.312,y:1.26-.14*w,z:a.z+sw*.145};
 const tip={x:hand.x+mix(.11,.84,w),y:hand.y+mix(.746,-.01,w),z:hand.z+sw*.48-.15*(1-w)};
 a.bat566={hand,tip};a.face368=1.29
}
function mitt566(a,r,field,i,sc){
 if(a.bat566){
  tr();const {hand:h,tip:b}=a.bat566;
  link([h.x,h.y,h.z],[b.x,b.y,b.z],.033,'#d99e5b',.076,8);
  oval(h.x,h.y,h.z,.049,.044,.045,'#673933',6)
 }else if(field&&a.grip368>.5&&r.target368){
  const [x,y,z]=r.target368;
  if(Math.hypot(x,z)<.75){
   oval(x*sc-.096,y*sc,z*sc+.024,i===5?.127:.112,.143,.09,'#854829',7);
   oval(x*sc-.108,y*sc+.019,z*sc-.026,.09,.104,.066,'#ab7046',6)
  }
 }
 tr()
}
function play566(teams,v,p,t,layout){
 const {fly,hit,ground,foul,dead,hitSide:sign,landing,fielder,field}=layout;
 const defense=teams[1-v.side],pitcher=defense[0],catcher=defense[5],first=defense[1];
 const {contact,length,scale}=clock566(p),time=portion(t,.405,1)*(p.sec75*.964-contact)/scale;
 const done=(q,phase,old)=>{
  const ball=worldField('diamonds',q.x,q.z,q.y);ball.phase566=phase;
  if(old)ball.loose368=[worldField('diamonds',old.x,old.z,old.y),coords566(ball)];
  return {teams,ball}
 };
 const set={x:-.13,z:.38,y:1.31},release={x:-.219,z:.55*sin(PI*portion(.179,.076,.275))+.48,y:1.559};
 const plate={x:p.label==='Ball'||p.label==='Walk'?sign*.368:0,z:13,y:1.12};
 const received={x:plate.x,z:13.974,y:1.08};
 if(ground&&time>0){const u=easeBody(portion(time,0,2.1));move566(first,mix(first.fx,12.85,u),mix(first.fz,.3,u))}
 bat566(teams[v.side][p.batter],p,t,time);
 if(t<.179){
  const wind=sin(PI*portion(t,.016,.179)),send=easeBody(portion(t,.115,.179));
  const q=pass63({...set,z:pitcher.fz+.38-.38*wind,x:-.13-.187*wind,y:1.31+.31*wind},release,send);
  pitcher.grip368=1;pitcher.face368=PI;return done(q,'set')
 }
 if(t<=.405){
  const u=portion(t,.179,.405),q=toss566(release,plate,u*p.flight75,p.flight75);
  q.x+=p.bend75*4*u*(1-u);q.y+=(p.fall75-.12)*4*u*(1-u);
  pitcher.grip368=1-portion(u,0,.048);return done(q,'pitch')
 }
 let arm=catcher,origin=received,throwTime=.957,old;
 if(hit===4){
  const land={x:landing.x,z:landing.z-4.66,y:floor566};old=land;
  if(time<3.48)return done(toss566(plate,land,time,3.12),'fence');
  origin={x:0,z:13.966,y:mix(.914,1.19,easeBody(portion(time,3.48,3.92)))}
 }else if(dead&&!foul){
  const d=.085;
  if(time<d){const q=toss566(plate,received,time,d);if(time>d*.6)glove566(catcher,q,portion(time,d*.6,d));return done(q,'catch')}
 }else{
  const i=foul?5:fielder,runner=defense[i],start=field[i],arrive=fly?2.67:ground?1.69:foul?1.96:2.34;
  const q=foul?{x:sign*6.2,z:16.2,y:floor566}:{...landing,y:fly?1.347:floor566};
  const gather=fly?0:.51,up={...q,y:fly?q.y:1.18};
  const toward=foul?-.34:.36,k=easeBody(portion(time,0,arrive-.055));
  move566(runner,mix(start[0],q.x,k),mix(start[1],q.z-toward,k));runner.gait=.966*Math.sin(PI*k);
  if(time<arrive){
   const b=fly?toss566(plate,q,time,arrive):skip566(plate,q,time/arrive,arrive);
   runner.snap368=fly?0:easeBody(portion(time,arrive-.48,arrive));
   if(dist(q,b)<.49)glove566(runner,b,1-dist(q,b)/.49);
   return done(b,fly?'fly':'infield')
  }
  runner.face368=foul?0:PI;
  if(time<arrive+gather)return done(glove566(runner,pass63(q,up,easeBody((time-arrive)/gather))),'scoop');
  if(ground){
   const relay=2.46,onBag={x:12.55,z:.23,y:1.21},sec=.62;
   if(time<relay)return done(glove566(runner,up),'field');
   if(time<relay+sec){runner.release68=sin(PI*portion(time,relay,relay+.271));first.catch68=easeBody(portion(time,relay+.22,relay+sec));return done(toss566(up,onBag,time-relay,sec),'first')}
   arm=first;origin=onBag;throwTime=.931
  }else {arm=runner;origin=up;throwTime=foul?1.015:fly?1.325:hit===1?1.12:1.58}
 }
 const send=length-throwTime;
 if(time<send)return done(glove566(arm,origin),old?'replacement':'field',old);
 if(time<length){
  const q=toss566(origin,set,time-send,throwTime);arm.release68=sin(PI*portion(time,send,send+.21));
  if(time>length-.24)pitcher.catch68=portion(time,length-.24,length);
  return done(q,'return',old)
 }
 pitcher.face368=PI;pitcher.grip368=1;
 return done(set,'set')
}
const coords566=b=>({x:b.x,z:b.z,y:b.y});
function diamond63(s){
 const cur=diamondPose63(s.play,s.pitch,s.beat),last=s.box.plays[s.index-1],side=s.play.side;
 if(s.switching<1&&last){
  const old=diamondPose63(last,last.pitches.at(-1),1),sec=s.at,end=s.play.lead75;
  const k=easeBody(portion(sec,.79,end-1.04));
  moveTeam63(cur,old,k,'diamonds',1.12);
  // Outgoing pitcher leaves the ball on the rubber. The incoming
  // pitcher bends to collect it after crossing, not before.
  const b=cur.ball,u=easeBody(portion(sec,.07,.719)),up=easeBody(portion(sec,end-.734,end-.053));
  b.y=mix(1.31,floor566,u-up);b.phase566=u<1?'place':up>0?'lift':'rubber';
  const from=cur.teams[side][0],to=cur.teams[1-side][0];
  from.face368=to.face368=PI;
  from.grip368=1-portion(sec,.71,.79);to.grip368=portion(sec,end-.886,end-.751);
  from.snap368=u*(1-easeBody(portion(sec,.71,1.17)));to.snap368=easeBody(portion(sec,end-1.24,end-.78))*(1-up);
  if(sec>1.24)delete from.face368;if(sec<end-1.27)delete to.face368;
  return cur
 }
 // Long practice slots can have a 30+ second breath. Finish changing
 // batters before the release, also for these slots.
 const change=Math.min(.325*s.pitch.sec75,3.82),seconds=s.pitchProgress*s.pitch.sec75;
 if(seconds<change&&s.pitchNo){
  const prev=diamondPose63(s.play,s.play.pitches[s.pitchNo-1],1),i=s.pitch.batter,active=cur.teams[side][i];
  const pitcher=cur.teams[1-side][0],k=easeBody(portion(seconds,0,change));
  moveTeam63(cur,prev,k,'diamonds');cur.teams[1-side][0]=pitcher;
  if(dist(active,cur.teams[side][i])<.08)cur.teams[side][i]=active
 }
 return cur
}