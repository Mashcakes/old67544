// One measured footpath from the rear step to the patient or intake.
// Staff retrace it at the head and foot, not through the side of a van.
function path432(start,end){
 const list=footPath(start,end)||[],points=[{...coords(start),at:0}];
 if(!list.length||dist(list.at(-1),end)>.005)list.push(end);
 for(let i=0;i<list.length;){
  const last=points.at(-1);let j=list.length-1;
  while(j>i&&!footSegment(last,list[j],'',.409))j--;
  const p=list[j];points.push({...coords(p),at:last.at+dist(last,p)});i=j+1
 }
 return {points,len:points.at(-1).at}
}
function onPath432(route,d){
 const ps=route.points;
 for(let i=1;i<ps.length;i++){
  const a=ps[i-1],b=ps[i];if(d>b.at)continue;
  const t=cl((d-a.at)/Math.max(.0001,b.at-a.at),0,1);
  return {x:mix(a.x,b.x,t),z:mix(a.z,b.z,t)}
 }
 return coords(ps.at(-1))
}
function teamPoint432(v,i,d){
 const f=v.foot432,{track}=f;
 if(i){
  if(d+1.26<=track.len)return onPath432(track,d+1.26);
  const u=portion(d+1.26,track.len,track.len+1.26),a=track.points.at(-1);
  return {x:mix(a.x,f.tail.x,u),z:mix(a.z,f.tail.z,u)}
 }
 if(d>1.2)return onPath432(track,d-1.2);
 const u=easeBody(d/1.2),a=f.front,b=track.points[0];return {x:mix(a.x,b.x,u),z:mix(a.z,b.z,u)}
}
function prepare432(v){
 const {q,c,a}=v;v.phase432=q.phase;
 if(!q.phase)v.rest432=Number.isFinite(a.a)?a.a:c.a;
 if(q.phase===0||q.phase===3){v.foot432=null;return}
 const end=q.phase===4?L.clinic.entry:q;
 const anchor=localPoint(c,-.186,-4.16),track=path432(anchor,end),len=track.len;
 const last=onPath432(track,len-1.16),yaw=angle(end,last);
 const front=freeFoot(localPoint(c,-1.5,-4.05)),tail=freeFoot(localPoint({...end,a:yaw},0,-1.26));
 const f=v.foot432={track,yaw,front,tail,start:[],paths:[]};
 for(let i=0;i<2;i++){
  const door=freeFoot(localPoint(c,i?1.594:-1.594,.85));f.start.push(door);
  if(q.phase===1)f.paths.push(path432(door,teamPoint432(v,i,len)))
 }
 if(q.phase===1){
  f.approach=.95+Math.max(...f.paths.map(p=>p.len))/2.18;
  f.total=f.approach+3.85
 }else{
  f.cab=path432(front,f.start[0]);f.roll=.42+len/1.48;f.slide=f.roll+2.18;
  f.total=f.slide+Math.max(1.65,f.cab.len/2.22)+1.24
 }
}
// Load at the scene and reverse the same sequence at the receiving doors.
const loading432=v=>v.q.phase===4?v.foot432.total-v.q.age:v.q.age;
const cabTime432=v=>v.q.phase===1?v.q.age:v.foot432.total-loading432(v);
function inCab432(v,i){return (!i||v.q.phase===1)&&cabTime432(v)<.29}
function door432(v,i){return i&&v.q.phase!==1?0:swing71(cl(cabTime432(v)/.95,0,1))}
function ramp432(v){
 if(!watching||!v.foot432)return 1;
 const t=loading432(v),f=v.foot432;
 return easeBody(portion(t,f.roll-1.18,f.roll-.15))*(1-easeBody(portion(t,f.slide+.87,f.slide+1.7)))
}
function cotPose432(v){
 const {c,q,foot432:f}=v,t=loading432(v),path=f.track;
 if(q.phase===1){const yaw=v.rest432??f.yaw;return {...coords(q),a:yaw+ad(yaw,f.yaw)*easeBody(portion(t,f.total-1.93,f.total-.09)),dist432:path.len,slide432:0}}
 const slide432=easeBody(portion(t,f.roll+.25,f.slide)),d=path.len*(1-portion(t,.39,f.roll));
 if(!d)return {...localPoint(c,-.186,-mix(4.16,1.37,slide432)),a:c.a,slide432,dist432:0};
 const yaw=angle(onPath432(path,d+1.16),onPath432(path,d-1.16));
 return {...onPath432(path,d),a:c.a+ad(c.a,yaw)*easeBody(d/1.55),slide432,dist432:d}
}
function medic432(v,b,i){
 const {q,c,foot432:f}=v,first=q.phase===1,t=loading432(v),leave=cabTime432(v),side=i?1:-1;
 if(inCab432(v,i))return;
 if((!i||first)&&leave<.95){
  const a=localPoint(c,side*.46,.85),z=f.start[i],u=easeBody(portion(leave,.14,.84));
  return {x:mix(a.x,z.x,u),z:mix(a.z,z.z,u),a:c.a+side*u*1.49,height:-.38*(1-u),step:.43}
 }
 if(first||!i&&t>=f.slide){
  const path=first?f.paths[i]:f.cab,phase=first?portion(t,.95,.95+Math.max(.42,path.len/2.18)):portion(t,f.slide,f.total-.95);
  const d=phase*path.len,pos=onPath432(path,d),ready=phase>.998&&first;
  const toward=onPath432(path,d+(q.phase===4?-.45:.45));
  return {...pos,a:ready?angle(pos,b):angle(pos,toward),step:ready?0:.82,help:ready}
 }
 let pos=teamPoint432(v,i,b.dist432);
 if(i&&t>f.roll){
  const u=portion(t,f.roll,f.slide+.3),gate=localPoint(c,.57,-3.17),seat=localPoint(c,.68,-1.13);
  if(t>f.slide+1.1)return;
  pos={x:mix(pos.x,gate.x,u),z:mix(pos.z,gate.z,u)};
  const k=portion(t,f.slide+.3,f.slide+1.1);pos={x:mix(pos.x,seat.x,k),z:mix(pos.z,seat.z,k)}
 }
 return {...pos,a:angle(pos,b),step:!i&&t>f.roll?0:.59,help:true}
}
function drawCrew432(v,b,raised){
 const t=v.q.age;
 for(let i=0;i<2;i++){
  const pos=medic432(v,b,i);if(!pos)continue;
  const pose=pos.help?{bend:0,drop:0,roll:0,tilt:.48-.32*raised,u:.5,t,action:'reach',ease:1}:null;
  humanoid(v.crew[i],pos.x,pos.z,pos.a,t*8+i,pos.step,walkHeight126(pos.x,pos.z)+(pos.height||0),1,pos.help?'reach':'',false,pose)
 }
 if(v.q.phase===1&&t>v.foot432.approach){
  tr(b.x,b.z,b.a,walkHeight126(b.x,b.z));box(.59,0,.088,.33,.292,.515,'#255060');box(.59,.13,.088,.363,.048,.531,'#f2b24e');box(.59,.274,.088,.171,.065,.058,'#202d37')
 }
}