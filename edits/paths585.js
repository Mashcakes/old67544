// Constant-speed middle with short acceleration and braking distances.
function run585(u,r=.151){
 if(u<r)return u*u/(2*r*(1-r));
 if(u>1-r)return 1-(1-u)**2/(2*r*(1-r));
 return (u-.5*r)/(1-r)
}
const slots585={'Ground out':13.18,'Fly out':11.15,'Foul ball':9.64,Strikeout:9.35,Single:11.65,Double:12.4,Triple:15.31,'Home run':19.7,Walk:11.9};
function times585(f,box){
 // A crowded practice inning borrows only idle time from innings not
 // yet played. A tactical call must not move a completed half or the final.
 const rows=box.plays,local=f.mode!=='public',fixed=f.fixed585||[];
 let need=0,slack=0;
 for(const v of rows){
  let sum=0;
  for(const p of v.pitches){
   p.min585=p.label==='Ground out'&&p===v.pitches.at(-1)?10.1:slots585[p.label]||5.6;
   sum+=p.min585
  }
  v.lead75=local?Math.max(v.i?13:10.2,.052*sum+1):v.i?13:1.28;
  v.min585=sum+v.lead75;
  if(v.i>=fixed.length){need+=v.min585;slack+=Math.max(0,208-v.min585)}
 }
 const left=rows.length*208-(fixed.at(-1)||0),spare=Math.max(0,left-need)/Math.max(.001,slack);
 let at=0;
 for(const v of rows){
  if(local){
   const span=v.min585*Math.min(1,left/need)+spare*Math.max(0,208-v.min585);
   v.from63=at;v.to63=at=fixed[v.i]??(v===rows.at(-1)?rows.length*208:at+span)
  }
  const room=v.to63-v.from63-v.lead75,total=v.min585-v.lead75;
  let t=v.lead75;
  for(const p of v.pitches){
   p.from75=t;p.sec75=p.min585*Math.min(1,room/total)+Math.max(0,room-total)*p.units75/v.weight585;t+=p.sec75
  }
 }
}
function bases585(p,n){
 const leg=p.label==='Walk'?5.7:p.label==='Home run'?3.18:p.label==='Ground out'?3.46:2.91;
 return Math.min(leg*n,p.sec75*.964-clock566(p).contact-.196)
}
function lane585(a,b,u,bow){
 const k=run585(u),dx=b.fx-a.fx,dz=b.fz-a.fz;
 const z=mix(a.fz,b.fz,k)+bow*sin(PI*k),turn=Math.atan2(dx,-dz-PI*bow*cos(PI*k));
 return point63('diamonds',mix(a.fx,b.fx,k),z,mix(a.y,b.y,k),cl(Math.min(u,1-u)*5.6,0,.97),'',turn)
}
function switch585(cur,old,t,end){
 for(const [side,row] of cur.teams.entries())for(const [i,to] of row.entries()){
  const from=old.teams[side][i],d=dist(from,to);
  // The two pitchers need time at the rubber; the infield breaks before
  // players walking all the way out to the warning track have arrived.
  const start=.79+(i?mod(i*3+side,5)*.26:0),span=Math.min(end-1.31-start,.66+d/3.89);
  const u=portion(t,start,start+span);
  if(u<1)row[i]=u>0?lane585(from,to,u,(i%2?1:-1)*Math.min(1.74,d*.135)):point63('diamonds',from.fx,from.fz,from.y,0,'',from.yaw)
 }
}
// One path covers both sides of a pitch boundary. Only people changing
// positions move. A returning runner can still be jogging off as the next
// batter steps up. No incremental updates, even on a seek or a slow frame.
const routes585=new WeakMap();
function walks585(v,p,next){
 const c=clock566(p),until=p.sec75-c.contact+Math.min(.314*next.sec75,3.56);
 const from=diamondPose63(v,p,1).teams,to=diamondPose63(v,next,0).teams,paths=[];
 for(const [side,row] of from.entries())for(const [i,a] of row.entries()){
  const b=to[side][i],d=dist(a,b);if(d<.025)continue;
  const field=side!==v.side,incoming=!field&&i===next.batter,first=p.label==='Ground out';
  const start=field?c.length*c.scale+.043:incoming?1.86:first?.19+bases585(p,1):p.label==='Strikeout'?.56:p.label==='Fly out'?2.72:.19+bases585(p,i===p.batter?4:3-p.base.indexOf(i));
  const duration=Math.min(until-start,d/(field?3.57:incoming?3.33:4.04)+.47);
  const end=incoming?until:start+duration;
  const bow=field?0:incoming?2.31:first&&d>30?6.81:1.58;
  paths.push({side,i,a,b,start:end-duration,end,bow})
 }
 routes585.set(p,paths);return paths
}
function recover585(s,cur){
 const v=s.play,t=s.pitchProgress*s.pitch.sec75,late=s.beat>.405;
 if(!late&&t>Math.min(s.pitch.sec75*.314,3.56))return;
 const i=s.pitchNo-(late?0:1),p=v.pitches[i],next=v.pitches[i+1];
 if(!p||!next||!p.end&&p.label!=='Foul ball')return;
 const sec=t+(late?0:p.sec75)-clock566(p).contact;
 for(const r of routes585.get(p)||walks585(v,p,next)){
  const row=cur.teams[r.side],u=portion(sec,r.start,r.end);
  if(u<=0)continue;
  const dest=late?r.b:row[r.i];
  row[r.i]=u<1?lane585(r.a,dest,u,r.bow):dest
 }
}
