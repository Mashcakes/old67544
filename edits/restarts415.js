// During a stoppage the same ball remains with a real player or official.
// Local field coordinates below are converted exactly once by the renderer.
const reset415=(id,v)=>!!v&&!v.lost&&(id==='pitch'&&v.points||id==='icePark'&&v.text!=='Wide of the net');
function call415(s){
 const v=s.play,id=s.f.id,prev=s.box.plays[s.index-1];
 if(v.snap75!=null){
  if(prev&&s.at<Math.min(v.snap75*.77,3.2))s.cue=s.at<.58?'Dead ball':s.at<1.86?'Officials resetting':'Set the line';
  return
 }
 if(id==='icePark')s.judge415=true;
 if(s.done&&s.beat>.938&&!v.lost){
  s.return415=id==='court'?v.points?'Made basket · end line':'Defensive rebound':id==='pitch'?v.points?'Goal · back to midfield':v.text==='Wide of the net'?'Out · goal kick':'Keeper controls':v.points?'Goal · center ice':v.text==='Wide of the net'?'Off the boards':'Whistle · glove save'
 }else if(prev&&!prev.lost&&s.touch75===v.moves75[0]&&s.beat<s.touch75.release){
  if(id==='court'&&prev.points)s.cue='Inbound · end line';
  if(id==='pitch')s.cue=prev.points?'Center spot · kickoff':prev.text==='Wide of the net'?'Goal kick':'Keeper distribution';
  if(reset415(id,prev)&&id==='icePark')s.cue=s.beat<s.touch75.release*.73?'Skaters line up':'Face-off'
 }
}
// A down's animation beats are not equally spaced in time. Invert downClock75
// for the runners so a punt doesn't compress the whole chase into its flight.
function run415(v,t,start,finish){
 if(!(v.release75>0&&v.seconds75>v.snap75))return easeBody(portion(t,start,finish));
 const toss=v.release75,catchAt=v.kick?.846:v.style?.69:.458;
 const caught=toss+(v.kick?2.39:v.style?1.08+v.variation75*.7:.455);
 const stop=Math.max(caught+.77,v.seconds75-v.snap75-1.6);
 const elapsed=t<.245?.41*portion(t,.15,.245):t<.329?mix(.41,toss,portion(t,.245,.329)):t<catchAt?mix(toss,caught,portion(t,.329,catchAt)):mix(caught,stop,portion(t,catchAt,.886));
 const u=portion(elapsed,v.kick||v.style?.12:toss*.78,stop),ramp=.16;
 return (u<ramp?u*u/(2*ramp):u>1-ramp?1-ramp-(1-u)**2/(2*ramp):u-ramp/2)/(1-ramp)
}
// Field judge trails the end of the play. The second official works the
// next line of scrimmage. Short re-spots are carried, long ones are tossed.
const mark415=(q,x,z=0)=>({x:q.x+x,z:q.z+z});
function crew415(s,i,q,goal,gait=0,grip=0,bend=0){
 (s.crew415??=[])[i]={...q,y:s.f.id==='icePark'?.09:yard368(s.f.id),gait,yaw:angle(q,goal),grip368:grip,snap368:bend,pose:''}
}
function preSnap415(s,ready,rest,previous){
 const v=s.play,d=dist(ready,rest),relay=d>5.7,span=Math.min(v.snap75*.78,1.18+d/(relay?10:3.38)),t=s.at;
 const lift=portion(t,.17,.61),place=portion(t,span-.4,span),flight=portion(t,.61,span-.4);
 const from={...rest,y:1.13},to={...ready,y:1.13};
 const travel=pass63(from,to,relay?flight:easeBody(flight),relay?Math.min(4.7,d*.097):0);
 const ball=!previous||t>=span?{...ready,spotted368:true}:t<.61?pass63(rest,from,easeBody(lift)):t>span-.4?pass63(to,ready,easeBody(place)):travel;
 const open=easeBody(portion(t,span,v.snap75*.96)),go=easeBody(portion(t,relay?.78:span,v.snap75*.96));
 const entry=previous?mark415(rest,-.384):mark415(ready,-4),entry2=mark415(ready,.398);
 const a=mark415(ready,-4.78,-2.19*v.dir),b=mark415(ready,5.27,2.76*v.dir);
 const left=relay?entry:previous?mark415(travel,-.384):entry;
 const right=relay?entry2:mark415(ready,2.42);
 const f=pass63(left,a,go),g=pass63(right,b,open);
 crew415(s,0,f,go>0&&go<1?a:ball,go>0&&go<1?.8:!relay&&flight>0&&flight<1?.6:0,previous?1-portion(t,relay?.61:span-.16,relay?.77:span):0,previous?1-lift+(!relay?place*(1-go):0):0);
 crew415(s,1,g,open>0&&open<1?b:ball,open>0&&open<1?.7:0,relay?portion(flight,.87,1)*(1-place):0,relay?place*(1-open):0);
 return ball
}
function running415(s,raw){
 const id=s.f.id,v=s.play,ready=spot368(id,v),next=s.box.plays[s.index+1],rest=(v.end75??=grid368(id,v,1,raw(v,1,0,0),raw,0,0)).ball;
 const spot=next?spot368(id,next):rest,motion=portion(s.at,v.snap75,v.seconds75);
 const point=mark415(rest,-.384),other=mark415(spot,dist(spot,rest)>5.7?.398:2.42);
 for(const i of [0,1]){
  const f=i?mark415(ready,5.27,2.76*v.dir):mark415(ready,-4.78,-2.19*v.dir);
  const goal=i?other:point,k=easeBody(motion),a=pass63(f,goal,k);
  a.x+=(i?1:-1)*2.21*sin(PI*k);
  crew415(s,i,a,k>.965?rest:goal,sin(PI*k)*.92,0,i?0:portion(motion,.88,1))
 }
}
const dot415=v=>({x:v.points?0:12.1*v.dir,z:v.points?0:v.wide*5.15});
const glove415=v=>({x:20.59*v.dir,z:v.wide*(v.points?-.73:1.1)});
const official415=v=>({x:glove415(v).x-.31*v.dir,z:glove415(v).z+.355});
function route415(s,t,teams){
 const {play:v,index}=s,prev=s.box.plays[index-1],id=s.f.id,court=id==='court',ice=id==='icePark',d=v.dir;
 const guide=(a,x,z,k)=>{
  a.fx=mix(a.fx,x,k);a.fz=mix(a.fz,z,k);a.x=L[id].x+a.fx;a.z=L[id].z+a.fz
 };
 if(t>.89&&!v.lost){
  const side=teams[1-v.side],keeper=side.at(-1),u=easeBody(portion(t,.89,.955));
  if(court){
   const a=side[2];
   if(v.points){const out=easeBody(portion(t,.961,1));guide(a,d*mix(13.196,14.34,out),v.wide*.276*out,u);a.catch68=sin(PI*portion(t,.923,.975))}
   else {a.lift68=.336*sin(PI*portion(t,.921,.976));a.raise68=sin(PI*portion(t,.91,.985))}
  }else if(ice){
   if(reset415(id,v)){const a=glove415(v);guide(keeper,a.x+d*.53,a.z,u)}
   else guide(side[2],d*18.75,v.wide*6.74,easeBody(portion(t,.89,1)))
  }else if(v.points||v.text==='Wide of the net'){
   const out=easeBody(portion(t,.951,1));guide(keeper,d*mix(18.78,v.points?17.47:15.89,out),v.wide*mix(v.points?1.77:4.32,v.points?1.01:2.48,out),easeBody(portion(t,.89,.948)))
  }
 }
 if(!prev||prev.lost)return;
 const first=v.moves75?.[0],release=first?.release??.07;
 // The inbounder stays behind the line until release, then trails the play.
 // Do not pull them across half the court to rejoin the formation in one beat.
 if(court){
  if(prev.points&&t<.89){
   const a=teams[v.side][2],x=-d*14.34,z=prev.wide*.276;
   const elapsed=(Math.min(t,.755)-release)*v.drive75/.755+portion(t,.755,.818)*(v.fire75-v.drive75)+portion(t,.818,.89)*(v.result75-v.fire75);
   const reach=6.25*Math.max(0,elapsed-.18*(1-Math.exp(-Math.max(0,elapsed)/.18)));
   guide(a,x,z,cl(1-reach/Math.max(.01,Math.hypot(x-a.fx,z-a.fz)),0,1)*(1-easeBody(portion(t,.818,.89))))
  }
  return
 }
 if(t>.57)return;
 const hold=1-easeBody(portion(t,release,release+.126));
 if(id==='pitch'&&prev.text==='Wide of the net')guide(teams[v.side].at(-1),-d*15.89,prev.wide*2.48,hold);
 if(id==='pitch'&&prev.points)guide(teams[v.side].at(-1),-d*17.47,prev.wide*1.01,1-easeBody(portion(t,.015,.174)));
 if(ice){
  if(!reset415(id,prev))guide(teams[v.side][2],-d*18.75,prev.wide*6.74,1-easeBody(portion(t,0,.156)));
  else {const g=glove415(prev);guide(teams[v.side].at(-1),g.x-d*.53,g.z,1-easeBody(portion(t,0,.16)))}
 }
 if(!reset415(id,prev))return;
 const spot=dot415(prev),join=easeBody(portion(t,0,.65*release));
 for(const [team,row] of teams.entries())for(const [i,a] of row.entries()){
  if(i===row.length-1)continue;
  const sign=team===v.side?-d:d,z=i?(i%2?1:-1)*(i<3?3.5:5.87):0;
  const x=sign*(i?i<=2?3.31:6.49:team===v.side?ice?.94:.39:ice?.94:4.13);
  guide(a,spot.x+x,cl(spot.z+z,-9.92,9.92),join*(1-easeBody(portion(t,release,release+.152))))
 }
}
function return415(s,teams,end,carry,level){
 const {play:v,beat:t}=s,id=s.f.id,ice=id==='icePark',d=v.dir,row=teams[1-v.side],g=row.at(-1);
 if(id==='court'){
  const a=row[2];
  if(!v.points){
   const dest=carry(a,level+.81*sin(PI*portion(t,.91,.999)),-d);
   return pass63(end,dest,portion(t,.89,.955),.54)
  }
  const low={...end,y:.26};
  if(t<.936)return pass63(end,low,portion(t,.89,.936)**2);
  return pass63(low,carry(a,level,-d),portion(t,.936,.966),.214)
 }
 if(ice&&!reset415(id,v)){
  const carom={x:23.73*d,y:level,z:4.62*v.wide};
  return t<.915?pass63(end,carom,portion(t,.89,.915),.021):pass63(carom,carry(row[2],level,-d),easeBody(portion(t,.915,1)),.015)
 }
 const wide=v.text==='Wide of the net',k=easeBody(portion(t,.945,1));
 const hold=ice?{...glove415(v),y:1.08}:carry(g,v.points?1.09:mix(1.08,level,k),-d);
 if(!ice&&t>.939)s.returnGrip415=[g,portion(t,.939,.956)*(v.points?1:1-k)];
 if(!wide&&!v.points&&!ice)return pass63(end,hold,easeBody(portion(t,.89,.925)));
 if(!wide&&!v.points)return pass63(end,hold,easeBody(portion(t,.89,.958)));
 const dead={x:d*(ice?22.44:18.48),z:v.wide*(wide?4.32:ice?.87:1.77),y:level};
 if(t<.923)return pass63(end,dead,portion(t,.89,.923),.048);
 return pass63(dead,hold,easeBody(portion(t,.923,.958)),.032)
}
function inbound415(s,teams,level){
 const {touch75:q,play:v,index,beat:t}=s,id=s.f.id,prev=s.box.plays[index-1];
 if(!prev||prev.lost)return;
 const a=teams[v.side][q.from],u=portion(t,0,q.release);
 if(id==='court'&&prev.points||id==='pitch'&&prev.text==='Wide of the net')return {x:a.fx+v.dir*.39+(id==='court'?v.dir*.005:0),y:level,z:a.fz};
 if(!reset415(id,prev))return;
 const dot=dot415(prev),end={...dot,y:level};
 if(id==='pitch')return pass63({x:-17.08*v.dir,z:prev.wide*1.01,y:1.09},end,portion(u,.04,.637),1.26);
 const to={...dot,y:.98};
 if(u<.81)return pass63({...glove415(prev),y:1.08},to,easeBody(portion(u,.024,.77)));
 return pass63(to,end,portion(u,.81,.92)**2)
}
function goalJudge415(s,frame){
 const {play:v,index,beat:t}=s,prev=s.box.plays[index-1],id=s.f.id,ball=frame.ball;
 const line=x=>({x:15.48*x,z:-8.66}),atEnd=v=>reset415(id,v)?official415(v):line(v.dir);
 const from=prev?atEnd(prev):line(-v.dir),dest=atEnd(v),start=reset415(id,prev),q=v.moves75[0];
 let pt,grip=0;
 if(start&&t<q.release){
  const u=portion(t,0,q.release),drop=dot415(prev);pt=pass63(from,{x:drop.x,z:drop.z+.49},easeBody(portion(u,.024,.77)));grip=1-portion(u,.81,.925)
 }else{
  const a=start?dot415(prev):from,k=easeBody(portion(t,start?q.release:0,.69));
  pt=pass63({...a,z:a.z+(start?.49:0)},line(v.dir),k);
  pt=pass63(pt,dest,easeBody(portion(t,.652,.996)));
  if(reset415(id,v))grip=portion(t,.963,1)
 }
 const pos=worldField(id,pt.x,pt.z);crew415(s,0,pos,ball,grip>.9?.12:.49,grip)
}
const officialFaces415=new WeakMap();
function drawCrew415(s,cast,ball){
 if(!s.crew415)return;
 let faces=officialFaces415.get(cast);
 if(!faces){faces=[0,1].map(i=>{const f=cast[i][3];return {...f,look:61,hair:0,age:34+i*7,shades:false,pal:{...f.pal,shirt:'#ecefe9',pants:'#182032'}}});officialFaces415.set(cast,faces)}
 for(const [i,a] of s.crew415.entries()){
  if(glReady&&!inPlay68(a))continue;
  const f=faces[i],r=athlete68(f,s,a,ball,0,i+1,false),sc=f.height||1;
  tr(a.x,a.z,r.yaw,a.y);
  for(const k of [-1,1])for(const j of [-1,0,1])box(j*.125,.971*sc,k*.151,.055,.394*sc,.024,'#19202c');
  oval(0,1.763*sc,-.014,.175,.079,.194,i?'#fffdf0':'#171925',9);
  if(s.f.id==='icePark')for(const k of [-1,1])box(k*.13,.04,0,.044,.068,.338,'#828da1')
 }
 tr()
}
function fieldReturn415(foul,sign,defense,i,t,land,mound,ball){
 if(t<(foul?.676:.771))return ball;
 const a=defense[foul?5:i],u=easeBody(portion(t,.676,.809));
 if(foul){
  const x=mix(0,sign*5.68,u),z=mix(14.33,16.48,u);
  a.x+=x-a.fx;a.z+=z-a.fz;a.fx=x;a.fz=z;a.gait=sin(PI*u)*.91;
  if(t<.809){const k=portion(t,.676,.809);return {x:sign*mix(7.84,5.86,1-(1-k)**2),z:mix(17.76,16.23,1-(1-k)**2),y:.177+.52*abs(sin(2*PI*k))*(1-k)}}
 }
 const k=portion(t,foul?.809:.771,.856),to={x:a.fx+(foul?.18*sign:0),y:1.24,z:a.fz-(foul?.25:0)};
 a.snap368=1-k;a.release68=sin(PI*portion(t,.831,.88));
 if(t<.856)return pass63(foul?{...to,y:.177}:{...land,y:.18},to,easeBody(k));
 return pass63(to,mound,portion(t,.856,1),foul?1.04:2.39)
}