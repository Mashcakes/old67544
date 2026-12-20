// Frames are determined by play time, not by the viewer's frame rate.
// Adjacent plays share a boundary pose and ball position, including when
// the viewer joins late, skips a camera frame or changes viewing angle.
function sportFrame(s,ux=0,uz=0){
 if(s.positions&&s.positions.ux===ux&&s.positions.uz===uz)return s.positions;
 const frame=s.pitch?diamond63(s):s.f.id==='stadium'||s.f.id==='flagField'?downs63(s,ux,uz):flow63(s,ux,uz);
 return s.positions={...frame,ux,uz}
}
const point63=(id,x,z,y=.065,gait=0,pose='',yaw=null)=>({...worldField(id,x,z,y),fx:x,fz:z,gait,pose,yaw});
const pass63=(a,b,u,height=0)=>({x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),y:mix(a.y,b.y,u)+sin(u*PI)*height});
function moveTeam63(frame,from,k,id,arc=0){
 for(const [team,list] of frame.teams.entries())for(const [i,to] of list.entries()){
  const a=from.teams[team][i],go=dist(a,to),b=sin(k*PI),x=mix(a.fx,to.fx,k),z=mix(a.fz,to.fz,k)+arc*b*(i%2?1:-1);
  list[i]=point63(id,x,z,to.y,b*Math.min(1,go*.44),k>.95?to.pose:'',b>.14&&go>.39?angle(a,to):k<.5?a.yaw:to.yaw)
 }
 frame.ball=pass63(from.ball,frame.ball,k,Math.min(3,dist(from.ball,frame.ball)*.13));return frame
}
function flag63(v,t,ux,uz){
 const teams=[[],[]],{side,dir,wide,at,style}=v,run=easeBody(portion(t,.18,.805)),pulse=sin(PI*t);
 const from=[[at-1.6,wide*(style?10:3)],[at-4.9,0],[at-.24,0],[at-.83,-wide*13],[at-1.26,wide*16.2]];
 const to=[[v.complete?v.to:Math.min(76,at+18),wide*(style?6.65:2.45)],[at+1,-wide*2.5],[at+5.5,-wide*5.8],[at+13.2,-wide*9.4],[at+18,wide*13]];
 for(let team=0;team<2;team++)for(let i=0;i<5;i++){
  const off=side===team,me=!team&&!i;
  let x=mix(from[i][0],to[i][0],run),z=mix(from[i][1],to[i][1],run);
  if(!off){x+=i===0?mix(4.5,1.12,run):i===1?mix(6.4,1.9,run):4.55;z+=i===0?wide*mix(1.4,.51,run):i%2?-1.72:1.72}
  const fx=cl(dir*(x-40)*.834+(me?ux*.62*pulse:0),-37.45,37.45),fz=z+(me?uz*pulse:0);
  teams[team].push(point63('flagField',fx,fz,.058,sin(run*PI)*(i===1?.48:.95),t>.81&&v.td&&off?'wave':i===1&&off&&t<.39||!i&&t>.46&&t<.69?'reach':'',team?0:PI))
 }
 const loc=(a,y)=>({x:a.fx,z:a.fz,y}),center=loc(teams[side][2],.78),qb=loc(teams[side][1],1.36);
 const rec=v.complete||v.pick?loc(teams[v.pick?1-side:side][0],1.14):{x:cl(dir*((Math.min(76,at+18)-40)*.834+2.9),-37.8,37.8),z:wide*6.65,y:.21};
 const b=t<.32?pass63(center,qb,portion(t,.15,.234),.14):pass63(qb,rec,portion(t,.32,style?.681:.435),style?3.26:.34),a=teams[0][0];
 return {teams,ball:worldField('flagField',b.x,b.z,b.y),ringTarget:worldField('flagField',cl(a.fx-ux*pulse*.62+dir*1.3,-37,37),cl(a.fz-uz*pulse+wide*2.43,-19,19),.123)}
}
function downs63(s,ux,uz){
 const grid=s.f.id==='stadium',prev=s.box.plays[s.index-1],raw=(v,b,x,z)=>grid?gridironFrame({play:v,beat:b},x,z):flag63(v,b,x,z);
 const frame=raw(s.play,s.beat,ux,uz);
 if(s.u<.506&&prev){
  const old=s.handoff??=raw(prev,1,0,0),k=easeBody(portion(s.u,.012,.506));
  return moveTeam63(frame,old,k,s.f.id,.88)
 }
 return frame
}
function flow63(s,ux,uz){
 const {play:v,beat:t,d,index}=s,id=s.f.id,hoop=id==='court',ice=id==='icePark',goal=i=>!hoop&&i===d.count-1;
 const [width,depth]=d.area,prev=s.box.plays[index-1],def=1-v.side,w=v.wide,dir=v.dir,teams=[[],[]],moving=sin(PI*t);
 const roles=hoop?[[.825,.18],[.48,-.64],[.778,-.28],[.62,.672],[.265,.092]]:ice?[[.68,.172],[.48,-.715],[.63,.61],[-.016,-.35],[.103,.48]]:[[.618,.1],[.33,-.74],[.477,.723],[.094,-.2],[-.351,-.61],[-.45,.468]];
 const pose=(p,team,i)=>{
  const off=team===p.side;
  if(goal(i))return [(team?1:-1)*(width-(ice?.92:1.18)),off?0:p.wide*(p.points?-.73:1.1)];
  let [x,z]=roles[i];if(!i&&p.style&&hoop){x=.492;z=.514}
  if(!i&&p.lost)x-=hoop?.21:.419;
  if(!off){x+=i===0?.121:hoop?.12:ice?.17:.205;z=z*.81+(i%2?-.063:.092)}
  if(i===1&&off&&p.style&&!hoop)z=-.84;
  if(hoop&&!off&&i===2){x=.881;z=-.142}
  return [p.dir*width*cl(x,-.92,.94),p.wide*depth*cl(z+p.zone*.186,-.87,.87)]
 };
 for(let team=0;team<2;team++)for(let i=0;i<d.count;i++){
  const a=prev?pose(prev,team,i):[(team?1:-1)*(goal(i)?width-1:width*(i?(i%3)*.178+.31:.09)),(!i||goal(i)?0:(i%2?-1:1)*(i<3?.33:.71))*depth];
  const b=pose(v,team,i),off=team===v.side,trail=(i*3+team)%5,k=easeBody(portion(t,.012+trail*.024,.627+trail*.043)),lane=sin(k*PI),beat=(hoop?2:ice?3:4)*PI*t+i*1.29+v.zone*3;
  const me=i===0&&team===0,m=goal(i)?.16:1;
  let x=mix(a[0],b[0],k)+m*moving*(sin(beat)*1.055+dir*(i%3-1)*.361)+(me?ux*moving*.74:0);
  const laneZ=((i*2+1)%(d.count-Number(!hoop))-(d.count-1-Number(!hoop))*.5)*(hoop?2.61:3.05)+(team?1:-1)*.77;
  let z=mix(mix(a[1],b[1],k),laneZ,goal(i)?0:lane*.83)+m*moving*cos(beat)*.84+(me?uz*moving*.76:0);
  if(goal(i)&&!off)z+=w*.66*sin(PI*portion(t,.697,.96));
  const facing=Math.atan2((b[0]-a[0])*lane+dir*(off?1:-1)*1.12,(a[1]-b[1])*lane);
  const gait=Math.min(.97,(Math.hypot(b[0]-a[0],b[1]-a[1])*.061*lane+.25*moving)*m)*(ice?.61:1);
  teams[team].push(point63(id,cl(x,1-width,width-1),cl(z,.55-depth,depth-.55),ice?.093:.067,gait,goal(i)&&t>.81?'reach':v.points&&t>.935&&off?'wave':'',facing))
 }
 const list=teams.flat();for(let i=0;i<list.length;i++)for(let j=0;j<i;j++){
  const a=list[i],b=list[j],gap=dist(a,b);if(gap>=1.04)continue;
  const shift=(1.04-gap)*.51*(a.fz<b.fz?-1:1);a.fz=cl(a.fz+shift,.52-depth,depth-.52);b.fz=cl(b.fz-shift,.52-depth,depth-.52);a.z=L[id].z+a.fz;b.z=L[id].z+b.fz
 }
 const reach=hoop?.36:ice?.84:.32,level=ice?.16:hoop?1.12:.278,drop=hoop?2:d.count-1;
 const carry=(a,h=level,sign=dir)=>({x:a.fx+sign*reach,z:a.fz,y:h});
 const order=hoop?[prev?.lost||!prev?0:drop,1,v.style?2:3,1,0]:ice?[prev?.lost||!prev?0:drop,4,3,1,2,v.style?1:3,0]:[prev?.lost||!prev?0:drop,5,4,3,2,3,4,1,v.style?2:3,0];
 const n=cl(t/.755*(order.length-1),0,order.length-1.000001),j=Math.floor(n),k=n-j,a=teams[v.side][order[j]],b=teams[v.side][order[j+1]];
 const step=portion(k,.69,1),stolen=v.lost&&j===order.length-2;
 const h=hoop?1.12-.85*abs(sin(PI*3*portion(k,.025,.68))):level;
 let ball=pass63(carry(a,h),stolen?carry(teams[def][0],level,-dir):carry(b),step,hoop?.53:ice?.027:v.style&&j===order.length-2?1.8:.226);
 if(hoop&&t<.755){if(k<.7)a.pose='reach';else b.pose='reach'}
 if(t>=.755){
  const shot=teams[v.side][0],guard=teams[def].at(-1),miss=v.text==='Wide of the net';
  const start=carry(shot,hoop?mix(level,1.83,portion(t,.775,.818)):level),end=hoop?{x:dir*14.32,z:v.points?0:w*.44,y:3.11}:v.points||miss?{x:dir*(width+.34),z:w*(miss?(ice?3:4.1):ice?.88:1.77),y:ice?.214:.61}:carry(guard,ice?.2:1.12,-dir);
  ball=v.lost?carry(teams[def][0],level,-dir):pass63(start,end,portion(t,.818,.89),hoop?v.style?2.78:1.56:ice?.085:v.style?1.19:.34);
  if(hoop&&!v.lost&&t<.87)shot.pose='hands';
  if(t>.89&&!v.lost){const dest=carry(teams[def][drop],level,-dir);
   if(hoop&&v.points){const low={...end,y:.27};ball=t<.936?pass63(end,low,portion(t,.89,.936)):pass63(low,dest,portion(t,.936,1),.42)}
   else ball=pass63(end,dest,portion(t,.89,1),hoop?.69:.034)
  }
 }
 const spot=teams[0][0],ringTarget=worldField(id,cl(spot.fx-ux*moving*.74+dir*1.2,1-width,width-1),cl(spot.fz-uz*moving*.76+w*2.45,.71-depth,depth-.71),.124);
 return {teams,ball:worldField(id,ball.x,ball.z,ball.y),ringTarget}
}